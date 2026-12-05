const $=(s,e=document)=>e.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>{try{return new Intl.NumberFormat(S.set.locale,{style:'currency',currency:S.set.cur,maximumFractionDigits:S.set.cur==='IDR'?0:2}).format(n||0)}catch{return String(Math.round(n||0))}};
const pc=n=>isFinite(n)?(n*100).toFixed(1)+'%':'–';
const num=v=>{const n=parseFloat(v);return isFinite(n)?n:NaN};
const cl=n=>n<0?'neg':n>0?'pos':'';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';setTimeout(()=>t.className='',2800)};
const card=(l,v,c='')=>`<div class=k><small>${l}</small><b class="${c}">${v}</b></div>`;
const tbl=(h,r)=>`<div class=tw><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.length?r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan=${h.length} class=muted>Belum ada data</td></tr>`}</tbody></table></div>`;
const opts=(a,sel)=>a.map(([v,t])=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(t)}</option>`).join('');
const TY={in:'Pemasukan',out:'Pengeluaran',transfer:'Transfer Internal'};
const UI={y:'',m:'',rm:'',wt:'savings',tm:'',tv:'daily',tq:'',td:'',dr:6};let after=null;
const COL=['#27a644','#111111','#6b7280','#1a7f37','#9ca3af','#4ade80','#374151','#d1d5db'],CH={};
function chart(id,type,labels,sets,single){const c=$('#'+id);if(!c)return;CH[id]?.destroy();
 if(typeof Chart==='undefined'){c.parentNode.innerHTML='<p class=muted>Grafik butuh Chart.js (buka aplikasi sekali dengan internet).</p>';return}
 Chart.defaults.font.size=14;Chart.defaults.color='#111';Chart.defaults.borderColor='#e3e5e8';Chart.defaults.font.family='Inter,system-ui,sans-serif';CH[id]=new Chart(c,{type,data:{labels,datasets:sets},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:!single&&(sets.length>1||type==='doughnut')}},scales:type==='doughnut'?{}:{x:{ticks:{maxTicksLimit:4,maxRotation:0}},y:{ticks:{maxTicksLimit:4,callback:v=>new Intl.NumberFormat(S.set.locale,{notation:'compact'}).format(v)}}}}})}
const cbox=(id,t)=>`<div class=card><b class=st>${t}</b><div class=cbox><canvas id=${id}></canvas></div></div>`;
const G='#27a644';
async function loadAll(){for(const s of STORES)S[s]=await DB.all(s);S.prices=await DB.getKV('prices')||{};S.set={cur:'IDR',locale:'id-ID',target:0,...(await DB.getKV('set')||{})};IC=invCalc()}
async function autoSnap(){const t=totals(),id=today().slice(0,7),o=S.snaps.find(s=>s.id===id);
 if(!o||o.nw!==t.nw||o.inv!==t.invMV||o.A!==t.A||o.liab!==t.liab){await DB.put('snaps',{id,A:t.A,liab:t.liab,nw:t.nw,inv:t.invMV});S.snaps=await DB.all('snaps')}}
async function reload(){await loadAll();await autoSnap();render()}
const NAV={dashboard:`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><rect x=3 y=3 width=7 height=7 rx=1 /><rect x=14 y=3 width=7 height=7 rx=1 /><rect x=14 y=14 width=7 height=7 rx=1 /><rect x=3 y=14 width=7 height=7 rx=1 /></svg>`,transaksi:`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>`,kekayaan:`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,reports:`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,settings:`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/></svg>`},SH={reports:'Laporan',settings:'Pengaturan'};
const PAGES={dashboard:['Dashboard',pgDash],transaksi:['Transaksi',pgTx],kekayaan:['Kekayaan',pgWealth],reports:['Laporan Bulanan',pgRep],settings:['Pengaturan & Backup',pgSet]};
function render(){let h=location.hash.slice(1);if(h==='income'||h==='expense')h='transaksi';if(['savings','invest','assets'].includes(h)){UI.wt=h;h='kekayaan'}const k=PAGES[h]?h:'dashboard';after=null;
 $('#menu').innerHTML=Object.entries(PAGES).map(([id,[t]])=>`<a href="#${id}" class="${id===k?'on':''}">${NAV[id]}<span class=lf>${t}</span><span class=ls>${SH[id]||t}</span></a>`).join('')+'<p class=muted style="padding:8px 10px">Versi 17</p>';
 let h2=`<h2>${PAGES[k][0]}</h2>`;
 try{h2+=PAGES[k][1]()}catch(e){console.error(e);after=null;if(k==='kekayaan')UI.wt='savings';h2+=(k==='kekayaan'?wtabs(''):'')+`<div class=card><b class=st>Terjadi kesalahan pada halaman ini</b><p class=muted>${esc(e.message)}</p><p class=muted>${esc((e.stack||'').split('\n').slice(0,3).join(' | '))}</p></div>`}
 $('#main').innerHTML=h2;try{after?.()}catch(e){console.error(e);toast('Grafik gagal dimuat: '+e.message)}}
