import urllib.request, json, urllib.parse
O='https://k4rim1.github.io'
def req(url, method='GET', headers=None):
    h={'User-Agent':'KarimsRezepte/1.0 (probe)'}; h.update(headers or {})
    try:
        r=urllib.request.urlopen(urllib.request.Request(url, method=method, headers=h), timeout=30)
        return r.status, dict(r.headers), r.read().decode('utf-8','replace')
    except urllib.error.HTTPError as e: return e.code, dict(e.headers), e.read().decode()[:300]
    except Exception as e: return -1, {}, str(e)
def ac(h): return {k:v for k,v in h.items() if k.lower().startswith('access-control')}
for u in ['https://world.openfoodfacts.org/cgi/search.pl?search_terms=skyr&search_simple=1&action=process&json=1&page_size=5&fields=product_name,brands,nutriments,quantity,code&countries_tags_en=austria',
          'https://search.openfoodfacts.org/search?q=skyr&page_size=5&fields=product_name,brands,nutriments,quantity,code',
          'https://world.openfoodfacts.org/api/v2/product/9000275603061.json?fields=product_name,brands,nutriments,quantity']:
    s,h,b=req(u, headers={'Origin':O})
    print(s, ac(h), u[:60]); print('  ', b[:400].replace('\n',' '))
    s,h,b=req(u, 'OPTIONS', headers={'Origin':O,'Access-Control-Request-Method':'GET','Access-Control-Request-Headers':'content-type'})
    print('  OPTIONS', s, ac(h))
