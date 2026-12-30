# How to make one monster (read fully first)

Game: dark-fairytale HD pixel art, isometric forest, Ukrainian on-screen texts. The approved reference is Bolotnyk: `js/bolo.js` (sprite `DUH.bol`, location `bagT/bagP` 1-3, aura `auraB`, water `wodaB`) and its registry entry `js/m/bol.js`. Match its density of detail: 8+ body parts, layered fur/moss/cloth, rim light, glowing accents, small living details, strong silhouette, expressive face. The user wants quality first.

Work dir: /tmp/claude-0/s/216194420519/scratchpad/v2 (call it V). You create ONLY `V/js/m/<key>.js`, one file per monster. Never edit any other file (other agents share them). No comments in code. Do not touch the git repo, do not publish anything, do not contact the user.

## File shape
`(()=>{ …all your helpers inside… monstr('key',{…}) })();`  Nothing global. Sprite names you create must start with your key.

Fields of `monstr(key,o)`:
- texts (Ukrainian, short): `n` name, `z` origin, `r` role, `zh` lives where, `sl` weakness, `pa` pair combo, `ry` random trait, `kol` '#hex' aura colour, `hd:[caption,sub]` walk, `ln` location name, `rv:[3 level captions]`, `vy:[two ability choices, ≤22 chars each]`. Card values ≤ 24 chars. Use ’ as the apostrophe.
- `roz:[w,h,ax,ay]` sprite box and anchor (feet at 0,0; y up is negative). Leave margin: nothing may be clipped in any frame.
- `rys(p,m)` draws the monster, p 0..1, m 'I' idle (loops), 'W' walk (loops; facing right or front), 'A' ability (starts and ends in idle pose; p from 0 to 1), optional more modes. Wrap every body part in `czm('partname',()=>{…})`; list names back-to-front in `czesti:[…]`.
- `kl:{I:20,W:20,A:30}` frame counts, `ft:{I:.3,W:.72}` loops per second.
- `cien:[rx,ry]` shadow, `krok` px travelled per walk loop (feet must not slide: match the stride), `v` walk speed px/s (15–45), `wys` half height for the camera, `leti` hover height for flyers.
- `sprity()` registers extra sprites with `sprL(name,w,h,ax,ay,fn,out)` (lazy; same args as `sprite`; out=0 means no dark outline, use for ground).
- `lok(l,x,y,a)` draws location level l (1..3) centred at x,y with alpha a: `AK('keyT'+l,x,y,{sy:y-57,a})` for the ground/back part and `AK('keyP'+l,x,y,{sy:y+30,a})` for things in front, plus live effects (fire, mist, drips, lights). Each level must look clearly bigger and richer, not just recoloured: ~100, ~150, ~200 px wide, level 3 up to 170 px high. The monster must stay visible in it.
- `misce:[[dx,dy,sink,height] ×3]` where the monster sits in each level (sink = px hidden below ground, usually 0).
- `aura(x,y,l,a)` pushes to POD (under) and NAD (over); grows with level l; must be a unique motif for this spirit, not a recoloured ring.
- `slid(x,y,d,q)` optional trail while walking. `vyhid(q,x,y)` optional custom entrance for q 0..7 (else it fades in with a burst).
- `czas` 9–11 and `zdib(q,x0,y0)`: the ability scene in seconds. It must set `kam=lot([[t,x,y,zoom],…],q)`, call `rysuj(()=>{…})` once, then `napis(text,'',R1(from,to,q))`. Show clearly: people come → monster winds up → effect hits → consequence. `ludy(P,q,uh,{po(X,Y,k,i,t)})` walks villagers to P=[[x,y,kind0-3],…] until uh, then `po` draws them; helpers `zavmer` (standing scared), `tikae(X,Y,k,t)` (run away), `krzyk(x,y)` (!), `ludB`. Supports/tricksters do not attack: show helping, healing, stealing, luring, scouting. You may show other spirits only via `mon('bol',…)` if you add bol to the key list.
- optional `dz` daylight 0..1 (default .3), `zum`, `zdy` camera for the level scene.

## Drawing kit (js/eng.js, sprites.js, ruch.js, budynki.js, duhy.js top, las.js, film.js top, bitva.js)
Resolution .5 px. `part(mask, ramp or (x,y)=>ramp, value or (x,y,q)=>0..1, {rim,e:1 glow,flat:1,ao})`; masks `poly([[x,y]…])`, `ell(cx,cy,rx,ry)`, `limb([x0,y0,(cx,cy,)x1,y1],r0,r1)`; `...crv([x0,y0,cx,cy,x1,y1])` curve points; shading `rnde(base,k)`, `fu(base,seed)` fur, `lt(base,seed,k)`, `wyp(base)`; `kd2(i,x,y,angle,len,r,ramp,val)` / `kud(x,y,angle,len,r,ramp,val)` strands; `nz(x,y,seed,amount)` noise; `px box ln light(x,y,r,'#hex',a)`; joints `kosc(x,y,a,len)`, `ik(hx,hy,fx,fy,l1,l2,±1)`, `stopa(phase,stride,duty,lift)`; props `mush cry slup luk okno kamie klody lamB(x,y) mur2(poly,seed) korch(x,y,h,flip,seed,k) kepa(x,y,n,seed) basen(rx,ry,seed)`.
Ramps (6 shades, value 0..1): wood thatch stone moss bark bone cloth skin hair mag blue fire coat grass fir dirt sky red. New ramp: `rampa('keyfur','hex hex hex hex hex hex')` dark→light, muted dark-fairytale colours. Warning: `stone` looks green-grey, `skin/bone` look yellowish: make own ramps for grey fur, white cloth, pale skin.
Scene: `AK(sprite,x,y,{f:1 flip,a,sk scale,l light,sy depth})`, `L.push({sy,fn})`, POD/NAD/GORA arrays of functions, `cien swiatlo(x,y,r,'#hex',a) mgla(x,y,i,a,s) isk(x,y,ramp,n,w,h) struga(x0,y0,x1,y1,ramp,n) dym plomien(x,y,k) kurz(x,y,e,w,n) triski(x,y,e) blysk(x,y,e,'#hex') pasZ(x,y,u,'#hex') tabl(x,y,title,sub,a)`, `g` canvas with `rk(x,y,w,h)` and `cl(ramp,i)`; time `T`; `sm(a,b,q)` smoothstep, `N1` clamp, `mix`, `R1(a,b,q)` fade window, `hs(i,s)` hash, `mo` modulo, `TA`=2π. grep the file for exact signatures; study bolo.js before drawing.

## Test (always this tool; it queues so the machine is not overloaded; one call at a time per agent)
- sprites: `bash V/mon.sh sheet <key> <keyI0,keyW5,keyA15,keyT1,…> <scale> <cols> <cellW> <cellH>` → `V/mon/<key>/sheet.png`
- scenes: `bash V/mon.sh kadr <key> <t …>` → `V/mon/<key>/kadry.jpg` (contact sheet) and `t<t>.jpg` full size. Scene times: 0–7 card, 7–12.5 walk, 12.5–24 levels (l1 to 15.9, l2 to 19.7, l3), 24+ ability. Exactly on a boundary the frame is black.
Run `node --check` first. LOOK at the images with Read. Loop: draw → look → fix, until each is as good as Bolotnyk. Check: silhouette readable at game zoom, face readable, no clipping, no floating or detached parts, walk frames coherent (look at 4 phases), no sprite overlapping text, three levels clearly different, ability readable, no ERR lines. Finish one monster completely before the next.

Final report (short): per monster: key, what you made, what you are not satisfied with.
