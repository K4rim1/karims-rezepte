import urllib.request, urllib.parse, re, json, html
IOS='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
O='https://k4rim1.github.io'
def get(url, ua=IOS, headers=None, method='GET'):
    h={'User-Agent':ua,'Accept-Language':'de-AT,de;q=0.9,en;q=0.8'}
    h.update(headers or {})
    try:
        r=urllib.request.urlopen(urllib.request.Request(url, headers=h, method=method), timeout=60)
        return r.status, dict(r.headers), r.read().decode('utf-8','replace')
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read().decode('utf-8','replace')[:300]
    except Exception as e:
        return -1, {}, str(e)
def H(h,k):
    for kk,v in h.items():
        if kk.lower()==k.lower(): return v
    return '-'
def short(t,n=160): return re.sub(r'\s+',' ',t)[:n]
def tt_desc(b):
    m=re.search(r'<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)</script>', b, re.S)
    if m:
        try:
            j=json.loads(m.group(1)); return j['__DEFAULT_SCOPE__']['webapp.video-detail']['itemInfo']['itemStruct']['desc']
        except Exception as e: pass
    m=re.search(r'"desc":"((?:[^"\\]|\\.)*)"', b)
    return json.loads('"'+m.group(1)+'"') if m else ''
# Preflight
s,h,b=get('https://r.jina.ai/https://example.com', method='OPTIONS', headers={'Origin':O,'Access-Control-Request-Method':'GET','Access-Control-Request-Headers':'x-return-format'})
print('jina preflight:', s, 'ACAO', H(h,'Access-Control-Allow-Origin'), 'AllowHeaders', H(h,'Access-Control-Allow-Headers')[:200])
# TikTok-Videos sammeln
vids=[]
for prof in ['sortedfoodofficial','tastemade','cookingwithlynja']:
    s,h,b=get('https://r.jina.ai/https://www.tiktok.com/@'+prof, headers={'Origin':O})
    found=sorted(set(re.findall(r'https://www\.tiktok\.com/@'+prof+r'/video/\d+', b)))
    print('Profil', prof, s, len(found))
    vids+=found[:2]
for u in vids[:4]:
    s,h,b=get(u); truth=tt_desc(b)
    s2,h2,md=get('https://r.jina.ai/'+u, headers={'Origin':O})
    s3,h3,hb=get('https://r.jina.ai/'+u, headers={'Origin':O,'X-Return-Format':'html'})
    jd=tt_desc(hb)
    inmd = truth[:60] in md if truth else None
    print('TT', u, '| direkt desc', len(truth), '| jina-html desc', len(jd), 'gleich', jd==truth, '| md enthält Anfang', inmd, '| md-len', len(md))
    print('   ', short(truth, 300))
# Instagram-Beiträge sammeln
posts=[]
for prof in ['sortedfood','tastemade','deliciouslyella','eat.this.vegan']:
    s,h,b=get('https://r.jina.ai/https://www.instagram.com/'+prof+'/', headers={'Origin':O})
    found=sorted(set(re.findall(r'https://www\.instagram\.com/(?:[\w.]+/)?(?:p|reel)/[\w-]+', b)))
    print('IG-Profil', prof, s, len(found))
    posts+=found[:2]
posts=posts[:4] or ['https://www.instagram.com/reel/C-K40FjSskE/']
for u in posts:
    code=re.search(r'/(?:p|reel)/([\w-]+)', u).group(1); emb='https://www.instagram.com/p/%s/embed/captioned/'%code
    s,h,b=get(emb)
    cap=re.search(r'class="Caption"[^>]*>(.*?)<div class="CaptionComments"', b, re.S)
    truth=html.unescape(re.sub(r'<br\s*/?>','\n',re.sub(r'<(?!br)[^>]+>','',cap.group(1)))).strip() if cap else ''
    s2,h2,md=get('https://r.jina.ai/'+emb, headers={'Origin':O})
    s3,h3,hb=get('https://r.jina.ai/'+emb, headers={'Origin':O,'X-Return-Format':'html'})
    cap2=re.search(r'class="Caption"[^>]*>(.*?)<div class="CaptionComments"', hb, re.S)
    j=html.unescape(re.sub(r'<br\s*/?>','\n',re.sub(r'<(?!br)[^>]+>','',cap2.group(1)))).strip() if cap2 else ''
    s4,h4,ml=get('https://api.microlink.io/?url='+urllib.parse.quote(u,safe=''), headers={'Origin':O})
    try: mld=json.loads(ml)['data']['description'] or ''
    except Exception: mld=''
    s5,h5,pg=get(u, ua='facebookexternalhit/1.1')
    og=re.search(r'property="og:description"[^>]+content="([^"]*)"', pg) or re.search(r'content="([^"]*)"[^>]+property="og:description"', pg)
    ogt=html.unescape(og.group(1)) if og else ''
    print('IG', u, '| embed', s, 'cap', len(truth), '| jina-md enthält', (truth[:50] in md) if truth else None, s2, '| jina-html cap', len(j), '| microlink', len(mld), '| og', len(ogt))
    print('   ', short(truth, 300))
