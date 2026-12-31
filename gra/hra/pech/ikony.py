from PIL import Image
import json
A=json.load(open('public/dani/atlas.json'))['k'];c={}
for n in ['E0','E2','E3','E4','Estrah','Esmutok','Ehniv','Espokij','Edusza','pap0','KM','KRG','crystal','cha0','cer','wez','znah0','kzI0','lud0I0','bij0_0','cult0','mkstrah','mksmutok','mkhniv','mkspokij','V21','V31','V41','U1','lab1','kry1','gos1','kult3','olt2','wiert0','uczI0']:
    if n not in A:print('нема',n);continue
    p,x,y,w,h=A[n][:5]
    if p not in c:c[p]=Image.open(f'public/dani/a{p}_0.png').convert('RGBA')
    s=c[p].crop((x,y,x+w,y+h));s.putalpha(s.split()[3].point(lambda v:255 if v else 0));s.save(f'public/dani/i/{n}.png')
