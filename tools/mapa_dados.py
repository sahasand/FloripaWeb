"""Downloads one OpenStreetMap query to a JSON file. Used by mapa.py, see the steps there."""
import sys,urllib.request,urllib.parse,json,time
name,q=sys.argv[1],sys.argv[2]
for host in ('https://overpass-api.de/api/interpreter','https://overpass.private.coffee/api/interpreter','https://overpass-api.de/api/interpreter'):
    try:
        r=urllib.request.Request(host,data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'map-bake/1.0','Accept':'*/*'})
        d=urllib.request.urlopen(r,timeout=50).read();j=json.loads(d);open(name+'.json','wb').write(d);print(name,len(d)//1024,'KB',len(j['elements']),'elements');break
    except Exception as e: print(name,host.split('/')[2],str(e)[:100]);time.sleep(2)
