var V={p:100,n:320,b:330,r:500,q:900,k:0},D={n:[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],k:[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],b:[[-1,-1],[-1,1],[1,-1],[1,1]],r:[[-1,0],[1,0],[0,-1],[0,1]]},N=0,T=0,TO=0,KL=[],ST=[8,10,12],SY=[[14,6,5],[6,16,20],[8,10,12]];
function att(b,s,by){var r=s>>3,c=s&7,W=by=='w',i,d,x,y,p,dg,pr=W?r+1:r-1;
for(i=-1;i<2;i+=2)if(pr>=0&&pr<8&&c+i>=0&&c+i<8&&b[pr*8+c+i]==(W?'P':'p'))return 1;
for(d of D.n){y=r+d[0];x=c+d[1];if(y>=0&&y<8&&x>=0&&x<8&&b[y*8+x]==(W?'N':'n'))return 1}
for(d of D.k){y=r+d[0];x=c+d[1];if(y>=0&&y<8&&x>=0&&x<8&&b[y*8+x]==(W?'K':'k'))return 1}
for(d of D.b.concat(D.r)){y=r+d[0];x=c+d[1];dg=d[0]&&d[1];
while(y>=0&&y<8&&x>=0&&x<8){p=b[y*8+x];if(p){if(p==(W?'Q':'q')||p==(W?(dg?'B':'R'):(dg?'b':'r')))return 1;break}y+=d[0];x+=d[1]}}
return 0}
function gen(P,co){var b=P.b,W=P.t=='w',o=[],s,p,k,r,f,i,d,y,x,q,c=P.c,dr,y1,row,ob;
function ad(f,t,z){var m={f:f,t:t};if(z)m[z]=1;if(b[f]==(W?'P':'p')&&(t>>3)==(W?0:7))m.p='q';o.push(m)}
for(s=0;s<64;s++){p=b[s];if(!p||(p<'a')!=W)continue;k=p.toLowerCase();r=s>>3;f=s&7;
if(k=='p'){dr=W?-1:1;y1=r+dr;if(y1<0||y1>7)continue;
if(!co&&!b[y1*8+f]){ad(s,y1*8+f);if(r==(W?6:1)&&!b[(r+2*dr)*8+f])ad(s,(r+2*dr)*8+f)}
for(i=-1;i<2;i+=2){x=f+i;if(x<0||x>7)continue;q=y1*8+x;if(b[q]){if((b[q]<'a')!=W)ad(s,q)}else if(q==P.e)ad(s,q,'e')}
}else if(k=='n'||k=='k'){
for(d of D[k]){y=r+d[0];x=f+d[1];if(y<0||y>7||x<0||x>7)continue;q=y*8+x;if(b[q]?(b[q]<'a')!=W:!co)ad(s,q)}
if(k=='k'&&!co){row=W?56:0;ob=W?'b':'w';
if(s==row+4&&!att(b,s,ob)){
if(c.includes(W?'K':'k')&&!b[row+5]&&!b[row+6]&&b[row+7]==(W?'R':'r')&&!att(b,row+5,ob)&&!att(b,row+6,ob))o.push({f:s,t:row+6,c:1});
if(c.includes(W?'Q':'q')&&!b[row+1]&&!b[row+2]&&!b[row+3]&&b[row]==(W?'R':'r')&&!att(b,row+3,ob)&&!att(b,row+2,ob))o.push({f:s,t:row+2,c:1})}}
}else{for(d of k=='b'?D.b:k=='r'?D.r:D.b.concat(D.r)){y=r+d[0];x=f+d[1];
while(y>=0&&y<8&&x>=0&&x<8){q=y*8+x;if(b[q]){if((b[q]<'a')!=W)ad(s,q);break}if(!co)ad(s,q);y+=d[0];x+=d[1]}}}}
return o}
function mk(P,m){var b=P.b.slice(),p=b[m.f],W=P.t=='w',c=P.c,e=-1,h=P.h+1,k=p.toLowerCase();
if(b[m.t]||k=='p')h=0;
b[m.t]=m.p?(W?'Q':'q'):p;b[m.f]=0;
if(m.e)b[m.t+(W?8:-8)]=0;
if(k=='p'&&Math.abs(m.t-m.f)==16)e=(m.f+m.t)/2;
if(m.c){if(m.t>m.f){b[m.t-1]=b[m.t+1];b[m.t+1]=0}else{b[m.t+1]=b[m.t-2];b[m.t-2]=0}}
if(p=='K')c=c.replace('K','').replace('Q','');
if(p=='k')c=c.replace('k','').replace('q','');
[m.f,m.t].forEach(function(s){var z={63:'K',56:'Q',7:'k',0:'q'}[s];if(z)c=c.replace(z,'')});
return{b:b,t:W?'b':'w',c:c,e:e,h:h}}
function legal(P){var ks=P.t=='w'?'K':'k',o=[];gen(P).forEach(function(m){var n=mk(P,m);if(!att(n.b,n.b.indexOf(ks),n.t))o.push(m)});return o}
function ev(b){var s=0,m=0,ks=[],i,p,k,w,r,c,cen,v,g,bp=[0,0],dp=[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]];
for(i=0;i<64;i++){p=b[i];if(!p)continue;k=p.toLowerCase();w=p<'a';r=i>>3;c=i&7;cen=3.5-Math.max(Math.abs(r-3.5),Math.abs(c-3.5));v=V[k];
g=w?(r<7&&((c>0&&b[i+7]=='P')||(c<7&&b[i+9]=='P'))):(r>0&&((c>0&&b[i-9]=='p')||(c<7&&b[i-7]=='p')));
if(k=='n'){v+=cen*10;m++}else if(k=='b'){v+=cen*5;m++;bp[+w]++}else if(k=='p'){v+=cen*4+(w?6-r:r-1)*ST[0];dp[+w][c]++}else if(k=='q'){v+=cen*2;m+=2}else if(k=='r')m+=2;else ks.push([w,cen,i]);
if(g&&k!='k')v+=ST[1];
s+=w?v:-v}
if(bp[1]>1)s+=30;if(bp[0]>1)s-=30;
for(c=0;c<8;c++){if(dp[1][c]>1)s-=12*(dp[1][c]-1);if(dp[0][c]>1)s+=12*(dp[0][c]-1)}
ks.forEach(function(a){var kw=a[0],ki=a[2],kc=ki&7,d=kw?-8:8,pn=kw?'P':'p',sh=0,x;v=m<7?a[1]*10:-a[1]*6;
if(m>=7)for(x=-1;x<2;x++)if(kc+x>=0&&kc+x<8&&b[ki+d+x]==pn)sh++;
v+=sh*ST[2];s+=kw?v:-v});return s}
function ord(L,P,pl){L.forEach(function(m){var v=P.b[m.t];m.o=(v?10*V[v.toLowerCase()]-V[P.b[m.f].toLowerCase()]/10:0)+(m.p?800:0);if(!v&&KL[pl]&&KL[pl].f==m.f&&KL[pl].t==m.t)m.o+=50});return L.sort(function(a,b){return b.o-a.o})}
function qs(P,a,b){if(++N%2048==0&&Date.now()>T)TO=1;if(TO)return 0;
var s=ev(P.b)*(P.t=='w'?1:-1),ks=P.t=='w'?'K':'k',L,i,n,v;if(s>=b)return b;if(s>a)a=s;L=ord(gen(P,1),P);
for(i=0;i<L.length;i++){n=mk(P,L[i]);if(att(n.b,n.b.indexOf(ks),n.t))continue;v=-qs(n,-b,-a);if(v>=b)return b;if(v>a)a=v}return a}
function ns(P,d,a,b,pl){if(++N%2048==0&&Date.now()>T)TO=1;if(TO)return 0;
var W=P.t,ks=W=='w'?'K':'k',op=W=='w'?'b':'w',ck=att(P.b,P.b.indexOf(ks),op),n0=0,L,i,n,v,m;
if(ck&&pl<12)d++;
if(d<=0)return qs(P,a,b);
if(d>=3&&!ck&&b<9e4&&P.b.some(function(x){return x&&'kKpP'.indexOf(x)<0&&(x<'a')==(W=='w')})){v=-ns({b:P.b,t:op,c:P.c,e:-1,h:P.h},d-3,-b,-b+1,pl+1);if(TO)return 0;if(v>=b)return b}
L=ord(gen(P),P,pl);
for(i=0;i<L.length;i++){m=L[i];n=mk(P,m);if(att(n.b,n.b.indexOf(ks),n.t))continue;n0++;v=i>3&&d>2&&!ck&&!P.b[m.t]&&!m.p?-ns(n,d-2,-b,-a,pl+1):a+1;if(v>a)v=-ns(n,d-1,-b,-a,pl+1);if(TO)return 0;if(v>=b){if(!P.b[m.t])KL[pl]=m;return b}if(v>a)a=v}
if(!n0)return ck?-99999+pl:0;return a}
function think(P,elo,lim,sty){var L=legal(P),pr=Math.pow(Math.max(0,1500-elo)/1500,2)*.7;
if(L.length<2)return L[0];
if(Math.random()<pr)return L[Math.random()*L.length|0];
var dep=elo<500?2:elo<1000?3:elo<1600?4:elo<2200?5:9,tl=elo<1000?300:elo<1600?800:elo<2200?1500:elo<2700?3000:4500,best=ord(L,P)[0],d,i,m,v,a,bm,n;
T=Date.now()+(lim?Math.min(tl,lim):tl);N=0;TO=0;KL=[];ST=SY[sty==null?2:sty];
for(d=1;d<=dep;d++){a=-1e5;bm=null;L.splice(L.indexOf(best),1);L.unshift(best);
for(i=0;i<L.length;i++){m=L[i];n=mk(P,m);v=-ns(n,d-1,-1e5,-a,1)+Math.random()*(elo<2000?12:1);if(TO)break;if(v>a){a=v;bm=m}}
if(TO||!bm)break;best=bm}
return best}
