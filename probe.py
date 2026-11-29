import urllib.request, urllib.parse, re, json, html, ssl
IOS='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
DESK='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
def get(url, ua=IOS, origin=None, accept=None):
    h={'User-Agent':ua,'Accept-Language':'de-AT,de;q=0.9,en;q=0.8'}
    if origin: h['Origin']=origin
    if accept: h['Accept']=accept
    try:
        r=urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=30)
        return r.status, dict(r.headers), r.read().decode('utf-8','replace'), r.geturl()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read().decode('utf-8','replace')[:400], url
    except Exception as e:
        return -1, {}, str(e), url
def acao(h): return h.get('Access-Control-Allow-Origin') or h.get('access-control-allow-origin') or '-'
def short(t, n=220): return re.sub(r'\s+',' ',t)[:n]
# 1) Beispiel-Links per DuckDuckGo finden
tt=set(); ig=set()
for q in ['site:tiktok.com rezept video hähnchen', 'site:tiktok.com recipe video pasta', 'site:instagram.com reel rezept', 'site:instagram.com reel recipe pasta']:
    s,h,b,_=get('https://html.duckduckgo.com/html/?q='+urllib.parse.quote(q), ua=DESK)
    for u in re.findall(r'uddg=([^&"]+)', b):
        u=urllib.parse.unquote(u)
        m=re.match(r'https://www\.tiktok\.com/@[^/]+/video/\d+', u)
        if m: tt.add(m.group(0))
        m=re.match(r'https://www\.instagram\.com/(?:[^/]+/)?(?:reel|p)/[\w-]+', u)
        if m: ig.add(m.group(0))
tt=['https://www.tiktok.com/@scout2015/video/6718335390845095173']+sorted(tt)[:3]
ig=['https://www.instagram.com/reel/C-K40FjSskE/']+sorted(ig)[:3]
print('TikTok-Links:', tt); print('Instagram-Links:', ig); print()
O='https://k4rim1.github.io'
for u in tt:
    print('==== TIKTOK', u)
    s,h,b,_=get('https://www.tiktok.com/oembed?url='+urllib.parse.quote(u,safe=''), origin=O)
    try: j=json.loads(b); t=j.get('title','')
    except Exception: t=''
    print(' oembed:', s, 'ACAO=',acao(h), 'title-len', len(t), '|', short(t))
    for name,ua in (('iOS',IOS),('Desktop',DESK)):
        s,h,b,fu=get(u, ua=ua, origin=O)
        m=re.search(r'"desc":"((?:[^"\\]|\\.)*)"', b)
        d=json.loads('"'+m.group(1)+'"') if m else ''
        og=re.search(r'<meta[^>]+(?:property|name)="(?:og:description|description)"[^>]+content="([^"]*)"', b)
        print(' page', name, s, 'ACAO=',acao(h), 'len', len(b), 'desc-len', len(d), '|', short(d), '| og:', short(html.unescape(og.group(1)) if og else '', 120))
    s,h,b,_=get('https://r.jina.ai/'+u, origin=O, accept='text/plain')
    print(' jina:', s, 'ACAO=',acao(h), 'len', len(b), '|', short(b, 400))
    print()
for u in ig:
    print('==== INSTAGRAM', u)
    code=re.search(r'/(?:reel|p)/([\w-]+)', u).group(1)
    emb='https://www.instagram.com/p/%s/embed/captioned/'%code
    s,h,b,fu=get(emb, origin=O)
    cap=re.search(r'class="Caption"[^>]*>(.*?)<div class="CaptionComments"', b, re.S)
    capt=html.unescape(re.sub(r'<[^>]+>',' ',cap.group(1))) if cap else ''
    print(' embed/captioned:', s, 'ACAO=',acao(h), 'len', len(b), 'final', fu[:60], 'caption-len', len(capt), '|', short(capt, 300))
    for name,ua in (('facebookexternalhit','facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'),('iOS',IOS),('Googlebot','Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)')):
        s,h,b,fu=get(u, ua=ua)
        og=re.search(r'<meta[^>]+property="og:description"[^>]+content="([^"]*)"', b) or re.search(r'<meta[^>]+content="([^"]*)"[^>]+property="og:description"', b)
        ogt=html.unescape(og.group(1)) if og else ''
        print(' page', name, s, 'len', len(b), 'final', fu[:50], 'og-len', len(ogt), '|', short(ogt, 250))
    s,h,b,_=get('https://www.instagram.com/api/v1/oembed/?url='+urllib.parse.quote(u,safe=''), origin=O)
    print(' api/v1/oembed:', s, 'ACAO=',acao(h), short(b,160))
    s,h,b,_=get('https://r.jina.ai/'+emb, origin=O, accept='text/plain')
    print(' jina(embed):', s, 'ACAO=',acao(h), 'len', len(b), '|', short(b, 400))
    s,h,b,_=get('https://r.jina.ai/'+u, origin=O, accept='text/plain')
    print(' jina(page):', s, 'ACAO=',acao(h), 'len', len(b), '|', short(b, 300))
    print()
# Microlink (CORS, gratis begrenzt)
for u in tt[:1]+ig[:1]:
    s,h,b,_=get('https://api.microlink.io/?url='+urllib.parse.quote(u,safe=''), origin=O)
    print('microlink', u[:50], s, 'ACAO=',acao(h), short(b, 300))
