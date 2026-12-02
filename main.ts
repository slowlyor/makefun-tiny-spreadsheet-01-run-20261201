import*as f from'node:fs';
const I=v=>v&&typeof v=='object'&&v.e,M=Math.floor;
const v0={e:'#VALUE!'},v1={e:'#DIV/0!'},v2={e:'#REF!'},v3={e:'#NAME?'},v4={e:'#N/A'},v5={e:'#NUM!'},v6={e:'#CIRC!'};
const T=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let i=0,c=null;
const nx=()=>{T.lastIndex=i;let m=T.exec(s);if(m){i=T.lastIndex;return m}if(!s.slice(i).trim())return null;throw 0};
const is=v=>c&&c[5]===v,adv=()=>{c=nx()};
const pr={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pe=p=>{let l=pc();while(c&&pr[c[5]]>=p){let o=c[5];adv();l=['b',o,l,pe(pr[o]+1)]}return l};
const pm=()=>{let v=c;if(!v)throw 0;adv();
if(v[1]!==undefined)return['l',+v[1]];
if(v[2]!==undefined)return['l',v[2].slice(1,-1)];
if(v[3]!==undefined){let p=v[3].replaceAll('$','').split(':'),d=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
if(p.length<2){let q=d(p[0]);return['e',q.c,q.r,q.c,q.r]}let a=d(p[0]),b=d(p[1]);return['g',Math.min(a.c,b.c),Math.min(a.r,b.r),Math.max(a.c,b.c),Math.max(a.r,b.r)]}
if(v[4]!==undefined){let w=v[4].toUpperCase();
if(is('(')){adv();let a=[];if(!is(')')){a.push(pe(1));while(is(',')){adv();a.push(pe(1))}}if(!is(')'))throw 0;adv();return['f',w,a]}
if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['f',w,[]]}
if(v[5]=='('){let e=pe(1);if(!is(')'))throw 0;adv();return e}throw 0};
const un=()=>{if(is('-')||is('+')){let o=c[5];adv();return['n',o,un()]}return pm()};
const pc=()=>{let a=un();while(is('%')){adv();a=['p',a]}return a};
adv();let g=pe(1);if(c)throw 0;return g}
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const a=v=>typeof v=='number'?v:v===null?0:I(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:v0)(N.exec(v));
const q=v=>typeof v=='string'?v:v===null?'':I(v)?v:typeof v=='boolean'?(v&&'TRUE'||'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:I(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??v0);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(x,y)=>x===null?({number:0,string:'',boolean:false}[typeof y]??0):x;
const O=(x,y)=>{x=bl(x,y);y=bl(y,x);let c=R(x),d=R(y);if(c!=d)return c<d?-1:1;if(c==1)x=x.toLowerCase(),y=y.toLowerCase();return x<y?-1:x>y?1:0};
const F=x=>Number.isFinite(x)?x:v5;
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
const G=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number);
function V(t){let at=[];const cf=u=>u[0]=="'"?u.slice(1):{TRUE:true,FALSE:false}[u]??(u==+u?+u:u);
for(let s of t.trim().split('\n')){let n=s.indexOf('\t'),c=s.charCodeAt(0)-64,r=+s.slice(1,n),u=s.slice(n+1),f=u.startsWith('=');at[r*32+c]={k:s.slice(0,n),c,r,f,a:f?P(u.slice(1)):null,v:f?undefined:cf(u)}}
const cv=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f||x.v!==undefined)return x.v;if(x.g)return v6;x.g=1;x.v=e(x.a);x.g=0;return x.v};
const rc=n=>/[eg]/.test(n[0])?n.slice(1):null;
const cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const nz=A=>{let s=0,n=0,mn=1/0,mx=-1/0;const u=v=>{if(typeof v=='number'){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v}};for(let x of A){let q=rc(x);if(q){for(let v of cs(q)){if(I(v))return v;u(v)}}else{let v=a(e(x));if(I(v))return v;u(v)}}return[s,n,mn,mx]};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||I(x)||R(x)!=R(v))continue;let o=O(x,v);if(t===0){if(o===0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const sd=(A,l)=>{let t=q(e(A[0]));if(I(t))return t;let n=nn(A[1]||['l',1]);if(I(n))return n;if(n<0)return v0;return l?t.slice(0,n):t.slice(t.length-n)};
const pt=(A,k)=>{let n=a(e(A[0]));if(I(n))return n;n=M(n);if(n<61||n>2958465)return v5;return G(n-25569)[k]};
const nn=x=>{let v=a(e(x));return I(v)?v:Math.trunc(v)};
const U={
SUM:A=>{let r=nz(A);return I(r)?r:F(r[0])},
AVERAGE:A=>{let r=nz(A);return I(r)?r:r[1]?F(r[0]/r[1]):v1},
MIN:A=>{let r=nz(A);return I(r)?r:r[1]?r[2]:0},
MAX:A=>{let r=nz(A);return I(r)?r:r[1]?r[3]:0},
COUNT:A=>{let n=0;for(let x of A){let w=rc(x);if(w){for(let v of cs(w))if(typeof v=='number')n++;continue}let v=e(x);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&N.test(v)))n++}return n},
IF:A=>{let c=B(e(A[0]));if(I(c))return c;return c?e(A[1]):A.length==3?e(A[2]):false},
VLOOKUP:A=>{let v=e(A[0]);if(I(v))return v;if(v===null)return v4;let w=rc(A[1]);if(!w)return v0;let c=nn(A[2]);if(I(c))return c;let p=A.length<4||B(e(A[3]));if(I(p))return p;if(c<1)return v0;if(c>w[2]-w[0]+1)return v2;let k=lk(v,cs([w[0],w[1],w[0],w[3]]),p?1:0);return k<0?v4:cv(w[0]+c-1,w[1]+k)},
INDEX:A=>{let w=rc(A[0]);if(!w)return v0;let r=nn(A[1]);if(I(r))return r;let c=1;if(A.length==3){c=nn(A[2]);if(I(c))return c}else if(w[1]==w[3]&&w[2]>w[0]){c=r;r=1}if(r<1||c<1)return v0;if(r>w[3]-w[1]+1||c>w[2]-w[0]+1)return v2;return cv(w[0]+c-1,w[1]+r-1)},
MATCH:A=>{let v=e(A[0]);if(I(v))return v;if(v===null)return v4;let w=rc(A[1]);if(!w)return v0;let t=A.length==3?nn(A[2]):1;if(I(t))return t;t=Math.sign(t);if(w[1]!=w[3]&&w[0]!=w[2])return v4;let k=lk(v,cs(w),t);return k<0?v4:k+1},
CONCAT:A=>{let s='';for(let x of A){let w=rc(x);for(let v of w?cs(w):[e(x)]){let t=q(v);if(I(t))return t;s+=t}}return s},
LEFT:A=>sd(A,true),
RIGHT:A=>sd(A,false),
LEN:A=>{let t=q(e(A[0]));return I(t)?t:t.length},
DATE:A=>{let p=A.map(nn);for(let n of p)if(I(n))return n;let y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return v5;let s=D(y,m,d)+25569;return s<61||s>2958465?v5:s},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
function e(n){let k=n[0];
if(k=='l')return n[1];
if(k=='e')return cv(n[1],n[2]);
if(k=='g')return v0;
if(k=='n'){let v=e(n[2]);if(n[1]==='+')return v;let x=a(v);return I(x)?x:-x||0}
if(k=='p'){let x=a(e(n[1]));return I(x)?x:x/100}
if(k=='f')return U[n[1]]?U[n[1]](n[2]):v3;
let o=n[1],x=e(n[2]),y=e(n[3]);
if(I(x))return x;if(I(y))return y;
if(o=='&')return q(x)+q(y);
if(o[0]=='='||o[0]=='<'||o[0]=='>'){let d=O(x,y);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
let v=a(x);if(I(v))return v;let w=a(y);if(I(w))return w;
if(o=='/'&&w===0)return v1;
let r={'+':v+w,'-':v-w,'*':v*w,'/':v/w,'^':Math.pow(v,w)}[o];
if(o=='^'&&(v===0&&w<=0||Number.isNaN(r)))return v===0&&w<0?v1:v5;
return F(r)}
const fm=v=>I(v)?v.e:v===null?'0':typeof v=='string'?JSON.stringify(v):typeof v=='number'?String(v||0):v?'TRUE':'FALSE';
return at.filter(x=>x&&x.f).map(x=>x.k+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
const p=process.env,X=p.MAKEFUN_INPUT_DIR??'/input',J=p.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of f.readdirSync(X)){let a=X+'/'+id,b=J+'/'+id;f.mkdirSync(b,{recursive:true});f.writeFileSync(b+'/values.txt',V(f.readFileSync(a+'/workbook.txt','utf8')))}