// ---------- Dashboard
const dcard=(id,t,pre='',post='')=>`<div class=card><b class=st>${t}</b>${pre}<div class=cbox><canvas id=${id}></canvas></div>${post}</div>`;
function pgDash(){const T=totals(),st=stats(''),R=UI.dr||6,cur=today().slice(0,7),sn=snapsSorted(),lb=m=>MN[+m.slice(5)-1],
 mws=R===1?[shift(cur,-1),cur]:Array.from({length:R},(_,i)=>shift(cur,i-R+1)),fs=sn.filter(s=>mws.includes(s.id)),
 net=t=>t.type==='in'?t.amount:t.type==='out'?-t.amount:-(t.fee||0);
 let fl,fLab,cumv,c;
 if(R===1){const days=[];for(let i=29;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push(d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()))}
  fLab=days.map(d=>String(+d.slice(8)));fl=days.map(d=>stats(d));c=sum(S.tx.filter(t=>t.date<days[0]).map(net))}
 else{fLab=mws.map(lb);fl=mws.map(m=>stats(m));c=sum(S.tx.filter(t=>t.date<mws[0]+'-01').map(net))}
 cumv=fl.map(x=>c+=x.sav);
 const lab=[],dat=[];Object.entries(KIND).filter(([k])=>k!=='utang').forEach(([k,n])=>{const v=sum(S.assets.filter(a=>a.kind===k).map(a=>a.value));if(v>0){lab.push(n);dat.push(v)}});if(T.invMV>0){lab.push('Investasi');dat.push(T.invMV)}
 const tot=sum(dat),pf=sn.map((s,i)=>i?{m:s.id,v:(s.inv-sn[i-1].inv)-((IC.byM[s.id]?.buy||0)-(IC.byM[s.id]?.sell||0))}:null).filter(x=>x&&mws.includes(x.m));
 after=()=>{chart('c1','line',fs.map(s=>lb(s.id)),[{label:'Net Worth',data:fs.map(s=>s.nw),borderColor:G,backgroundColor:G+'33',fill:true,tension:.3}],1);
  chart('c2','bar',fLab,[{label:'Pemasukan',data:fl.map(x=>x.inc),backgroundColor:G},{label:'Pengeluaran',data:fl.map(x=>x.exp),backgroundColor:'#dc2626'}],1);
  chart('c3','line',fLab,[{label:'Tabungan',data:cumv,borderColor:'#111',tension:.3,pointRadius:R===1?0:3}],1);
  chart('c4','line',fs.map(s=>lb(s.id)),[{label:'Nilai Investasi',data:fs.map(s=>s.inv),borderColor:G,tension:.3}],1);
  chart('c5','doughnut',lab,[{data:dat,backgroundColor:COL}],1);
  chart('c6','bar',pf.map(x=>lb(x.m)),[{label:'Performa',data:pf.map(x=>x.v),backgroundColor:pf.map(x=>x.v>=0?G:'#dc2626')}],1)};
 const rows=[['Total Aset',fmt(T.A)],['Total Kewajiban',fmt(T.liab)],['Net Worth',fmt(T.nw),cl(T.nw)],['Total Pemasukan',fmt(st.inc)],['Total Pengeluaran',fmt(st.exp)],['Total Tabungan',fmt(st.sav),cl(st.sav)],['Savings Rate',pc(st.rate)],['Nilai Investasi',fmt(T.invMV)],['Untung/Rugi Investasi',fmt(T.unreal+T.real),cl(T.unreal+T.real)],['Dividen & Kupon',fmt(T.div)]];
 return `<div class=card><b class=st>Ringkasan Keuangan</b>${rows.map(([l,v,k])=>`<div class=ir><span>${l}</span><b class="${k||''}">${v}</b></div>`).join('')}</div>
 <div class=rng><b class=st>Performa</b>${[1,3,6].map(n=>`<button class="pill ${n===R?'on':''}" data-a=drange data-id=${n}>${n} Bulan</button>`).join('')}</div>
 <p class=muted style="margin:0 0 8px">${R===1?'Pemasukan, pengeluaran, dan tabungan: 30 hari terakhir. Net worth dan investasi: bulan lalu ke bulan ini.':`Grafik menampilkan ${R} bulan terakhir.`}</p>
 <div class=g22>${dcard('c1','Perkembangan Net Worth')}${dcard('c2','Pemasukan vs Pengeluaran',`<div><span class="lg exp"><i style="background:#dc2626"></i>Keluar</span><span class="lg inc"><i style="background:${G}"></i>Masuk</span></div>`)}${dcard('c3','Perkembangan Tabungan')}${dcard('c4','Perkembangan Nilai Investasi')}
 ${dcard('c5','Komposisi Aset','',`<div>${lab.map((n,i)=>`<span class=lg><i style="background:${COL[i%COL.length]}"></i>${esc(n)} ${pc(dat[i]/tot)}</span>`).join('')}</div>`)}${dcard('c6','Performa Investasi Bulanan')}</div>`}
// ---------- Transaksi
const catOpts=(ty,sel)=>ty==='transfer'?'<option>Transfer Internal</option>':opts(S.cats.filter(c=>c.type===ty).map(c=>[c.name,c.name]),sel);
const txKey=t=>[t.date,t.type,t.cat,t.amount,t.note,t.from||'',t.to||'',t.fee||0].join('|');
const rd=v=>Math.round(v*100)/100,an=id=>S.assets.find(a=>a.id===id)?.name??'(dihapus)',assetOpts=()=>opts(S.assets.map(a=>[String(a.id),a.name+' ('+KIND[a.kind]+')']));
async function applyT(t,sign){if(!t||t.type!=='transfer')return;const f=S.assets.find(a=>a.id===t.from),o=S.assets.find(a=>a.id===t.to),tot=t.amount+(t.fee||0);
 if(f){f.value=rd(f.value+sign*(f.kind==='utang'?tot:-tot));await DB.put('assets',f)}
 if(o){o.value=rd(o.value+sign*(o.kind==='utang'?-t.amount:t.amount));await DB.put('assets',o)}}
