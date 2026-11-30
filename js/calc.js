const S={tx:[],inv:[],assets:[],cats:[],snaps:[],prices:{},set:{cur:'IDR',locale:'id-ID',target:0}};
let IC={items:[],byM:{}};
const sum=a=>a.reduce((s,x)=>s+x,0);
const KIND={cash:'Cash',bank:'Rekening Bank',darurat:'Dana Darurat',deposito:'Deposito',emas:'Emas',lain:'Aset Lainnya',utang:'Utang / Kewajiban'};
const shift=(m,n)=>{const [y,o]=m.split('-').map(Number),d=new Date(y,o-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
// Investasi: Buy/Sell memakai rata-rata biaya. Setoran (Buy) bukan keuntungan; Fee mengurangi realized.
const N=v=>{v=+v;return isFinite(v)?v:0};
function invCalc(){const m=new Map(),byM={};
 [...S.inv].sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||a.id-b.id).forEach(t=>{
  const nm=String(t.name),u=N(t.units),pr=N(t.price),am=N(t.amount);let i=m.get(nm);
  if(!i){i={name:nm,cls:t.cls,units:0,cost:0,buys:0,proceeds:0,real:0,div:0,last:0};m.set(nm,i)}
  const b=byM[String(t.date||'').slice(0,7)]??={buy:0,sell:0,real:0,div:0};i.cls=t.cls;
  if(t.type==='Buy'){i.units+=u;i.cost+=am;i.buys+=am;i.last=pr;b.buy+=am}
  else if(t.type==='Sell'){const x=Math.min(u,i.units),avg=i.units?i.cost/i.units:0,g=am-avg*x;i.real+=g;i.cost-=avg*x;i.units-=x;i.proceeds+=am;i.last=pr;b.real+=g;b.sell+=am}
  else if(t.type==='Fee'){i.real-=am;b.real-=am}
  else{i.div+=am;b.div+=am}});
 const items=[...m.values()];items.forEach(i=>{i.price=N(S.prices[i.name]??i.last);i.mv=i.units*i.price;i.unreal=i.mv-i.cost;i.ret=i.unreal+i.real+i.div;i.retPct=i.buys?i.ret/i.buys:NaN});
 return{items,byM}}
// Investasi dihitung otomatis dari modul Investasi (tidak double counting dengan Aset manual).
function totals(){const it=IC.items,g=k=>sum(it.map(i=>i[k])),man=sum(S.assets.filter(a=>a.kind!=='utang').map(a=>a.value)),liab=sum(S.assets.filter(a=>a.kind==='utang').map(a=>a.value)),invMV=g('mv'),A=man+invMV;
 return{invMV,man,A,liab,nw:A-liab,cost:g('cost'),unreal:g('unreal'),real:g('real'),div:g('div'),ret:g('ret'),buys:g('buys'),proceeds:g('proceeds')}}
function stats(p){const f=t=>t.date.startsWith(p),T=y=>sum(S.tx.filter(t=>t.type===y&&f(t)).map(t=>t.amount)),inc=T('in'),exp=T('out')+sum(S.tx.filter(t=>t.type==='transfer'&&f(t)).map(t=>t.fee||0)),
 b=Object.entries(IC.byM).filter(([k])=>k.startsWith(p)).map(x=>x[1]),g=k=>sum(b.map(x=>x[k]));
 return{inc,exp,sav:inc-exp,rate:inc?(inc-exp)/inc:NaN,buy:g('buy'),sell:g('sell'),real:g('real'),div:g('div')}}
const allMonths=()=>[...new Set(S.tx.map(t=>t.date.slice(0,7)))].sort();
const snapsSorted=()=>[...S.snaps].sort((a,b)=>a.id<b.id?-1:1);
