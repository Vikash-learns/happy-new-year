const notes=[
["Your smile","It can turn an ordinary day into a good one. I hope this year gives you many reasons to use it."],
["Your dreams","Keep going, even if the steps are small. Small steps still take you somewhere beautiful."],
["Hard days","You don't have to be strong every minute. Rest, breathe, and begin again when you're ready."],
["Your worth","You matter for who you are, far beyond any marks, work or achievement."],
["Little joys","May you find happiness in warm tea, favourite songs, long talks and unexpected laughter."],
["Courage","Try the thing you've been putting off. You may be better at it than you think."],
["Kindness","The care you give others is lovely. Save some of it for yourself too."],
["Good people","May you always have someone who listens, and feels like home."],
["Mistakes","They are lessons, not labels. Forgive yourself quickly and keep growing."],
["Always","Whatever this year brings, I'm wishing you peace, health and a heart full of hope."]];
// Add your own people here, in lowercase, with notes written just for them:
// "name":[["Title","Message"],["Title","Message"]]
const special={};
// Everyone else gets 4 of the notes above, chosen by their name.
function pick(n){const k=n.toLowerCase();if(Object.hasOwn(special,k))return special[k];
let h=0;for(const ch of k)h=(h*31+ch.codePointAt(0))>>>0;
const pool=[...notes],out=[];while(out.length<4){out.push(pool.splice(h%pool.length,1)[0]);h=(h*48271+11)>>>0}return out}
// Themes: top glow, middle, base, main accent, second accent
const themes=[['#a3266f','#55185d','#1d0f3d','#ffc145','#ff7a9c'],   // berry
['#12728a','#0d4461','#071a30','#ffd166','#5ee6c8'],   // ocean
['#2f7d4f','#17503b','#08221c','#ffe08a','#ffa69e'],   // forest
['#b4442c','#6d2231','#24101c','#ffcf5c','#ff9e7a'],   // sunset
['#4b46b0','#2b2570','#0d0b2b','#ffd6f5','#8fd3ff']];  // galaxy
function theme(i){['--c1','--c2','--sky','--gold','--rose'].forEach((v,k)=>document.documentElement.style.setProperty(v,themes[i][k]))}
theme(Math.floor(Math.random()*themes.length));
const $=id=>document.getElementById(id),c=$('sky'),x=c.getContext('2d');let p=[],run=false;
function burst(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
c.width=innerWidth;c.height=innerHeight;
for(let b=0;b<5;b++){const cx=Math.random()*c.width,cy=Math.random()*c.height*.6,col=['#ffc145','#ff7a9c','#7fe0d4','#fff6e6'][b%4];
for(let i=0;i<50;i++){const a=i/50*6.283,s=1+Math.random()*3;p.push({x:cx,y:cy,u:Math.cos(a)*s,v:Math.sin(a)*s,l:60+b*12,col})}}
if(!run){run=true;tick()}}
function tick(){x.clearRect(0,0,c.width,c.height);p=p.filter(q=>q.l-->0);
for(const q of p){q.x+=q.u;q.y+=q.v;q.v+=.03;x.globalAlpha=Math.min(1,q.l/40);x.fillStyle=q.col;x.fillRect(q.x,q.y,3,3)}
if(p.length)requestAnimationFrame(tick);else run=false}
$('form').addEventListener('submit',e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;
$('hello').textContent='Happy New Year, '+n+'!';
$('list').replaceChildren(...pick(n).map(([t,m],i)=>{const li=document.createElement('li'),o=document.createElement('button');o.type='button';o.className='env';o.setAttribute('aria-label','Open note '+(i+1));
o.innerHTML='<span class="letter">💖</span><span class="front"></span><span class="flap"></span><span class="seal">💌</span><span class="tag">Tap to break the seal · '+(i+1)+'</span>';li.className='sealed';
o.addEventListener('click',()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;o.classList.add('opening');o.disabled=true;
if(!calm)for(let k=0;k<12;k++){const f=document.createElement('span');f.className='fly';f.textContent=['💖','✨','🌸','⭐'][k%4];f.setAttribute('aria-hidden','true');
const r=o.getBoundingClientRect();f.style.left=r.left+r.width/2+'px';f.style.top=r.top+r.height/2+'px';f.style.setProperty('--x',(Math.random()*240-120)+'px');f.style.setProperty('--y',(-60-Math.random()*160)+'px');document.body.append(f);setTimeout(()=>f.remove(),1300)}
setTimeout(()=>{const h=document.createElement('b'),q=document.createElement('p');h.textContent=t;h.tabIndex=-1;q.className='typed';li.className='open';li.style.animationDelay='0s';li.replaceChildren(h,q);h.focus({preventScroll:true});
if(calm){q.textContent=m;return}const a=Array.from(m);let n=0;const id=setInterval(()=>{q.textContent=a.slice(0,++n).join('');if(n>=a.length)clearInterval(id)},28)},calm?0:900)},{once:true});li.append(o);li.style.animationDelay=i*.12+'s';return li}));
theme(Array.from(n.toLowerCase()).reduce((h,ch)=>(h*31+ch.codePointAt(0))>>>0,0)%themes.length);
$('gate').hidden=true;$('notes').hidden=false;scrollTo(0,0);$('hello').focus({preventScroll:true});burst()});
// One wish per balloon, in colour order: pink, gold, green, blue, purple
const wishes=['💗 Pink wish: may your year be full of love and sweet moments.','🌟 Golden wish: may success and prosperity follow you.','🌿 Green wish: good health and fresh beginnings all year.','🕊️ Blue wish: peaceful days and a calm, happy mind.','🔮 Purple wish: may your biggest dream come true.'];
['🎈','🎈','🎈','🎈','🎈'].forEach((e,i)=>{const b=document.createElement('button');b.type='button';b.className='balloon';b.innerHTML='<i></i>';b.style.setProperty('--b',['#ff5c8a','#ffc145','#5ee6c8','#8fa8ff','#d58cff'][i]);b.setAttribute('aria-label','Pop balloon '+(i+1));
b.addEventListener('click',()=>{b.classList.add('popped');b.disabled=true;const el=$('wish');el.textContent=wishes[i];el.style.borderColor=b.style.getPropertyValue('--b');el.classList.remove('show');void el.offsetWidth;el.classList.add('show');burst()});$('balloons').append(b)});
$('gift').addEventListener('click',()=>{burst();$('wish').textContent='Almost there! Type your name to unwrap it 👇';$('name').focus()});
setTimeout(burst,400);
$('again').addEventListener('click',burst);