const MN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],DN=['Min','Sen','Sel','Rab','Kam','Jum','Sab'],pad=n=>String(n).padStart(2,'0');
const cp=n=>new Intl.NumberFormat(S.set.locale,{notation:'compact',maximumFractionDigits:1}).format(n).replace(/\s/g,'');
const dsum=a=>({inc:sum(a.filter(t=>t.type==='in').map(t=>t.amount)),exp:sum(a.map(t=>t.type==='out'?t.amount:t.type==='transfer'?(t.fee||0):0))});
const trow=t=>{const tf=t.type==='transfer',n=tf&&t.from?`${esc(an(t.from))} → ${esc(an(t.to))}${t.fee?' · biaya '+fmt(t.fee):''}${t.note?' · '+esc(t.note):''}`:esc(t.note);return `<div class=tr data-a=txedit data-id=${t.id}><span class=c>${tf?'Transfer':esc(t.cat)}</span><span class=n>${n}</span><b class="${t.type==='in'?'inc':t.type==='out'?'exp':''}">${fmt(t.amount)}</b></div>`}
function pgTx(){UI.tm=UI.tm||today().slice(0,7);after=txBody;
 return `<div class=tnav><button class=ic data-a=tprev>‹</button><b id=tl></b><button class=ic data-a=tnext>›</button><span class=sp></span><button class=ic data-a=tsearch>🔍</button></div>
 <div id=sbar ${UI.tq?'':'hidden'}><input id=q placeholder="Cari kategori/catatan (semua tanggal)" value="${esc(UI.tq)}" style="width:100%;margin-bottom:8px"></div>
 <div class=tabs>${[['daily','Harian'],['cal','Kalender'],['month','Bulanan']].map(([k,n])=>`<button class="pill ${UI.tv===k?'on':''}" data-a=tview data-id=${k}>${n}</button>`).join('')}</div><div id=tb></div>
 <button class=fab data-a=txnew aria-label="Tambah transaksi"><svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2.5 stroke-linecap=round><path d="M12 5v14M5 12h14"/></svg></button>
 <div id=md class=modal hidden><div class=sheet><h3 id=mt style="margin:0 0 10px">Tambah Transaksi</h3><form id=f class=tform><input type=hidden name=id><input type=hidden name=type value=out>
 <div class=seg>${Object.entries(TY).map(([k,n])=>`<button type=button data-a=settype data-id=${k} class="${k==='out'?'on':''}">${k==='in'?'Pendapatan':k==='out'?'Pengeluaran':'Transfer'}</button>`).join('')}</div>
 <label class=trow><span>Tanggal</span><input type=date name=date required value="${today()}"></label><label class=trow><span>Total</span><input type=number name=amount min=0 step=any required inputmode=decimal placeholder=0></label>
 <label class="trow gn"><span>Kategori</span><select name=cat>${catOpts('out')}</select></label>
 <div class=gt hidden>${S.assets.length<2?'<p class=muted style="margin:8px 0">Transfer butuh minimal 2 aset. Tambahkan dulu di Kekayaan → Aset & Utang.</p>':''}<label class=trow><span>Uang keluar</span><select name=from>${assetOpts()}</select></label><div style=position:relative><label class=trow><span>Uang masuk</span><select name=to>${assetOpts()}</select></label><button type=button class=ic data-a=swap style="position:absolute;right:0;top:6px" aria-label=Tukar>⇅</button></div><label class=trow><span>Biaya</span><input type=number name=fee min=0 step=any inputmode=decimal placeholder="0 (opsional)"></label></div>
 <label class=trow><span>Catatan</span><input name=note maxlength=120></label>
 <div class=btns><button class=btn>Simpan</button><button type=button class=btn2 data-a=txcancel>Batal</button></div><div class=btns id=mx hidden><button type=button class="btn2 dg" data-a=txdelm>Hapus</button><button type=button class=btn2 data-a=txcopy>Salin</button></div>
 <p class="muted" style=margin:10px 0 0>Transfer memindahkan saldo antar aset dan bukan pengeluaran (hanya biayanya yang dihitung). Pembelian investasi dicatat di menu Investasi.</p></form></div></div>`}
function group(a){if(!a.length)return '<p class=muted style="padding:16px 4px">Belum ada transaksi.</p>';const g={};
 [...a].sort((x,y)=>y.date.localeCompare(x.date)||y.id-x.id).forEach(t=>(g[t.date]??=[]).push(t));
 return Object.entries(g).map(([d,r])=>{const s=dsum(r),[Y,M,D]=d.split('-').map(Number);return `<div class=dh><span class=d>${D}</span><span class=w>${DN[new Date(Y,M-1,D).getDay()]}</span><span class=muted>${M}.${Y}</span><span class=r><span class=inc>${fmt(s.inc)}</span><span class=exp>${fmt(s.exp)}</span></span></div>`+r.map(trow).join('')}).join('')}
function calHtml(mo,P){const[Y,M]=mo.split('-').map(Number),first=new Date(Y,M-1,1).getDay(),n=new Date(Y,M,0).getDate(),by={};P.forEach(t=>(by[t.date]??=[]).push(t));
 let c=DN.map(d=>`<div class=h>${d}</div>`).join('')+'<div class=z></div>'.repeat(first);
 for(let d=1;d<=n;d++){const ds=mo+'-'+pad(d),s=dsum(by[ds]||[]);c+=`<div class="${ds===UI.td?'sel':''} ${ds===today()?'today':''}" data-a=tday data-id=${ds}><b>${d}</b>${s.inc?`<i class=inc>${cp(s.inc)}</i>`:''}${s.exp?`<i class=exp>${cp(s.exp)}</i>`:''}</div>`}
 return `<div class=cal>${c}</div>`+(UI.td&&UI.td.startsWith(mo)?'<div style=margin-top:10px>'+group(by[UI.td]||[])+'</div>':'<p class=muted>Ketuk tanggal untuk melihat atau menambah transaksi pada hari itu.</p>')}
function monthsHtml(y){let h='';const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),dd=d=>pad(d.getDate())+'.'+pad(d.getMonth()+1);
 for(let m=12;m>=1;m--){const mo=y+'-'+pad(m),P=S.tx.filter(t=>t.date.startsWith(mo)),s=dsum(P);
  h+=`<div class=mrow data-a=tmonth data-id=${mo}><b>${MN[m-1]}</b><span class=inc>${fmt(s.inc)}</span><span style="text-align:right"><span class=exp>${fmt(s.exp)}</span><br><small class=muted>${fmt(s.inc-s.exp)}</small></span></div>`;
  if(mo===UI.tm){const W=[],last=new Date(y,m,0),d=new Date(y,m-1,1);d.setDate(1-d.getDay());
   for(;d<=last;d.setDate(d.getDate()+7)){const e=new Date(d);e.setDate(e.getDate()+6);const a=iso(d),b=iso(e),w=dsum(P.filter(t=>t.date>=a&&t.date<=b));W.push(`<div class="mrow w"><span>${dd(d)} ~ ${dd(e)}</span><span class=inc>${fmt(w.inc)}</span><span class=exp>${fmt(w.exp)}</span></div>`)}
   h+=W.reverse().join('')}}
 return h}
