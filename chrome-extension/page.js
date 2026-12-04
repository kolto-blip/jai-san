const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
// hero
const hg=document.getElementById('heroGrid');
for(let i=1;i<=30;i++){const s=document.createElement('span');s.textContent=i;if(isPrime(i))s.className='p';hg.appendChild(s)}

// sieve
const sv=document.getElementById('sieve'),st=document.getElementById('sieveStatus');
let cells=[],state,cur;
function sieveInit(){sv.innerHTML='';cells=[];state=Array(101).fill(0);cur=1;
  for(let i=1;i<=100;i++){const s=document.createElement('span');s.textContent=i;if(i===1)s.className='x';sv.appendChild(s);cells[i]=s}
  st.textContent='Бастау үшін «Келесі қадам» батырмасын басыңыз.'}
function sieveStep(){
  cells.forEach(c=>c&&c.classList.remove('cur'));
  let p=cur+1;while(p<=100&&state[p])p++;
  if(p>10){for(let i=2;i<=100;i++)if(!state[i])cells[i].className='p';
    st.textContent='Дайын! 100-ге дейін 25 жай сан бар.';cur=101;return false}
  cur=p;cells[p].className='p cur';let k=0;
  for(let j=p*p;j<=100;j+=p){if(!state[j]){state[j]=1;cells[j].className='x';k++}}
  st.textContent=p+' — жай сан. Оның '+k+' жаңа еселігі сызылды.';return true}
document.getElementById('sieveStep').onclick=()=>{if(cur>100)return;sieveStep()};
document.getElementById('sieveAll').onclick=()=>{if(cur>100)return;while(sieveStep());};
document.getElementById('sieveReset').onclick=sieveInit;
sieveInit();

// cicada
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a*b/gcd(a,b);
const cyc=document.getElementById('cyc'),pred=document.getElementById('pred'),tl=document.getElementById('tl'),lr=document.getElementById('lcmRes');
function drawTl(){const c=+cyc.value,j=+pred.value,L=lcm(c,j);
  document.getElementById('cycV').textContent=c;document.getElementById('predV').textContent=j;
  const x=y=>20+y*6;let s='';
  s+=`<line x1="20" y1="60" x2="620" y2="60" stroke="var(--line)" stroke-width="2"/>`;
  for(let y=0;y<=100;y+=10)s+=`<text x="${x(y)}" y="112" font-size="10" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono,monospace">${y}</text>`;
  for(let y=j;y<=100;y+=j)s+=`<circle cx="${x(y)}" cy="78" r="3" fill="var(--muted)"/>`;
  for(let y=c;y<=100;y+=c){const hit=y%j===0;s+=`<rect x="${x(y)-4}" y="34" width="8" height="18" rx="2" fill="${hit?'var(--amber)':'var(--prime)'}"/>`;
    if(hit)s+=`<text x="${x(y)}" y="26" font-size="10" text-anchor="middle" fill="var(--amber)" font-family="IBM Plex Mono,monospace">кездесу</text>`}
  s+=`<text x="20" y="14" font-size="10" fill="var(--prime)" font-family="IBM Plex Mono,monospace">▮ цикада</text><text x="100" y="14" font-size="10" fill="var(--muted)" font-family="IBM Plex Mono,monospace">● жыртқыш</text>`;
  tl.innerHTML=s;
  const pr=isPrime(c);
  lr.className='result'+(pr?'':' warn');
  lr.textContent=`ЕКОЕ(${c}; ${j}) = ${L}. Цикада жыртқышпен әр ${L} жыл сайын кездеседі. ${pr?c+' жай сан, кездесу сирек.':c+' құрама сан, кездесу жиі.'}`}
cyc.oninput=drawTl;pred.oninput=drawTl;drawTl();

