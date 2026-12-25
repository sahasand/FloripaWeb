"""Bakes js/mapa.js: the real shape, height, water, sand and streets of the island.
Only needed if the map itself must change. Needs Python with numpy, scipy and Pillow.
Work in tools/geo/ (create it, do not commit it) and run from there:

1. Map data (OpenStreetMap, ODbL). BB=-27.90,-48.75,-27.35,-48.30
   python3 ../mapa_dados.py coast    "[out:json][timeout:45];way[natural=coastline]($BB);out geom;"
   python3 ../mapa_dados.py land     "[out:json][timeout:45];(way[natural~'water|sand|dune']($BB);rel[natural~'water|sand|dune']($BB);way[natural=beach]($BB););out geom;"
   python3 ../mapa_dados.py beachrel "[out:json][timeout:45];rel[natural=beach]($BB);out geom;"
   python3 ../mapa_dados.py roads    "[out:json][timeout:50];way[highway~'^(residential|tertiary|secondary|primary|trunk|living_street)$'](-27.86,-48.68,-27.37,-48.35);out geom qt;"
2. Height tiles, z=12, x 1493 to 1498, y 2371 to 2378, saved as t_{x}_{y}.png:
   https://s3.amazonaws.com/elevation-tiles-prod/terrarium/12/{x}/{y}.png
3. python3 ../mapa.py
"""
import json,math,base64,io,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
S,N,W,E=-27.885,-27.36,-48.70,-48.325
LA,LO=-27.61,-48.485;KX=111.32*math.cos(math.radians(27.61));KZ=110.85
w=640;px=(E-W)*KX/w;h=round((N-S)*KZ/px);k=3
print('size',w,h,'m/px',round(px*1000,1),'km',round((E-W)*KX,1),round((N-S)*KZ,1))
P=lambda lon,lat:((lon-W)/(E-W)*w*k,(N-lat)/(N-S)*h*k)
# elevation
z=12;n=2**z
xs=range(1493,1499);ys=range(2371,2379)
M=np.zeros((256*len(ys),256*len(xs)))
for j,y in enumerate(ys):
    for i,x in enumerate(xs):
        a=np.asarray(Image.open(f't_{x}_{y}.png').convert('RGB')).astype(float);M[j*256:j*256+256,i*256:i*256+256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
lon=W+(np.arange(w)+.5)/w*(E-W);lat=N-(np.arange(h)+.5)/h*(N-S)
X=((lon+180)/360*n-xs[0])*256-.5;Y=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n-ys[0])*256-.5
H=nd.map_coordinates(nd.gaussian_filter(M,.8),np.meshgrid(Y,X,indexing='ij'),order=1,mode='nearest')
# land mask from coastline
J=lambda f:json.load(open(f+'.json'))['elements']
bar=Image.new('L',(w*k,h*k),0);d=ImageDraw.Draw(bar);left=[]
for e in J('coast'):
    p=[P(g['lon'],g['lat']) for g in e['geometry']];d.line(p,fill=255,width=2)
    for (a,b),(c,f) in zip(p,p[1:]):
        L=math.hypot(c-a,f-b)
        if L>3: left.append(((a+c)/2+(f-b)/L*3.2,(b+f)/2-(c-a)/L*3.2,1));left.append(((a+c)/2-(f-b)/L*3.2,(b+f)/2+(c-a)/L*3.2,-1))
B=np.asarray(bar)>0;lab,nl=nd.label(~B);vote=np.zeros(nl+1)
for x,y,s in left:
    x,y=int(x),int(y)
    if 0<=x<w*k and 0<=y<h*k: vote[lab[y,x]]+=s
land=(vote>0)[lab];land[lab==0]=False
land=land|(B&nd.binary_dilation(land,iterations=2))
def polys(els,test):
    im=Image.new('L',(w*k,h*k),0);dr=ImageDraw.Draw(im)
    for e in els:
        if not test(e.get('tags',{})):continue
        if e['type']=='way':
            g=[P(q['lon'],q['lat']) for q in e['geometry']]
            if len(g)>2:dr.polygon(g,fill=255)
        else:
            for role,c in (('outer',255),('inner',0)):
                segs=[[P(q['lon'],q['lat']) for q in m['geometry']] for m in e['members'] if m.get('geometry') and m['role']==role]
                while segs:
                    r=segs.pop(0);go=True
                    while go:
                        go=False
                        for s in segs:
                            for t in (s,s[::-1]):
                                if math.dist(r[-1],t[0])<.6:r=r+t[1:];segs.remove(s);go=True;break
                            if go:break
                    if len(r)>2:dr.polygon(r,fill=c)
    return np.asarray(im)>0
