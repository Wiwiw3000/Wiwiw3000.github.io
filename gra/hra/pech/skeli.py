import json,subprocess,sys
from PIL import Image
T='../sk';subprocess.check_call(['node','pech/skeli.mjs','../v2',T]);D='public/dani/';m=json.load(open(T+'/k.json'));A=json.load(open(D+'atlas.json'));B=316
for i in range(3):
    a=Image.open(f'{D}a0_{i}.png').convert('RGBA').crop((0,0,2048>>i,B>>i));s=Image.open(f'{T}/{i}.png').convert('RGBA');o=Image.new('RGBA',(2048>>i,(B+m['H'])>>i));o.paste(a,(0,0));o.paste(s,(0,B>>i));o.save(f'{D}a0_{i}.png',optimize=True)
for n,(x,w,h,ax,ay) in m['k'].items():A['k'][n]=[0,x,B,w,h,ax,ay,[]]
A['storinky'][0]['vys']=B+m['H'];json.dump(A,open(D+'atlas.json','w'),ensure_ascii=False,separators=(',',':'));print('a0',B+m['H'])