// RSA
const primes=[3,5,7,11,13,17,19,23];
const pS=document.getElementById('pSel'),qS=document.getElementById('qSel'),mI=document.getElementById('msg'),rs=document.getElementById('rsaSteps');
primes.forEach(p=>{pS.add(new Option(p,p));qS.add(new Option(p,p))});pS.value=3;qS.value=11;
const modpow=(b,e,m)=>{b=BigInt(b);e=BigInt(e);m=BigInt(m);let r=1n;b%=m;while(e>0n){if(e&1n)r=r*b%m;b=b*b%m;e>>=1n}return Number(r)};
function rsa(){const p=+pS.value,q=+qS.value;
  if(p===q){rs.textContent='p мен q әртүрлі жай сандар болуы керек.';return}
  const n=p*q,f=(p-1)*(q-1);let e=3;while(gcd(e,f)!==1)e+=2;let d=1;while((e*d)%f!==1)d++;
  mI.max=n-1;let m=+mI.value;if(!(m>=0&&m<n)){rs.innerHTML=`m саны 0 мен ${n-1} аралығында болуы керек.`;return}
  const c=modpow(m,e,n),back=modpow(c,d,n);
  rs.innerHTML=`n = p·q = ${p}·${q} = <b>${n}</b><br>φ = (p−1)(q−1) = ${p-1}·${q-1} = <b>${f}</b><br>Ашық кілт e = <b>${e}</b> (ЕҮОБ(e; φ) = 1)<br>Жабық кілт d = <b>${d}</b>, себебі ${e}·${d} = ${e*d} ≡ 1 (mod ${f})<br>Шифрлау: c = ${m}<sup>${e}</sup> mod ${n} = <b>${c}</b><br>Ашу: m = ${c}<sup>${d}</sup> mod ${n} = <b>${back}</b> ${back===m?'✓ бастапқы сан':''}`}
[pS,qS,mI].forEach(el=>el.addEventListener('input',rsa));rsa();


