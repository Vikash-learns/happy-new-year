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
const pool=notes.map((_,i)=>i),out=[];while(out.length<4){out.push(pool.splice(h%pool.length,1)[0]);h=(h*48271+11)>>>0}return out}
// Languages: notes are in the same order as the English list above
const langs={
en:{label:'English',hello:'Happy New Year, ',intro:'Your notes are sealed. Tap each one to open it.',tap:'Tap to break the seal',sign:'May 2027 be gentle and generous with you. 💛',again:'Celebrate again 🎆',change:'Change language 🌐',notes:notes},
hi:{label:'हिन्दी',hello:'नया साल मुबारक, ',intro:'आपके संदेश बंद हैं। खोलने के लिए हर एक पर टैप करें।',tap:'सील खोलने के लिए टैप करें',sign:'2027 आपके लिए सुकून और खुशियाँ लाए। 💛',again:'फिर से जश्न मनाएँ 🎆',change:'भाषा बदलें 🌐',notes:[
["आपकी मुस्कान","यह एक आम दिन को भी खास बना सकती है। इस साल आपको मुस्कुराने की ढेर सारी वजहें मिलें।"],
["आपके सपने","चलते रहिए, चाहे कदम छोटे हों। छोटे कदम भी खूबसूरत मंज़िल तक पहुँचाते हैं।"],
["मुश्किल दिन","हर पल मज़बूत रहना ज़रूरी नहीं। आराम करें, गहरी साँस लें और जब मन हो फिर शुरू करें।"],
["आपकी अहमियत","आप जैसे हैं वैसे ही खास हैं, अंकों, काम या कामयाबी से कहीं बढ़कर।"],
["छोटी खुशियाँ","गरम चाय, पसंदीदा गाने, लंबी बातें और अचानक आई हँसी आपको खुश रखें।"],
["हिम्मत","जिस काम को टाल रहे थे, उसे आज़माइए। शायद आप उसमें सोच से बेहतर हों।"],
["दयालुता","आप दूसरों का जो ख्याल रखते हैं वह प्यारा है। थोड़ा अपने लिए भी रखिए।"],
["अच्छे लोग","आपके पास हमेशा कोई ऐसा हो जो आपकी सुने और अपना-सा लगे।"],
["गलतियाँ","ये सबक हैं, आपकी पहचान नहीं। खुद को जल्दी माफ़ करें और आगे बढ़ें।"],
["हमेशा","यह साल जो भी लाए, आपको शांति, सेहत और उम्मीद से भरा दिल मिले।"]]},
bn:{label:'বাংলা',hello:'শুভ নববর্ষ, ',intro:'তোমার চিঠিগুলো বন্ধ আছে। খুলতে প্রতিটিতে ট্যাপ করো।',tap:'সিল খুলতে ট্যাপ করো',sign:'২০২৭ তোমার জন্য শান্তি আর আনন্দ নিয়ে আসুক। 💛',again:'আবার উদযাপন করো 🎆',change:'ভাষা বদলাও 🌐',notes:[
["তোমার হাসি","এটা একটা সাধারণ দিনকেও সুন্দর করে দিতে পারে। এই বছর হাসার অনেক কারণ আসুক।"],
["তোমার স্বপ্ন","পা ছোট হলেও এগিয়ে চলো। ছোট পদক্ষেপও সুন্দর জায়গায় পৌঁছে দেয়।"],
["কঠিন দিন","সবসময় শক্ত থাকতে হবে না। বিশ্রাম নাও, শ্বাস নাও, তারপর আবার শুরু করো।"],
["তোমার মূল্য","তুমি যেমন, তেমনই মূল্যবান, নম্বর, কাজ বা সাফল্যের চেয়ে অনেক বেশি।"],
["ছোট সুখ","গরম চা, প্রিয় গান, লম্বা আড্ডা আর হঠাৎ হাসিতে সুখ খুঁজে পাও।"],
["সাহস","যে কাজটা ফেলে রেখেছ, সেটা চেষ্টা করো। হয়তো তুমি ভাবনার চেয়েও ভালো পারবে।"],
["মমতা","অন্যদের জন্য তোমার যত্ন খুব সুন্দর। একটু নিজের জন্যও রেখো।"],
["ভালো মানুষ","তোমার পাশে সবসময় এমন কেউ থাকুক, যে মন দিয়ে শোনে আর আপন মনে হয়।"],
["ভুল","ভুল হলো শিক্ষা, তোমার পরিচয় নয়। নিজেকে ক্ষমা করো আর এগিয়ে যাও।"],
["সবসময়","বছরটা যা-ই আনুক, তোমার জন্য শান্তি, সুস্থতা আর আশায় ভরা মন কামনা করি।"]]},
gu:{label:'ગુજરાતી',hello:'નવા વર્ષની શુભેચ્છા, ',intro:'તમારા સંદેશા બંધ છે. ખોલવા માટે દરેક પર ટેપ કરો.',tap:'સીલ ખોલવા ટેપ કરો',sign:'2027 તમારા માટે શાંતિ અને ખુશીઓ લાવે. 💛',again:'ફરી ઉજવણી કરો 🎆',change:'ભાષા બદલો 🌐',notes:[
["તમારું સ્મિત","તે સામાન્ય દિવસને પણ ખાસ બનાવી શકે છે. આ વર્ષે હસવાનાં ઘણાં કારણો મળે."],
["તમારાં સપનાં","પગલાં નાનાં હોય તો પણ ચાલતા રહો. નાનાં પગલાં પણ સુંદર મંઝિલે પહોંચાડે છે."],
["અઘરા દિવસો","દરેક પળે મજબૂત રહેવું જરૂરી નથી. આરામ કરો, શ્વાસ લો અને ફરી શરૂ કરો."],
["તમારી કિંમત","તમે જેવા છો તેવા જ ખાસ છો, ગુણ, કામ કે સફળતાથી ઘણા વધારે."],
["નાની ખુશીઓ","ગરમ ચા, મનગમતાં ગીતો, લાંબી વાતો અને અચાનક હાસ્યમાં ખુશી મળે."],
["હિંમત","જે કામ ટાળતા હતા તે અજમાવો. કદાચ તમે ધાર્યા કરતાં વધુ સારું કરી શકો."],
["દયાભાવ","બીજાની તમે જે કાળજી રાખો છો તે સુંદર છે. થોડી પોતાના માટે પણ રાખો."],
["સારા લોકો","તમારી પાસે હંમેશા કોઈ એવું હોય જે સાંભળે અને પોતાનું લાગે."],
["ભૂલો","ભૂલો શીખ છે, તમારી ઓળખ નથી. પોતાને જલદી માફ કરો અને આગળ વધો."],
["હંમેશા","આ વર્ષ જે પણ લાવે, તમને શાંતિ, આરોગ્ય અને આશાભર્યું હૃદય મળે."]]}};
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
const intro=$('notes').querySelector('p:not(.sign)'),sign=$('notes').querySelector('.sign'),list=$('list');
const menu=document.createElement('div'),change=document.createElement('button');change.type='button';
list.before(menu);$('again').before(change);
let name='',chosen=[];
const extras=[intro,list,sign,change,$('again')];
function showMenu(){extras.forEach(el=>el.hidden=true);menu.hidden=false;$('hello').textContent='Hi '+name+'! Choose your language 🌐';$('hello').focus({preventScroll:true})}
function showNotes(code){const L=langs[code];$('notes').lang=code;menu.hidden=true;extras.forEach(el=>el.hidden=false);
$('hello').textContent=L.hello+name+'!';intro.textContent=L.intro;sign.textContent=L.sign;$('again').textContent=L.again;change.textContent=L.change;
$('list').replaceChildren(...chosen.map((item,i)=>{const [t,m]=typeof item==='number'?L.notes[item]:item;const li=document.createElement('li'),o=document.createElement('button');o.type='button';o.className='env';o.setAttribute('aria-label','Open note '+(i+1));
o.innerHTML='<span class="letter">💖</span><span class="front"></span><span class="flap"></span><span class="seal">💌</span><span class="tag">'+L.tap+' · '+(i+1)+'</span>';li.className='sealed';
o.addEventListener('click',()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;o.classList.add('opening');o.disabled=true;
if(!calm)for(let k=0;k<12;k++){const f=document.createElement('span');f.className='fly';f.textContent=['💖','✨','🌸','⭐'][k%4];f.setAttribute('aria-hidden','true');
const r=o.getBoundingClientRect();f.style.left=r.left+r.width/2+'px';f.style.top=r.top+r.height/2+'px';f.style.setProperty('--x',(Math.random()*240-120)+'px');f.style.setProperty('--y',(-60-Math.random()*160)+'px');document.body.append(f);setTimeout(()=>f.remove(),1300)}
setTimeout(()=>{const h=document.createElement('b'),q=document.createElement('p');h.textContent=t;h.tabIndex=-1;q.className='typed';li.className='open';li.style.animationDelay='0s';li.replaceChildren(h,q);h.focus({preventScroll:true});
if(calm){q.textContent=m;return}const a=Array.from(m);let n=0;const id=setInterval(()=>{q.textContent=a.slice(0,++n).join('');if(n>=a.length)clearInterval(id)},28)},calm?0:900)},{once:true});li.append(o);li.style.animationDelay=i*.12+'s';return li}));
scrollTo(0,0);$('hello').focus({preventScroll:true});burst()}
Object.entries(langs).forEach(([code,L])=>{const btn=document.createElement('button');btn.type='button';btn.textContent=L.label;btn.lang=code;btn.addEventListener('click',()=>showNotes(code));menu.append(btn)});
change.addEventListener('click',()=>{$('notes').lang='en';showMenu()});
$('form').addEventListener('submit',e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;
name=n;chosen=pick(n);
theme(Array.from(n.toLowerCase()).reduce((h,ch)=>(h*31+ch.codePointAt(0))>>>0,0)%themes.length);
$('gate').hidden=true;$('notes').hidden=false;scrollTo(0,0);showMenu();burst()});
// One wish per balloon, in colour order: pink, gold, green, blue, purple
const wishes=['💗 Pink wish: may your year be full of love and sweet moments.','🌟 Golden wish: may success and prosperity follow you.','🌿 Green wish: good health and fresh beginnings all year.','🕊️ Blue wish: peaceful days and a calm, happy mind.','🔮 Purple wish: may your biggest dream come true.'];
['🎈','🎈','🎈','🎈','🎈'].forEach((e,i)=>{const b=document.createElement('button');b.type='button';b.className='balloon';b.innerHTML='<i></i>';b.style.setProperty('--b',['#ff5c8a','#ffc145','#5ee6c8','#8fa8ff','#d58cff'][i]);b.setAttribute('aria-label','Pop balloon '+(i+1));
b.addEventListener('click',()=>{b.classList.add('popped');b.disabled=true;const el=$('wish');el.textContent=wishes[i];el.style.borderColor=b.style.getPropertyValue('--b');el.classList.remove('show');void el.offsetWidth;el.classList.add('show');burst()});$('balloons').append(b)});
$('gift').addEventListener('click',()=>{burst();$('wish').textContent='Almost there! Type your name to unwrap it 👇';$('name').focus()});
setTimeout(burst,400);
$('again').addEventListener('click',burst);