L=J('land')+J('beachrel');water=polys(L,lambda t:t.get('natural')=='water')&land;beach=polys(L,lambda t:t.get('natural')=='beach');dune=polys(L,lambda t:t.get('natural') in('sand','dune'))
lb,nn=nd.label(water);sz=nd.sum(water,lb,range(nn+1));dd=nd.maximum(nd.distance_transform_edt(water),lb,range(nn+1))/k*px;water=((sz>260)&(np.array(dd)>.13))[lb]&water
sdf=lambda m:(nd.distance_transform_edt(m)-nd.distance_transform_edt(~m))/k*px
down=lambda a:a.reshape(h,k,w,k).mean((1,3))
sd=down(sdf(land));wd=down(sdf(water)) if water.any() else None
sand=(nd.binary_dilation(beach,iterations=5)|dune)&land&~water
sandD=down(nd.gaussian_filter(sand.astype(float),1.2))
rd=Image.new('L',(w*k,h*k),0);dr=ImageDraw.Draw(rd);R=J('roads');pts=[];rng=np.random.default_rng(7)
for e in R:
    g=[P(q['lon'],q['lat']) for q in e['geometry']]
    if e['tags']['highway'] in('residential','living_street','tertiary','secondary'):dr.line(g,fill=255,width=1)
    st=2.6*k;acc=rng.random()*st
    for a,b in zip(g,g[1:]):
        l=math.dist(a,b)
        while acc<l:
            t=acc/l;x=(a[0]+(b[0]-a[0])*t+rng.normal(0,1.1))/k/w;y=(a[1]+(b[1]-a[1])*t+rng.normal(0,1.1))/k/h
            if 0<x<1 and 0<y<1:pts.append((x,y))
            acc+=st
        acc-=l
urb=np.clip(nd.gaussian_filter(down(np.asarray(rd)/255.),2.2)*3.2,0,1)
H=np.where(sd>0,np.maximum(H,1.5),0);H=np.where(wd>0,1,H);H=nd.gaussian_filter(H,.6)*(sd>-.03)
ok=lambda x,y:land[int(y*h*k),int(x*w*k)] and not water[int(y*h*k),int(x*w*k)]
pts=[p for p in pts if ok(*p)]
isl,_=nd.label(land);ID=isl[int(P(0,-27.60)[1]),int(P(-48.51,0)[0])];onI=[p for p in pts if isl[int(p[1]*h*k),int(p[0]*w*k)]==ID];off=[p for p in pts if isl[int(p[1]*h*k),int(p[0]*w*k)]!=ID]
rng.shuffle(onI);rng.shuffle(off);pts=[tuple(p) for p in onI[:6500]]+[tuple(p) for p in off[:2600]]
print('land %.1f%%'%(land.mean()*100),'island km2',round((isl==ID).sum()*(px/k)**2,1),'max h',H.max().round(),'lights',len(onI),len(off),'water km2',round(water.sum()*(px/k)**2,1),'sand km2',round(sand.sum()*(px/k)**2,1))
mainl=down((isl==ID).astype(float))
u=lambda a:np.clip(np.round(a),0,255).astype('uint8')
A=np.dstack([u(np.sqrt(np.clip(H,0,1000)/1000)*255),u(128+sd/2*127),u(mainl*255)])
C=np.dstack([u(sandD*255),u(128+wd/.8*127),u(urb*255)])
im=Image.fromarray(np.hstack([A,C]));b=io.BytesIO();im.save(b,'WEBP',lossless=True,quality=100,method=6);im.save('mapa.png')
q=np.array([(round(x*65535),round(y*65535)) for x,y in pts],dtype='<u2').tobytes()
js='/* Island of Santa Catarina: relief from Mapzen/AWS Terrain Tiles, coast, beaches, lagoons and streets (c) OpenStreetMap contributors (ODbL). Baked by tools/mapa.py */\nwindow.MAPA='+json.dumps(dict(w=w,h=h,km=[round((E-W)*KX,3),round((N-S)*KZ,3)],bbox=[S,N,W,E],nIlha=min(6500,len(onI)),img='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),luzes=base64.b64encode(q).decode()))+';\n'
open('../../js/mapa.js','w').write(js);print('webp',len(b.getvalue())//1024,'KB  js',len(js)//1024,'KB')
np.savez('grid.npz',H=H,sd=sd,wd=wd,isl=mainl)