// info popups
(function(){
const sh=document.getElementById('sheet'),T=document.getElementById('shTitle'),B=document.getElementById('shBody');
function open(t,html){T.textContent=t;B.innerHTML=html;sh.hidden=false;document.getElementById('shClose').focus()}
function close(){sh.hidden=true}
document.getElementById('shClose').onclick=close;
sh.addEventListener('click',e=>{if(e.target===sh)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const P=s=>s.map(x=>'<p>'+x+'</p>').join('');
function bind(els,data){els.forEach((el,i)=>{const d=data[i];if(!d)return;el.classList.add('tap');el.tabIndex=0;el.setAttribute('role','button');
  const tgt=el.tagName==='TR'?el.cells[0]:(el.querySelector('b')||el);const ib=document.createElement('span');ib.className='ib';ib.textContent='i';ib.setAttribute('aria-hidden','true');tgt.appendChild(ib);
  const go=()=>open(d[0],P(d[1]));el.addEventListener('click',go);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})})}

bind([...document.querySelectorAll('.subj')],[
 ['Математика',['Жай сан – дәл екі бөлгіші бар натурал сан: 1 және өзі. Ал екіден көп бөлгіші бар сан құрама сан деп аталады.','Арифметиканың негізгі теоремасы: 1-ден үлкен кез келген натурал сан жай көбейткіштерге бір ғана тәсілмен жіктеледі. Мысалы, 60 = 2²·3·5.','Евклид б.з.д. III ғасырда жай сандардың шексіз көп екенін дәлелдеген.']],
 ['Информатика',['RSA алгоритмін 1977 жылы Ривест, Шамир және Адлеман ұсынған. Атауы олардың тегінің бас әріптерінен шыққан.','Екі үлкен жай санды көбейту оңай, ал көбейтіндіні қайта жай көбейткіштерге жіктеу өте қиын. Шифрдың беріктігі осы асимметрияға негізделген.','Қазіргі кілттерде жүздеген таңбадан тұратын сандар қолданылады. Банк карталары, HTTPS сайттар мен мессенджерлер осындай әдістермен қорғалады.']],
 ['Биология',['Солтүстік Америкадағы мерзімді цикадалар жер астында 13 немесе 17 жыл дернәсіл күйінде тіршілік етеді, содан кейін миллиондап бір мезгілде жер бетіне шығады.','Ғалымдардың бір болжамы бойынша, жай сан циклі цикадаларды циклі қысқа жыртқыштармен сирек кездестіреді. Себебі жай санның басқа сандармен ЕКОЕ-сі үлкен болады.','Бұл табиғаттағы математикалық заңдылықтың жарқын мысалы.']]
]);
bind([...document.querySelectorAll('ol.tasks li')],[
 ['1-тапсырма: Эратосфен елегі',['Әдіс: 1-ден 100-ге дейінгі сандар кестесін жазып, 2, 3, 5, 7 сандарының еселіктерін сызып тастау.','Неге 7-де тоқтаймыз? Себебі √100 = 10, ал 10-нан кіші ең үлкен жай сан – 7. Одан үлкен санның барлық құрама еселіктері бұрын сызылып қойған.','Күтілетін нәтиже: 25 жай сан.']],
 ['2-тапсырма: цикадалар және ЕКОЕ',['Әдіс: ЕКОЕ(a; b) = a·b / ЕҮОБ(a; b) формуласы.','ЕКОЕ(12; 4) = 12, ЕКОЕ(17; 4) = 68. Яғни 12 жылдық цикада жыртқышпен әр циклде кездеседі, ал 17 жылдық цикада 4 циклде бір рет қана.','Сайттағы модельде цикада мен жыртқыш циклдерін өзгертіп, нәтижені салыстыруға болады.']],
 ['3-тапсырма: RSA шифрлау',['Қадамдар: p және q жай сандарын таңдау, n = p·q және φ = (p−1)(q−1) есептеу, ЕҮОБ(e; φ) = 1 болатын e таңдау, e·d ≡ 1 (mod φ) болатын d табу.','Шифрлау: c = mᵉ mod n. Ашу: m = cᵈ mod n.','Мысал: p = 3, q = 11, m = 4 болса, c = 31, ал ашқанда қайта 4 шығады.']],
 ['4-тапсырма: қорытынды',['Оқушылар үш модельдің нәтижесін салыстырып, жалпы қорытынды жасайды.','Табиғатта жай сандар кездесуді сиретеді, ал информатикада жіктеудің қиындығы қорғаныс береді. Екі жағдайда да жай сандардың бөлінбейтін қасиеті шешуші рөл атқарады.']]
]);
bind([...document.querySelectorAll('.comp')],[
 ['Математикалық құзырет',['Сабақта қалай дамиды: Эратосфен елегін орындау, ЕКОЕ мен ЕҮОБ-ты есептеу, модуль бойынша дәрежеге шығару.','Нәтиже: оқушы нақты құбылысты математикалық модельмен сипаттай алады.']],
 ['Цифрлық құзырет',['Сабақта қалай дамиды: Python-да Эратосфен елегін жазу, сайттағы интерактивті модельдермен тәжірибе жасау.','Нәтиже: оқушы алгоритмді бағдарламаға айналдырып, деректердің шифрлану принципін түсінеді.']],
 ['Жаратылыстану-ғылыми құзырет',['Сабақта қалай дамиды: цикадалардың тіршілік циклін талдау, болжамды модель арқылы тексеру.','Нәтиже: оқушы табиғат құбылысын математикалық заңдылықпен түсіндіреді.']],
 ['Коммуникативтік құзырет',['Сабақта қалай дамиды: топта рөлдерді бөлу (математик, биолог, бағдарламашы), постер дайындау, қорғау.','Нәтиже: оқушы өз ойын нақты жеткізіп, сұрақтарға дәлелмен жауап береді.']],
 ['Сыни ойлау және зерттеушілік құзырет',['Сабақта қалай дамиды: «Неге цикада 17 жылда шығады?» деген болжамды есептеу арқылы тексеру, баламаларды салыстыру.','Нәтиже: оқушы себеп пен салдарды ажыратып, дәлелді қорытынды жасайды.']],
 ['Функционалдық сауаттылық',['Сабақта қалай дамиды: математиканы банк картасы, онлайн төлем, мессенджер қауіпсіздігімен байланыстыру.','Нәтиже: оқушы мектептегі білімнің күнделікті өмірдегі қолданысын көреді.']]
]);
const lv=(a,b,c)=>['<b>2 ұпай:</b> '+a,'<b>1 ұпай:</b> '+b,'<b>0 ұпай:</b> '+c];
bind([...document.querySelectorAll('tbody tr')],[
 ['Жай сандарды анықтайды',lv('25 жай санның барлығын қатесіз табады.','Жай сандарды табады, бірақ 1–3 қате жібереді.','Әдісті қолдана алмайды.')],
 ['ЕКОЕ-ні қолданады',lv('ЕКОЕ-ні дұрыс есептеп, нәтижені цикадалармен байланыстырады.','ЕКОЕ-ні есептейді, бірақ мағынасын түсіндірмейді.','ЕКОЕ-ні есептей алмайды.')],
 ['Модель құрады',lv('RSA-ның барлық қадамын орындап, санды шифрлап, қайта ашады.','Шифрлайды, бірақ ашуда қателеседі.','Модельді құра алмайды.')],
 ['Цифрлық құралды қолданады',lv('Бағдарламаны іске қосып, әр жолын түсіндіреді.','Бағдарламаны іске қосады, бірақ түсіндіре алмайды.','Бағдарламамен жұмыс істей алмайды.')],
 ['Пәнаралық байланысты түсіндіреді',lv('Үш пәннің байланысын нақты мысалдармен дәлелдейді.','Байланысты атайды, бірақ мысал келтірмейді.','Байланысты көрсете алмайды.')],
 ['Нәтижені қорғайды',lv('Постер логикалы, көрнекі; сұрақтарға толық жауап береді.','Постер толық емес немесе жауаптары жартылай.','Нәтижені ұсына алмайды.')]
]);
bind([...document.querySelectorAll('.poster .branches div')],[
 ['Постер: математика бөлігі',['Мұнда 1–100 сандар кестесін Эратосфен елегімен көрсетіңіз: жай сандар бір түспен, сызылған сандар сұр түспен.','Қасына ЕКОЕ формуласын және 12 мен 17 жылдың есебін жазыңыз.']],
 ['Постер: биология бөлігі',['Цикаданың суретін және 100 жылдық уақыт сызығын салыңыз: цикада шығатын жылдар мен жыртқышпен кездесу жылдары белгіленсін.','12 жыл мен 17 жылды қатар салыстыру ең көрнекі болады.']],
 ['Постер: информатика бөлігі',['RSA-ның қадамдарын сызба түрінде көрсетіңіз: p, q → n, φ → e, d → шифрлау → ашу.','Python кодын немесе QR-код арқылы осы сайтты қосуға болады.']]
]);

// number info
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const facts={2:'2 – жалғыз жұп жай сан.',3:'RSA мысалында p = 3 ретінде қолданылды.',11:'RSA мысалында q = 11 ретінде қолданылды.',13:'13 жылдық цикадалар осы циклмен шығады.',17:'17 жылдық цикадалар осы циклмен шығады.',97:'97 – 100-ге дейінгі ең үлкен жай сан.',1:'1 жай сан да, құрама сан да емес, өйткені оның бөлгіші біреу ғана.'};
function numInfo(n){let h='<div class="big">'+n+'</div>';
  if(n===1){h+=P([facts[1]]);return open('1 саны',h)}
  const dv=[];for(let i=1;i<=n;i++)if(n%i===0)dv.push(i);
  if(isP(n)){h+=P(['<b>'+n+' – жай сан.</b> Бөлгіштері тек 1 және '+n+'.'].concat(facts[n]?[facts[n]]:[]));open('Жай сан',h)}
  else{let m=n,f=[];for(let p=2;m>1;p++){let k=0;while(m%p===0){m/=p;k++}if(k)f.push(p+(k>1?'<sup>'+k+'</sup>':''))}
    h+=P(['<b>'+n+' – құрама сан.</b>','Жай көбейткіштерге жіктелуі: '+n+' = '+f.join('·'),'Бөлгіштері ('+dv.length+'): '+dv.join(', ')]);open('Құрама сан',h)}}
['sieve','heroGrid'].forEach(id=>document.getElementById(id).addEventListener('click',e=>{const s=e.target.closest('span');if(s)numInfo(+s.textContent)}));

// hint
const lead=document.querySelector('.hero .lead');const h=document.createElement('p');h.className='hint';h.innerHTML='<span class="ib" style="margin:0">i</span> Карточкаларды, сандарды және құзыреттерді басыңыз, толық ақпарат шығады.';lead.after(h);
})();