function txBody(){const mo=UI.tm,y=mo.slice(0,4),Y=UI.tv==='month',q=UI.tq.toLowerCase();$('#tl').textContent=Y?y:MN[+mo.slice(5)-1]+' '+y;
 const P=S.tx.filter(t=>t.date.startsWith(Y?y:mo)),s=dsum(P),
 sm=`<div class=sum><div><small>Pendapatan</small><b class=inc>${fmt(s.inc)}</b></div><div><small>Pengeluaran</small><b class=exp>${fmt(s.exp)}</b></div><div><small>Total</small><b>${fmt(s.inc-s.exp)}</b></div></div>`;
 $('#tb').innerHTML=q?`<p class=muted>Hasil pencarian</p>`+group(S.tx.filter(t=>(t.cat+' '+t.note).toLowerCase().includes(q))):UI.tv==='daily'?sm+group(P):UI.tv==='cal'?sm+calHtml(mo,P):sm+monthsHtml(y)}
function setType(t,cat){const f=$('#f');f.type.value=t;f.cat.innerHTML=catOpts(t,cat);document.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x.dataset.id===t));document.querySelectorAll('#f .gn').forEach(x=>x.hidden=t==='transfer');$('#f .gt').hidden=t!=='transfer'}
// ---------- Kekayaan (Tabungan + Investasi + Aset & Utang dalam satu halaman bertab)
const WT={savings:['Tabungan',()=>pgSav()],invest:['Investasi',()=>pgInv()],assets:['Aset & Utang',()=>pgAssets()]};
const wtabs=t=>`<div class=tabs>${Object.entries(WT).map(([k,[n]])=>`<button class="pill ${k===t?'on':''}" data-a=wtab data-id=${k}>${n}</button>`).join('')}</div>`;
function pgWealth(){const t=WT[UI.wt]?UI.wt:'savings';return wtabs(t)+WT[t][1]()}
// ---------- Tabungan
function pgSav(){const ms=allMonths(),tg=+S.set.target||0;let c=0;const rows=ms.map(m=>{const s=stats(m);c+=s.sav;return{m,...s,cum:c}}),tot=stats(''),cur=stats(today().slice(0,7));
 after=()=>chart('s1','bar',ms,[{label:'Tabungan bulanan',data:rows.map(r=>r.sav),backgroundColor:G},{type:'line',label:'Akumulasi',data:rows.map(r=>r.cum),borderColor:'#111',tension:.3}]);
 return `<div class=grid>${card('Akumulasi Tabungan',fmt(tot.sav),cl(tot.sav))}${card('Savings Rate (total)',pc(tot.rate))}${card('Target Bulanan',fmt(tg))}${card('Tabungan Bulan Ini',fmt(cur.sav),cl(cur.sav))}${card('Capaian Target Bulan Ini',tg?pc(cur.sav/tg):'–')}</div>
 <form id=ft class="card bar"><label>Target tabungan per bulan <input type=number name=t min=0 step=any value="${tg}"></label><button class=btn>Simpan target</button><span class=muted>Tabungan = Pemasukan − Pengeluaran.</span></form>${cbox('s1','Perkembangan Tabungan')}
 ${tbl(['Bulan','Pemasukan','Pengeluaran','Tabungan','Savings Rate','Capaian Target','Akumulasi'],rows.reverse().map(r=>[r.m,fmt(r.inc),fmt(r.exp),`<span class=${cl(r.sav)}>${fmt(r.sav)}</span>`,pc(r.rate),tg?pc(r.sav/tg):'–',fmt(r.cum)]))}`}
// ---------- Investasi
const CLS=['Saham','Obligasi','Reksa Dana','ETF','Deposito','Emas','Cash','Lainnya'],ITY=['Buy','Sell','Dividend','Coupon','Fee'];
function pgInv(){const T=totals(),it=IC.items;
 after=()=>{const f=$('#fi');const tg=()=>{const u=['Buy','Sell'].includes(f.type.value);$('#u1').hidden=$('#u2').hidden=!u;$('#u3').hidden=u};f.type.onchange=tg;tg();
  const a=it.filter(i=>i.mv>0);chart('i1','doughnut',a.map(i=>i.cls),[{data:a.map(i=>i.mv),backgroundColor:COL}])};
 return `<div class=grid>${card('Total Modal Bersih',fmt(T.buys-T.proceeds))}${card('Modal Posisi Aktif',fmt(T.cost))}${card('Market Value',fmt(T.invMV))}${card('Unrealized G/L',fmt(T.unreal),cl(T.unreal))}${card('Realized G/L',fmt(T.real),cl(T.real))}${card('Total Dividen & Kupon',fmt(T.div))}${card('Total Return',fmt(T.ret)+' ('+pc(T.buys?T.ret/T.buys:NaN)+')',cl(T.ret))}</div>
 <form id=fi class="card form"><label>Nama instrumen<input name=name list=nl required maxlength=60></label><datalist id=nl>${it.map(i=>`<option value="${esc(i.name)}">`).join('')}</datalist><label>Kelas aset<select name=cls>${opts(CLS.map(c=>[c,c]))}</select></label><label>Tanggal<input type=date name=date required value="${today()}"></label><label>Jenis<select name=type>${opts(ITY.map(c=>[c,c]))}</select></label>
 <label id=u1>Jumlah unit<input type=number name=units min=0 step=any></label><label id=u2>Harga per unit<input type=number name=price min=0 step=any></label><label id=u3>Nominal<input type=number name=amount min=0 step=any></label><div class=wide><button class=btn>Simpan</button> <span class=muted>Cash/deposito: isi unit = nominal, harga = 1. Setoran (Buy) bukan keuntungan.</span></div></form>
 <h3>Posisi & Harga Pasar</h3><p class=muted>Ubah kolom "Harga pasar" secara manual untuk memperbarui nilai.</p>${tbl(['Instrumen','Kelas','Unit','Modal','Harga pasar','Nilai pasar','Unrealized','Realized','Dividen','Return'],it.map(i=>[esc(i.name),i.cls,+N(i.units).toFixed(6),fmt(i.cost),`<input class=pi type=number step=any data-n="${esc(i.name)}" value="${i.price}">`,fmt(i.mv),`<span class=${cl(i.unreal)}>${fmt(i.unreal)}</span>`,`<span class=${cl(i.real)}>${fmt(i.real)}</span>`,fmt(i.div),`<span class=${cl(i.ret)}>${pc(i.retPct)}</span>`]))}
 ${cbox('i1','Alokasi Aset Investasi')}<h3>Riwayat Transaksi</h3>${tbl(['Tanggal','Instrumen','Jenis','Unit','Harga','Total',''],[...S.inv].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id).slice(0,300).map(t=>[t.date,esc(t.name),t.type,t.units||'',t.price?fmt(t.price):'',fmt(t.amount),`<button class="ic dg" data-a=invdel data-id=${t.id}>×</button>`]))}`}
