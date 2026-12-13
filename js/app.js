var $=s=>document.querySelector(s),G={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
var W;
try{W=new Worker('js/bot-worker.js')}catch(e){W=0}

/* ---- 150 соперников ---- */
var R='Маркус Канте,2840;Хикару Накомура,2830;Фабиано Каруло,2820;Алиреза Фирузи,2785;Ян Непомняк,2770;Дин Ливен,2750;Вишван Сочи,2750;Уэсли Зон,2755;Левон Арони,2720;Теймур Раджа,2745;Александр Гришак,2735;Шахрияр Мамед,2740;Максим Вашье,2745;Семен Дудин,2730;Петр Свидрок,2685;Александр Морозов,2670;Борис Гельф,2675;Владислав Ткач,2650;Владислав Артем,2710;Даниил Дубровин,2700;Нодирбек Абдул,2760;Гукеш Домара,2765;Рамешбабу Прагна,2750;Вей И,2755;Гари Каспар,2810;Анатолий Карп,2780;Владимир Крам,2770;Виктор Корч,2690;Василий Иван,2705;Михаил Тальк,2700;Борис Спас,2690;Тигран Петро,2640;Михаил Ботвин,2720;Александр Алехин,2800;Хосе Капаблан,2790;Эмануил Ласкерт,2780;Вильгельм Стейнит,2700;Пауль Керен,2735;Давид Бронст,2690;Бент Ларсен,2660;Любомир Любое,2580;Юдит Полгар,2735;Хоу Ифань,2650;Владимир Федосеев,2690;Эрнесто Инаркиев,2680;Максим Матлаков,2695;Дмитрий Андрейкин,2715;Евгений Томашевский,2700;Готшам chess,2400;Дроселиус Накамуре,2765'.split(';');
var F='Ваня Коля Саша Лена Маша Дима Оля Петя Катя Гоша Аня Тёма Юля Миша Лёва'.split(' '),
S='Пешкин Ладьин Слонов Конев Ферзин Рокиров Шахов Матов Гамбитов Эндшпилев'.split(' '),
E=[...'🐱🐶🦊🐻🐼🐸🦁🐯🐵🐧🦉🐙🦄🐲🤖👽👻🧙🥷🤠👸🤴🧛🦸'],BOTS=[];
var rank=e=>e<600?'Новичок':e<1200?'Любитель':e<1800?'Клубный игрок':e<2400?'Мастер':e<2900?'Гроссмейстер':'Легенда';
for(var j=0;j<103;j++)BOTS.push({n:F[j%15]+' '+S[j/15|0],e:Math.round((100+2500*Math.pow(j/102,1.25))/10)*10,a:E[j*7%24]});
R.forEach((x,i)=>{x=x.split(',');var e=+x[1],g=BOTS.find(b=>b.e==e&&!b.k);if(g){g.n=x[0];g.k=1}else BOTS.push({n:x[0],e:e,a:E[i*5%24],k:1})});
BOTS.push({n:'Король Шахмат',e:3000,a:'🤖',t:'Непобедимый. Видит все партии сразу',k:1});
BOTS.sort((a,b)=>a.e-b.e).forEach((b,i)=>{b.h=i*47%360;b.y=b.n.length%3});
var av=b=>`<div class="av" style="background:hsl(${b.h} 60% 40%)">${b.a}</div>`;
$('#menu').innerHTML=BOTS.map((b,i)=>`<div class="card" style="animation-delay:${Math.min(i,30)*20}ms" onclick="pick(${i})">${av(b)}<b>${b.n}</b><small><em>${b.e}</em> · ${rank(b.e)}</small><small>${['⚔ Агрессивный','🛡 Осторожный','⚖ Универсал'][b.y]}</small><small>${b.t||''}</small></div>`).join('');

/* ---- игра ---- */
var P,H,K,bot,bi,me,flip,sel,last,chk,busy,over,gid=0,tc,tm={w:0,b:0},ic=0,lt,run,lm=[0,0];
var key=P=>P.b.join('')+P.t+P.c+P.e;
function start(i,sec,inc){bi=i;bot=BOTS[i];gid++;sfq=null;lm=[sec,inc];tc=sec>0;tm={w:sec*1000,b:sec*1000};ic=inc*1000;lt=Date.now();run=1;$('#md').style.display='none';$('#un').style.display=tc?'none':'';var c=$('#col').value;me=c=='r'?'wb'[Math.random()*2|0]:c;flip=me=='b';
P={b:[...'rnbqkbnr',...'pppppppp',...Array(32).fill(0),...'PPPPPPPP',...'RNBQKBNR'],t:'w',c:'KQkq',e:-1,h:0};
H=[];K=[key(P)];sel=last=null;over=chk=busy=0;
$('#menu').style.display='none';$('#game').style.display='block';$('#ov').style.display='none';
$('#bt').innerHTML=av(bot)+`<div><b>${bot.n}</b><br><small>${bot.e} Elo · ${rank(bot.e)}</small></div>`+'<span class="ck" id="ct"></span>';
$('#st').textContent='Ваш ход';draw();rc();if(P.t!=me)bm()}
function draw(mv){var B=$('#bd'),ls=sel==null?[]:legal(P).filter(m=>m.f==sel).map(m=>m.t),ks=P.b.indexOf(P.t=='w'?'K':'k'),sg=flip?-1:1;B.innerHTML='';
for(var i=0;i<64;i++){var s=flip?63-i:i,d=document.createElement('div'),p=P.b[s];
d.className='c '+(((s>>3)+(s&7))%2?'d':'l')+(last&&(s==last.f||s==last.t)?' h':'')+(s==sel?' s':'')+(ls.includes(s)?' t':'')+(chk&&s==ks?' k':'');
if(p){var e=document.createElement('div');e.className='p '+(p<'a'?'w':'b')+(mv&&s==mv.t?' m':'');
if(mv&&s==mv.t){e.style.setProperty('--x',((mv.f&7)-(mv.t&7))*sg*100+'%');e.style.setProperty('--y',((mv.f>>3)-(mv.t>>3))*sg*100+'%')}
e.innerHTML='<svg viewBox="0 0 45 45"><use href="#'+p.toLowerCase()+'"/></svg>';d.append(e)}
d.onclick=(s=>()=>click(s))(s);B.append(d)}}
function click(s){if(over||busy||P.t!=me)return;
var m=sel!=null&&legal(P).find(m=>m.f==sel&&m.t==s);if(m)return play(m);
var p=P.b[s];sel=p&&(p<'a')==(me=='w')?s:null;draw()}
function fin(){var w=P.t=='w',ks=P.b.indexOf(w?'K':'k');chk=att(P.b,ks,w?'b':'w');
if(!legal(P).length)return chk?(P.t==me?'l':'w'):'d';
var x=P.b.filter(p=>p&&!'kK'.includes(p)).join('').toLowerCase();
if(P.h>=100||K.filter(k=>k==K[K.length-1]).length>2||!x||x=='n'||x=='b')return'd'}
function play(m){var mv=P.t;H.push({P:P,last:last,n:K.length});P=mk(P,m);if(tc)tm[mv]+=ic;last=m;sel=null;K.push(key(P));
var r=fin();draw(m);rc();$('#st').className='';
if(r){over=1;$('#st').textContent='';setTimeout(()=>show(r),700)}else if(P.t==me)$('#st').textContent=chk?'Вам шах!':'Ваш ход';else bm()}
var SF,sfq;
function es(t,ok){var e=$('#es');e.textContent=t;e.className='eng'+(ok?' ok':'')}
try{SF=new Worker('stockfish/stockfish-19-lite-single.js');SF.onerror=()=>{SF=0;es('Встроенный движок')};
SF.onmessage=e=>{var l=String(e.data);if(l=='uciok')es('Stockfish 19 · готов',1);if(l.indexOf('bestmove')==0&&sfq)sfq(l.split(' ')[1])};SF.postMessage('uci');
setTimeout(()=>{if(SF&&$('#es').textContent.indexOf('готов')<0){SF=0;es('Встроенный движок (откройте сайт через run.bat / run.sh)')}},8000)}catch(e){SF=0;es('Встроенный движок')}
var fen=P=>{var s='',r,c,n,p;for(r=0;r<8;r++){n=0;for(c=0;c<8;c++){p=P.b[r*8+c];if(p){if(n)s+=n,n=0;s+=p}else n++}if(n)s+=n;if(r<7)s+='/'}
return s+' '+P.t+' '+(P.c||'-')+' '+(P.e>=0?'abcdefgh'[P.e&7]+(8-(P.e>>3)):'-')+' '+P.h+' '+(((K.length-1)>>1)+1)};
var um=u=>{var f=(8-u[1])*8+'abcdefgh'.indexOf(u[0]),t=(8-u[3])*8+'abcdefgh'.indexOf(u[2]);return legal(P).find(m=>m.f==f&&m.t==t)};
function sfgo(g,lim,go){var el=bot.e,fl=el>=2990,mx=fl?4000:900,ms=Math.max(60,Math.min(lim||mx,mx));
sfq=u=>{sfq=null;go(um(u)||legal(P)[0])};
SF.postMessage('setoption name UCI_LimitStrength value '+!fl);
if(!fl)SF.postMessage('setoption name UCI_Elo value '+Math.max(1320,Math.min(3190,el)));
SF.postMessage('position fen '+fen(P));SF.postMessage('go movetime '+(ms|0));
setTimeout(()=>{if(sfq&&g==gid){sfq=null;SF=0;bm()}},ms+5000)}
function bm(){busy=1;var st=$('#st');st.textContent='Соперник думает…';st.className='think';
var g=gid,bc=me=='w'?'b':'w',lim=tc?Math.max(100,tm[bc]/25+ic*.7):0,go=m=>setTimeout(()=>{if(g==gid&&!over){busy=0;play(m)}},300);
if(SF&&bot.e>=1320)sfgo(g,lim,go);else if(W){W.onmessage=e=>{if(e.data.id==g)go(e.data.m)};W.onerror=()=>{W=0;bm()};W.postMessage({P:P,elo:bot.e,id:g,lim:lim,sty:bot.y})}
else setTimeout(()=>go(think(P,bot.e,lim,bot.y)),60)}
function show(r,t){$('#ot').textContent=t||(r=='w'?'🏆 Победа!':r=='l'?'Вы проиграли':'🤝 Ничья');$('#ov').style.display='flex';if(r=='w')conf()}
function conf(){for(var i=0;i<18;i++){var e=document.createElement('i');e.textContent=['🎉','✨','⭐'][i%3];
e.style.cssText=`position:fixed;top:-30px;left:${Math.random()*100}vw;font-size:${16+Math.random()*20}px;animation:fall ${2+Math.random()*2}s linear forwards;pointer-events:none;z-index:9`;
document.body.append(e);setTimeout(()=>e.remove(),4500)}}
function menu(){gid++;busy=0;run=0;$('#md').style.display='none';$('#game').style.display='none';$('#menu').style.display='grid'}
$('#un').onclick=()=>{if(busy||!H.length)return;var h;do{h=H.pop();P=h.P;last=h.last;K.length=h.n}while(H.length&&P.t!=me);
over=0;sel=null;$('#ov').style.display='none';fin();draw();if(P.t!=me)bm();else $('#st').textContent='Ваш ход'};
$('#rs').onclick=()=>{if(!over&&!busy){over=1;show('l')}};
$('#mn').onclick=$('#mn2').onclick=menu;$('#ag').onclick=()=>start(bi,lm[0],lm[1]);$('#mx').onclick=()=>$('#md').style.display='none';
/* ---- режимы и часы ---- */
var MODES=[['🚀 Пуля',[[30,1],[60,1]]],['⚡ Блиц',[[180,2],[300,3]]],['🕰 Классика',[[600,5],[3600,10]]]],
nm=s=>s<60?s+' сек':s<3600?s/60+' мин':s/3600+' час';
$('#mg').innerHTML=MODES.map(g=>`<b>${g[0]}</b><div class="g">${g[1].map(x=>`<button onclick="start(bi,${x[0]},${x[1]})">${nm(x[0])} +${x[1]}</button>`).join('')}</div>`).join('')+'<div class="g"><button onclick="start(bi,0,0)">Без часов</button></div>';
function pick(i){bi=i;var b=BOTS[i];$('#mt').innerHTML=av(b)+`<div><b>${b.n}</b><br><small>${b.e} Elo · выберите режим (+ секунды за ход)</small></div>`;$('#md').style.display='flex'}
var fmt=ms=>{ms=Math.max(0,ms);if(ms<10000)return(ms/1000).toFixed(1);var s=Math.floor(ms/1000),h=s/3600|0;return(h?h+':':'')+String(s%3600/60|0).padStart(h?2:1,'0')+':'+String(s%60).padStart(2,'0')};
function rc(){['w','b'].forEach(c=>{var e=$(c==me?'#cb':'#ct');if(!e)return;e.style.display=tc?'':'none';var t=fmt(tm[c]),k='ck '+(lm[0]<=60?'bu':lm[0]<=300?'bl':'cl')+(!over&&run&&H.length&&P.t==c?' on':'')+(tm[c]<10000?' low':'');if(e.textContent!=t)e.textContent=t;if(e.className!=k)e.className=k})}
setInterval(()=>{if(!run||over||!tc)return;var n=Date.now(),d=n-lt;lt=n;if(!H.length)return;tm[P.t]-=d;
if(tm[P.t]<=0){tm[P.t]=0;over=1;rc();show(P.t==me?'l':'w',P.t==me?'⏱ Время вышло — поражение':'⏱ У соперника вышло время — победа!');return}rc()},100);
$('#q').oninput=e=>{var v=e.target.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(v)?'':'none')};
$('#th').onchange=e=>document.body.dataset.t=e.target.value;
$('#ps').onchange=e=>$('#bd').className=e.target.value;
$('#pa').onclick=e=>{e.preventDefault();$('#pv').style.display='flex'};
$('#px').onclick=()=>$('#pv').style.display='none';
$('#ck2').onchange=e=>$('#px').disabled=!e.target.checked;
$('#cp').onclick=()=>{var u='https://coaches.github.io';(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).catch(()=>{var t=document.createElement('textarea');t.value=u;document.body.append(t);t.select();document.execCommand('copy');t.remove()}).finally(()=>{$('#cp').textContent='✅ Скопировано';setTimeout(()=>$('#cp').textContent='📋 Копировать',1500)})};
$('#pv').style.display='flex';
