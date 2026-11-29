import urllib.request, json, random, string, time
topic='kr-test-'+''.join(random.choice(string.ascii_lowercase+string.digits) for _ in range(16))
O='https://k4rim1.github.io'
def req(url, method='GET', data=None, headers=None):
    h={'User-Agent':'probe'}; h.update(headers or {})
    try:
        r=urllib.request.urlopen(urllib.request.Request(url, data=data, method=method, headers=h), timeout=30)
        return r.status, dict(r.headers), r.read().decode()
    except urllib.error.HTTPError as e: return e.code, dict(e.headers), e.read().decode()[:300]
s,h,b=req('https://ntfy.sh/'+topic, 'POST', 'https://www.tiktok.com/@x/video/123'.encode(), {'Title':'Rezept'})
print('POST', s, b[:300])
s,h,b=req('https://ntfy.sh/'+topic, 'POST', 'https://www.instagram.com/reel/ABC/'.encode())
print('POST2', s)
time.sleep(2)
s,h,b=req('https://ntfy.sh/'+topic+'/json?poll=1&since=12h', headers={'Origin':O})
print('POLL', s, 'ACAO', {k:v for k,v in h.items() if k.lower().startswith('access-control')}, '\n', b[:600])
s,h,b=req('https://ntfy.sh/'+topic+'/json?poll=1&since=12h', 'OPTIONS', headers={'Origin':O,'Access-Control-Request-Method':'GET'})
print('OPTIONS', s, {k:v for k,v in h.items() if k.lower().startswith('access-control')})
s,h,b=req('https://ntfy.sh/'+topic+'/json?poll=1&since=all', headers={'Origin':O})
print('POLL all', s, len(b.splitlines()), 'Zeilen')