// ---------- Aset & Utang
function pgAssets(){const T=totals(),sn=snapsSorted();
 return `<div class=grid>${card('Aset (manual)',fmt(T.man))}${card('Investasi (otomatis)',fmt(T.invMV))}${card('Total Aset',fmt(T.A))}${card('Total Utang',fmt(T.liab))}${card('Net Worth',fmt(T.nw),cl(T.nw))}</div>
 <form id=fa class="card form"><label>Nama<input name=name required maxlength=60></label><label>Jenis<select name=kind>${opts(Object.entries(KIND))}</select></label><label>Nilai saat ini<input type=number name=value min=0 step=any required></label><div class=wide><button class=btn>Tambah</button> <span class=muted>Nilai investasi diambil otomatis dari menu Investasi; jangan dicatat ulang di sini agar tidak dihitung dua kali.</span></div></form>
 ${tbl(['Nama','Jenis','Nilai',''],S.assets.map(a=>[esc(a.name),KIND[a.kind],`<input class=av type=number min=0 step=any data-id=${a.id} value="${a.value}">`,`<button class="ic dg" data-a=asdel data-id=${a.id}>×</button>`]))}
 <h3>Snapshot Net Worth Bulanan</h3><form id=fs class="card bar"><input type=month name=m value="${today().slice(0,7)}" required><button class=btn>Simpan nilai saat ini ke bulan ini</button><span class=muted>Snapshot bulan berjalan diperbarui otomatis.</span></form>
 ${tbl(['Bulan','Aset','Utang','Net Worth','Perubahan',''],[...sn].reverse().map((s,i,a)=>{const p=a[i+1];return[s.id,fmt(s.A),fmt(s.liab),fmt(s.nw),p?`<span class=${cl(s.nw-p.nw)}>${fmt(s.nw-p.nw)}</span>`:'–',`<button class="ic dg" data-a=sndel data-id="${s.id}">×</button>`]}))}`}
// ---------- Laporan
function mt(m){const s=stats(m),a=S.snaps.find(x=>x.id===m),b=S.snaps.find(x=>x.id===shift(m,-1));return{...s,nwc:a&&b?a.nw-b.nw:NaN,ivc:a&&b?a.inv-b.inv:NaN}}
function pgRep(){const ms=allMonths(),m=UI.rm||ms[ms.length-1]||today().slice(0,7),c=mt(m),p=mt(shift(m,-1)),y=mt(shift(m,-12)),ev=[],tg=+S.set.target||0;
 const R=[['Pemasukan','inc'],['Pengeluaran','exp'],['Tabungan','sav'],['Savings Rate','rate','p'],['Total investasi (pembelian)','buy'],['Perubahan nilai investasi','ivc'],['Capital Gain/Loss (realized)','real'],['Dividen & kupon','div'],['Perubahan Net Worth','nwc']];
 const v=(o,k,t)=>t?pc(o[k]):isFinite(o[k])?fmt(o[k]):'–';
 if(c.inc||c.exp){ev.push(`Bulan ini Anda menabung ${fmt(c.sav)} (savings rate ${pc(c.rate)}).`);
  if(isFinite(c.rate))ev.push(c.rate>=.2?'Savings rate sudah di atas 20%, tergolong sehat.':'Savings rate di bawah 20%; pertimbangkan menekan pengeluaran.');
  if(p.exp>0){const d=(c.exp-p.exp)/p.exp;ev.push(`Pengeluaran ${d>=0?'naik':'turun'} ${pc(Math.abs(d))} dibanding bulan lalu.`)}
  if(c.sav<0)ev.push('Pengeluaran melebihi pemasukan bulan ini.');
  const cats={};S.tx.filter(t=>t.type==='out'&&t.date.startsWith(m)).forEach(t=>cats[t.cat]=(cats[t.cat]||0)+t.amount);const top=Object.entries(cats).sort((a,b)=>b[1]-a[1])[0];if(top)ev.push(`Pengeluaran terbesar: ${top[0]} (${fmt(top[1])}).`);
  if(tg)ev.push(`Pencapaian target tabungan: ${pc(c.sav/tg)}.`);
  if(isFinite(c.nwc))ev.push(`Net worth ${c.nwc>=0?'naik':'turun'} ${fmt(Math.abs(c.nwc))} dari bulan lalu.`);
  if(c.div)ev.push(`Dividen/kupon diterima ${fmt(c.div)}.`)}else ev.push('Belum ada transaksi pada bulan ini.');
 return `<div class=bar><input type=month id=rm value="${m}"></div>${tbl(['Metrik',m,shift(m,-1)+' (bulan lalu)',shift(m,-12)+' (tahun lalu)'],R.map(r=>[r[0],v(c,r[1],r[2]),v(p,r[1],r[2]),v(y,r[1],r[2])]))}<h3>Ringkasan Evaluasi</h3><div class=card>${ev.map(e=>`<p style=margin:4px 0>• ${esc(e)}</p>`).join('')}</div><p class=muted>Perubahan nilai investasi & Net Worth memakai snapshot bulanan; kolom "–" berarti snapshot belum tersedia.</p>`}
// ---------- Pengaturan
function pgSet(){const cur=S.set.cur+'|'+S.set.locale,C=[['IDR|id-ID','IDR – Rupiah'],['USD|en-US','USD – Dollar AS'],['EUR|de-DE','EUR – Euro'],['SGD|en-SG','SGD – Dollar Singapura'],['MYR|ms-MY','MYR – Ringgit']];
 return `<div class=card><b>⚠ Penyimpanan lokal.</b> Data hanya tersimpan di browser & perangkat ini (IndexedDB). Jika data browser dihapus atau berganti perangkat, data hilang. Lakukan <b>backup JSON</b> secara berkala.</div>
 <h3>Mata uang</h3><select id=cur>${opts(C,cur)}</select>
 <h3>Kategori</h3><form id=fc class="card bar"><select name=type><option value=in>Pemasukan</option><option value=out>Pengeluaran</option></select><input name=name required maxlength=40 placeholder="Nama kategori"><button class=btn>Tambah</button></form>
 ${['in','out'].map(t=>`<p><b>${TY[t]}:</b> ${S.cats.filter(c=>c.type===t).map(c=>`<span class=chip>${esc(c.name)} <button class=ic data-a=catedit data-id=${c.id}>✎</button><button class=ic data-a=catdel data-id=${c.id}>×</button></span>`).join('')}</p>`).join('')}
 <h3>Data</h3><div class="card bar"><button class=btn data-a=bk>Backup JSON</button><label class=btn2 style="padding:7px 9px;border:1px solid var(--b);border-radius:8px;cursor:pointer">Restore JSON<input type=file id=rs accept=".json" hidden></label><button class=btn2 data-a=excsv>Export CSV</button><label style="padding:7px 9px;border:1px solid var(--b);border-radius:8px;cursor:pointer">Import CSV<input type=file id=ic accept=".csv" hidden></label></div>
 <p class=muted>Format CSV: <code>tanggal,jenis,kategori,nominal,catatan</code> — tanggal YYYY-MM-DD; jenis: pemasukan / pengeluaran / transfer. Kolom opsional untuk transfer: <code>dari,ke,biaya</code> (nama aset; saldo aset tidak diubah saat impor). Baris duplikat dilewati.</p>
 <div class="card bar"><button class=btn2 data-a=demo>Muat data demo</button><button class="btn2" data-a=undemo>Hapus data demo</button><button class="btn2 dg" data-a=wipe>Hapus semua data</button></div>`}
// ---------- Aksi & event
const dl=(n,t,ty)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:ty}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const FORMS={
 async f(f){const d=Object.fromEntries(new FormData(f)),amt=num(d.amount),id=d.id?+d.id:undefined,tf=d.type==='transfer';
  if(!d.date||!(amt>0)||(!tf&&!d.cat))return toast('Isi tanggal, kategori, dan nominal > 0');
  const o={date:d.date,type:d.type,cat:tf?'Transfer Internal':d.cat,amount:amt,note:d.note.trim()};if(id)o.id=id;
  if(tf){const fe=d.fee===''||d.fee==null?0:num(d.fee),fr=+d.from,to=+d.to;
   if(!fr||!to)return toast('Pilih aset asal dan tujuan (tambahkan aset di Kekayaan)');if(fr===to)return toast('Aset asal dan tujuan harus berbeda');if(!(fe>=0))return toast('Biaya tidak valid');Object.assign(o,{from:fr,to,fee:fe})}
  if(S.tx.some(t=>t.id!==id&&txKey(t)===txKey(o))&&!confirm('Transaksi serupa sudah ada. Tetap simpan?'))return;
  if(id)await applyT(S.tx.find(x=>x.id===id),-1);await DB.put('tx',o);await applyT(o,1);toast('Tersimpan');await reload()},
 async ft(f){const t=num(f.t.value);if(!(t>=0))return toast('Target tidak valid');S.set.target=t;await DB.setKV('set',S.set);render()},
 async fi(f){const d=Object.fromEntries(new FormData(f)),name=d.name.trim(),u=num(d.units),p=num(d.price);let o={name,cls:d.cls,date:d.date,type:d.type,units:0,price:0};
  if(!name)return toast('Nama wajib diisi');
  if(d.type==='Buy'||d.type==='Sell'){if(!(u>0)||!(p>=0))return toast('Isi unit > 0 dan harga ≥ 0');o.units=u;o.price=p;o.amount=u*p;
   if(d.type==='Sell'){const h=IC.items.find(i=>i.name===name);if(!h||u>h.units+1e-9)return toast('Unit jual melebihi unit yang dimiliki')}}
  else{const a=num(d.amount);if(!(a>0))return toast('Nominal harus > 0');o.amount=a}
  if(S.inv.some(t=>['name','date','type','units','price','amount'].every(k=>t[k]===o[k]))&&!confirm('Transaksi serupa sudah ada. Tetap simpan?'))return;
  await DB.put('inv',o);toast('Tersimpan');await reload()},
 async fa(f){const d=Object.fromEntries(new FormData(f)),v=num(d.value);if(!d.name.trim()||!(v>=0))return toast('Nama dan nilai wajib valid');await DB.put('assets',{name:d.name.trim(),kind:d.kind,value:v});await reload()},
 async fs(f){const id=f.m.value;if(!id)return;if(S.snaps.some(s=>s.id===id)&&!confirm('Snapshot bulan itu akan ditimpa dengan nilai saat ini. Lanjutkan?'))return;const t=totals();await DB.put('snaps',{id,A:t.A,liab:t.liab,nw:t.nw,inv:t.invMV});await reload()},
 async fc(f){const n=f.name.value.trim();if(!n)return;if(S.cats.some(c=>c.type===f.type.value&&c.name.toLowerCase()===n.toLowerCase()))return toast('Kategori sudah ada');await DB.put('cats',{type:f.type.value,name:n});await reload()}};
const ACT={
 txedit(b){const t=S.tx.find(x=>x.id==b.dataset.id),f=$('#f');if(!t)return;f.id.value=t.id;f.date.value=t.date;setType(t.type,t.cat);
  if(t.type!=='transfer'&&!S.cats.some(c=>c.type===t.type&&c.name===t.cat))f.cat.insertAdjacentHTML('beforeend',`<option>${esc(t.cat)}</option>`);
  f.cat.value=t.cat;f.amount.value=t.amount;f.note.value=t.note;if(t.type==='transfer'){f.from.value=String(t.from??'');f.to.value=String(t.to??'');f.fee.value=t.fee||''}$('#mt').textContent='Edit Transaksi';$('#mx').hidden=false;$('#md').hidden=false},
 txnew(){const f=$('#f');f.reset();f.id.value='';f.date.value=UI.tv==='cal'&&UI.td?UI.td:today();setType('out');if(f.to.options.length>1)f.to.selectedIndex=1;$('#mt').textContent='Tambah Transaksi';$('#mx').hidden=true;$('#md').hidden=false;f.amount.focus()},
 async txdelm(){const id=+$('#f').id.value;if(id&&confirm('Hapus transaksi ini? Saldo aset pada transfer akan dikembalikan.')){await applyT(S.tx.find(x=>x.id===id),-1);await DB.del('tx',id);await reload()}},
 txcopy(){const f=$('#f');f.id.value='';f.date.value=today();$('#mt').textContent='Tambah Transaksi (salinan)';$('#mx').hidden=true},
 drange(b){UI.dr=+b.dataset.id;render()},settype(b){setType(b.dataset.id)},swap(){const f=$('#f'),a=f.from.value;f.from.value=f.to.value;f.to.value=a},tview(b){UI.tv=b.dataset.id;render()},tday(b){UI.td=b.dataset.id;txBody()},tmonth(b){UI.tm=b.dataset.id;txBody()},
 tprev(){UI.tm=shift(UI.tm,UI.tv==='month'?-12:-1);UI.td='';txBody()},tnext(){UI.tm=shift(UI.tm,UI.tv==='month'?12:1);UI.td='';txBody()},
 tsearch(){const b=$('#sbar');b.hidden=!b.hidden;if(b.hidden){UI.tq='';$('#q').value='';txBody()}else $('#q').focus()},
 txcancel(){$('#md').hidden=true},
 wtab(b){UI.wt=b.dataset.id;render()},
 async txdel(b){if(confirm('Hapus transaksi ini?')){await applyT(S.tx.find(x=>x.id==b.dataset.id),-1);await DB.del('tx',+b.dataset.id);await reload()}},
 async invdel(b){if(confirm('Hapus transaksi investasi ini?')){await DB.del('inv',+b.dataset.id);await reload()}},
 async asdel(b){if(confirm('Hapus item ini?')){await DB.del('assets',+b.dataset.id);await reload()}},
 async sndel(b){if(confirm('Hapus snapshot ini?')){await DB.del('snaps',b.dataset.id);await reload()}},
 async catedit(b){const c=S.cats.find(x=>x.id==b.dataset.id),n=(prompt('Nama kategori baru:',c.name)||'').trim();if(!n||n===c.name)return;
  for(const t of S.tx.filter(t=>t.type===c.type&&t.cat===c.name))await DB.put('tx',{...t,cat:n});await DB.put('cats',{...c,name:n});await reload()},
 async catdel(b){if(confirm('Hapus kategori? Transaksi lama tetap menyimpan nama kategorinya.')){await DB.del('cats',+b.dataset.id);await reload()}},
 bk(){dl(`backup-keuangan-${today()}.json`,JSON.stringify({v:1,exported:new Date().toISOString(),tx:S.tx,inv:S.inv,assets:S.assets,cats:S.cats,snaps:S.snaps,prices:S.prices,set:S.set}),'application/json')},
 excsv(){const q=s=>'"'+String(s).replace(/"/g,'""')+'"';dl(`transaksi-${today()}.csv`,'tanggal,jenis,kategori,nominal,catatan,dari,ke,biaya\n'+[...S.tx].sort((a,b)=>a.date.localeCompare(b.date)).map(t=>[t.date,{in:'pemasukan',out:'pengeluaran',transfer:'transfer'}[t.type],q(t.cat),t.amount,q(t.note),q(t.from?an(t.from):''),q(t.to?an(t.to):''),t.fee||0].join(',')).join('\n'),'text/csv')},
 async demo(){if(!confirm('Tambahkan data demonstrasi? (dapat dihapus lewat "Hapus data demo")'))return;const cm=today().slice(0,7),P=(s,o)=>DB.put(s,{...o,demo:true});
  for(let i=5;i>=0;i--){const m=shift(cm,-i);await P('tx',{date:m+'-25',type:'in',cat:'Gaji',amount:8000000,note:'Gaji (demo)'});
   for(const[c,a]of[['Makanan',1800000+i*40000],['Transportasi',600000],['Tagihan',900000],['Hiburan',350000+i*30000]])await P('tx',{date:m+'-10',type:'out',cat:c,amount:a,note:'Demo'});
   await P('tx',{date:m+'-26',type:'transfer',cat:'Transfer Internal',amount:1000000,note:'Ke rekening investasi (demo)'});
   await P('inv',{name:'Reksa Dana Contoh',cls:'Reksa Dana',date:m+'-26',type:'Buy',units:500,price:1000+(5-i)*20,amount:500*(1000+(5-i)*20)});
   if(i>0)await P('snaps',{id:m,A:30e6+(5-i)*2.2e6,liab:5e6,nw:25e6+(5-i)*2.2e6,inv:(6-i)*520000})}
  await P('inv',{name:'Reksa Dana Contoh',cls:'Reksa Dana',date:shift(cm,-2)+'-28',type:'Dividend',units:0,price:0,amount:45000});
  await P('inv',{name:'Emas Contoh (gram)',cls:'Emas',date:shift(cm,-4)+'-05',type:'Buy',units:2,price:1000000,amount:2000000});
  S.prices['Reksa Dana Contoh']=1130;S.prices['Emas Contoh (gram)']=1050000;await DB.setKV('prices',S.prices);
  for(const[n,k,v]of[['Rekening Bank (demo)','bank',12e6],['Dana Darurat (demo)','darurat',15e6],['Cicilan (demo)','utang',5e6]])await P('assets',{name:n,kind:k,value:v});
  toast('Data demo ditambahkan');await reload()},
 async undemo(){if(!confirm('Hapus semua data demo?'))return;for(const s of ['tx','inv','assets','snaps'])for(const o of S[s].filter(x=>x.demo))await DB.del(s,o.id);
  await loadAll();const names=new Set(S.inv.map(i=>i.name));for(const k of Object.keys(S.prices))if(!names.has(k))delete S.prices[k];await DB.setKV('prices',S.prices);toast('Data demo dihapus');await reload()},
 async wipe(){if(prompt('Semua data akan dihapus permanen. Ketik HAPUS untuk lanjut:')!=='HAPUS')return;for(const s of STORES)await DB.clear(s);await DB.setKV('prices',{});await seed();toast('Semua data dihapus');await reload()}};
async function importCSV(file){const t=await file.text(),rows=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const h=t[i];if(q){if(h=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=h}else if(h=='"')q=true;else if(h==','||h==';'){r.push(c);c=''}else if(h=='\n'){r.push(c);rows.push(r);r=[];c=''}else if(h!='\r')c+=h}
 if(c||r.length){r.push(c);rows.push(r)}
 const map={pemasukan:'in',income:'in',in:'in',pengeluaran:'out',expense:'out',out:'out',transfer:'transfer'},keys=new Set(S.tx.map(txKey));let ok=0,dup=0,bad=0;
 for(const[i,x]of rows.entries()){if(x.join('')==='')continue;if(i===0&&/tanggal|date/i.test(x[0]))continue;const[d,j,k,a,n='',fr='',to='',fe='']=x.map(v=>v.trim()),ty=map[(j||'').toLowerCase()],amt=num(a);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!ty||!(amt>0)){bad++;continue}const o={date:d,type:ty,cat:k||'Lainnya',amount:amt,note:n};if(ty==='transfer'){o.fee=num(fe)>0?num(fe):0;const A=S.assets.find(z=>z.name===fr),B=S.assets.find(z=>z.name===to);if(A&&B){o.from=A.id;o.to=B.id}}if(keys.has(txKey(o))){dup++;continue}keys.add(txKey(o));await DB.put('tx',o);ok++}
 toast(`Import selesai: ${ok} baru, ${dup} duplikat dilewati, ${bad} tidak valid`);await reload()}
async function restore(file){try{const d=JSON.parse(await file.text());if(!d||!Array.isArray(d.tx)||!Array.isArray(d.inv))throw 0;if(!confirm('Data saat ini akan ditimpa. Lanjutkan?'))return;
 for(const s of STORES){await DB.clear(s);for(const o of d[s]||[])await DB.put(s,o)}await DB.setKV('prices',d.prices||{});await DB.setKV('set',d.set||{});await DB.setKV('seeded',1);toast('Data dipulihkan');await reload()}catch{toast('File backup tidak valid')}}
document.addEventListener('submit',e=>{e.preventDefault();FORMS[e.target.getAttribute('id')]?.(e.target)});
document.addEventListener('click',e=>{if(e.target.id==='md')return ACT.txcancel();const b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a]?.(b)});
document.addEventListener('input',e=>{if(e.target.id==='q'){UI.tq=e.target.value;txBody()}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='rm'){UI.rm=t.value;render()}
 else if(t.id==='cur'){const[c,l]=t.value.split('|');S.set.cur=c;S.set.locale=l;await DB.setKV('set',S.set);toast('Mata uang diubah')}
 else if(t.classList.contains('pi')){const v=num(t.value);if(!(v>=0))return toast('Harga tidak valid');S.prices[t.dataset.n]=v;await DB.setKV('prices',S.prices);await reload()}
 else if(t.classList.contains('av')){const v=num(t.value),a=S.assets.find(x=>x.id==t.dataset.id);if(!(v>=0))return toast('Nilai tidak valid');await DB.put('assets',{...a,value:v});await reload()}
 else if(t.id==='ic'&&t.files[0])importCSV(t.files[0]);else if(t.id==='rs'&&t.files[0])restore(t.files[0])});
async function seed(){if(await DB.getKV('seeded'))return;for(const[ty,l]of[['in',['Gaji','Bonus','Usaha','Lainnya']],['out',['Makanan','Transportasi','Tagihan','Belanja','Hiburan','Kesehatan','Pendidikan','Lainnya']]])for(const n of l)await DB.put('cats',{type:ty,name:n});await DB.setKV('seeded',1)}
window.addEventListener('hashchange',render);
(async()=>{try{await DB.open();await seed();await reload()}catch(e){$('#main').innerHTML='<div class=card>Gagal membuka penyimpanan browser (IndexedDB). Pastikan bukan mode privat.</div>'}
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{})})();
