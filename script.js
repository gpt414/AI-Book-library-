const streams = [
  {id:"arts", title:"Arts & Humanities", chip:"Arts & Humanities", note:"History, literature, languages, politics and social sciences."},
  {id:"science", title:"Science", chip:"Science", note:"Physics, chemistry, biology, maths and lab work."},
  {id:"commerce", title:"Commerce & Management", chip:"Commerce & Management", note:"Accounts, finance, business studies and management."},
  {id:"eng", title:"Engineering", chip:"Engineering", note:"Engineering, computing and technology courses."},
  {id:"law", title:"Law & Medicine", chip:"Law & Medicine", note:"Law, medicine, nursing and other professional courses. Study help only, not legal or medical advice."}
];
const agents = [
  {s:"arts", n:"Essay Coach", d:"Plans your essay, checks the argument and tightens the writing.", col:"#5a3a2a"},
  {s:"arts", n:"Literature Guide", d:"Explains themes, characters and context for the books on your syllabus.", col:"#40303a"},
  {s:"arts", n:"History Timeline Builder", d:"Turns your notes into a clear timeline of events and causes.", col:"#7a5a36"},
  {s:"science", n:"Lab Report Helper", d:"Organises your results and drafts the method, data and conclusion.", col:"#2f4a46"},
  {s:"science", n:"Problem Solver", d:"Works through physics, chemistry and maths problems step by step.", col:"#27393d"},
  {s:"science", n:"Research Reader", d:"Reads journal papers and gives you a short, sourced summary.", col:"#34503f"},
  {s:"commerce", n:"Ledger Helper", d:"Explains accounting entries and checks your balance sheets.", col:"#3b2a1e"},
  {s:"commerce", n:"Case Study Analyst", d:"Breaks a business case into problems, options and recommendations.", col:"#2f4a46"},
  {s:"commerce", n:"Business Plan Drafter", d:"Builds a first draft of a plan with market, costs and goals.", col:"#5a3a2a"},
  {s:"eng", n:"Code Mentor", d:"Teaches programming concepts and reviews your practice code.", col:"#40303a"},
  {s:"eng", n:"Debug Buddy", d:"Finds the likely cause of an error and suggests a fix.", col:"#27393d"},
  {s:"eng", n:"Project Report Writer", d:"Structures your final-year or case project report.", col:"#7a5a36"},
  {s:"eng", n:"Exam Prep Planner", d:"Builds a study timetable for your engineering exams and labs.", col:"#34503f"},
  {s:"law", n:"Case Law Reader", d:"Summarises court judgments and picks out the key legal points.", col:"#34503f"},
  {s:"law", n:"Medical Notes Coach", d:"Turns lecture notes into revision cards for anatomy, physiology and pharmacology.", col:"#3b2a1e"},
  {s:"law", n:"Clinical Quiz Master", d:"Quizzes you on cases and terms so you remember them for the exam.", col:"#27393d"}
];
const shelves = document.getElementById('shelves-list'), empty = document.getElementById('empty');
const search = document.getElementById('search');
let cat = 'all';
const borrowed = new Set();

function render(){
  const q = search.value.trim().toLowerCase();
  shelves.innerHTML = '';
  let total = 0;
  streams.filter(s => cat==='all'||s.id===cat).forEach(s => {
    const list = agents.filter(a => a.s===s.id && (a.n+a.d+s.title).toLowerCase().includes(q));
    if(!list.length) return;
    total += list.length;
    const sec = document.createElement('section');
    sec.className = 'shelf';
    sec.innerHTML = `<h3 class="shelf-title">${s.title}</h3><p class="shelf-note">${s.note}</p><div class="grid"></div>`;
    const grid = sec.querySelector('.grid');
    list.forEach(a => {
      const el = document.createElement('article');
      const isOn = borrowed.has(a.n);
      el.className = 'card' + (isOn ? ' is-borrowed' : ''); el.style.setProperty('--c', a.col);
      el.innerHTML = `<span class="ribbon" aria-hidden="true"></span><span class="frame" aria-hidden="true"></span><h4>${a.n}</h4><p>${a.d}</p><button type="button" aria-pressed="${isOn}" class="${isOn ? 'borrowed' : ''}">${isOn ? '✓ Borrowed' : 'Borrow'}</button>`;
      const b = el.querySelector('button');
      b.addEventListener('click', e => {
        const on = !borrowed.has(a.n);
        on ? borrowed.add(a.n) : borrowed.delete(a.n);
        b.classList.toggle('borrowed', on);
        el.classList.toggle('is-borrowed', on);
        b.setAttribute('aria-pressed', on);
        b.textContent = on ? '✓ Borrowed' : 'Borrow';
        // press pop
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
        // ripple from the press point (centre for keyboard presses)
        const rect = b.getBoundingClientRect(), size = Math.max(rect.width, rect.height);
        const cx = e.detail === 0 ? rect.width/2 : e.clientX - rect.left;
        const cy = e.detail === 0 ? rect.height/2 : e.clientY - rect.top;
        const r = document.createElement('span');
        r.className = 'ripple';
        r.style.cssText = `width:${size}px;height:${size}px;left:${cx - size/2}px;top:${cy - size/2}px`;
        b.appendChild(r);
        r.addEventListener('animationend', () => r.remove());
      });
      grid.appendChild(el);
    });
    shelves.appendChild(sec);
  });
  empty.hidden = total > 0;
}
document.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  ch.classList.add('active'); cat = ch.dataset.cat; render();
}));
search.addEventListener('input', render);
render();

const toggle = document.querySelector('.nav-toggle'), menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if(e.target.tagName==='A'){ menu.classList.remove('open'); toggle.setAttribute('aria-expanded', false);} });

document.getElementById('joinForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = document.getElementById('email').value.trim(), msg = document.getElementById('formMsg');
  if(!/^\S+@\S+\.\S+$/.test(v)){ msg.style.color='#e6a38f'; msg.textContent='Enter a valid email address.'; return; }
  msg.style.color=''; msg.textContent='You are on the list. We will write soon.';
  e.target.reset();
});

/* ---- Visitors: merged chart + smart table (sample data) ---- */
(function(){
  const S=[
    {k:'arts',n:'Arts & Humanities',t:'Arts & Humanities',c:'#b8845a'},
    {k:'sci',n:'Science',t:'Science',c:'#4f9a8b'},
    {k:'com',n:'Commerce & Management',t:'Commerce & Management',c:'#c9a45c'},
    {k:'eng',n:'Engineering',t:'Engineering',c:'#8a7aa8'},
    {k:'law',n:'Law & Medicine',t:'Law & Medicine',c:'#c77d8a'}
  ];
  const MS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const MF=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const T=[1400,1500,1900,1700,1200,1100,2100,2300,2200,2400,2000,1800];
  const D=T.map((t,i)=>{
    const arts=Math.round(t*.17/10)*10, sci=Math.round(t*.22/10)*10, com=Math.round(t*.20/10)*10, eng=Math.round(t*.28/10)*10;
    return {i,m:MS[i],f:MF[i],arts,sci,com,eng,law:t-arts-sci-com-eng};
  });
  const fmt=n=>n.toLocaleString('en-IN');
  const active=new Set(S.map(s=>s.k));
  const sum=r=>S.reduce((a,s)=>a+(active.has(s.k)?r[s.k]:0),0);
  let sortK='i', dir=1, q='';

  /* stream switches */
  const chipBox=document.getElementById('streamChips');
  S.forEach(s=>{
    const b=document.createElement('button');
    b.type='button'; b.className='vchip'; b.style.setProperty('--c',s.c);
    b.setAttribute('aria-pressed','true'); b.title=s.t;
    b.innerHTML='<i></i>'+s.n;
    b.addEventListener('click',()=>{
      if(active.has(s.k)){ if(active.size===1) return; active.delete(s.k); } else active.add(s.k);
      b.setAttribute('aria-pressed',active.has(s.k)); render();
    });
    chipBox.appendChild(b);
  });

  function renderStats(){
    const total=D.reduce((a,r)=>a+sum(r),0);
    const peak=D.reduce((a,r)=>sum(r)>sum(a)?r:a);
    const best=S.reduce((a,s)=>D.reduce((x,r)=>x+r[s.k],0)>D.reduce((x,r)=>x+r[a.k],0)?s:a);
    document.getElementById('stats').innerHTML=
      `<div class="stat"><b>${fmt(total)}</b><span>visitors this year</span></div>
       <div class="stat"><b>${peak.f}</b><span>busiest month (${fmt(sum(peak))})</span></div>
       <div class="stat"><b>${best.n}</b><span>busiest stream</span></div>
       <div class="stat"><b>120</b><span>seats in the reading room</span></div>`;
  }

  function renderChart(){
    const W=640,H=250,L=40,R=10,Tp=24,B=26,ymax=3000;
    const slot=(W-L-R)/12, bw=slot*.6;
    const y=v=>Tp+(1-v/ymax)*(H-Tp-B);
    const peak=D.reduce((a,r)=>sum(r)>sum(a)?r:a);
    let s=`<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="shade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient></defs>`;
    for(let g=0;g<=3;g++){
      s+=`<line x1="${L}" x2="${W-R}" y1="${y(g*1000)}" y2="${y(g*1000)}" stroke="rgba(232,226,210,.18)" stroke-dasharray="4 4"/>
          <text x="${L-6}" y="${y(g*1000)+3}" text-anchor="end">${g?g+'k':'0'}</text>`;
    }
    const pts=[];
    D.forEach((r,i)=>{
      const x0=L+i*slot+(slot-bw)/2, cx=x0+bw/2;
      let acc=0, tip=`${r.f}: ${fmt(sum(r))} visitors`;
      S.forEach(st=>{
        if(!active.has(st.k)) return;
        const v=r[st.k], top=y(acc+v), hgt=y(acc)-top;
        s+=`<rect x="${x0}" y="${top}" width="${bw}" height="${hgt}" fill="${st.c}" stroke="#101a19" stroke-width=".8"><title>${tip}\n${st.t}: ${fmt(v)}</title></rect>`;
        acc+=v;
      });
      s+=`<rect x="${x0}" y="${y(acc)}" width="${bw}" height="${y(0)-y(acc)}" fill="url(#shade)" pointer-events="none"/>`;
      s+=`<text x="${cx}" y="${H-10}" text-anchor="middle">${r.m}</text>`;
      pts.push([cx,y(acc),acc,r.i===peak.i]);
    });
    s+=`<rect x="${L-4}" y="${y(0)}" width="${W-L-R+8}" height="7" fill="#23170f"/>`;
    s+=`<polyline points="${pts.map(p=>p[0]+','+p[1]).join(' ')}" fill="none" stroke="#e8e2d2" stroke-width="2" stroke-linejoin="round"/>`;
    pts.forEach(p=>{
      s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${p[3]?5:3.5}" fill="${p[3]?'#c9a45c':'#101a19'}" stroke="#e8e2d2" stroke-width="1.6"/>
          <text x="${p[0]}" y="${p[1]-8}" text-anchor="middle" ${p[3]?'style="fill:#c9a45c;font-weight:600"':''}>${p[2]>=1000?(p[2]/1000).toFixed(1)+'k':p[2]}</text>`;
    });
    document.getElementById('combo').innerHTML=s+'</svg>';
  }

  function renderTable(){
    const cols=[{k:'i',l:'Month'},...S.map(s=>({k:s.k,l:s.n})),{k:'tot',l:'Total'},{k:'chg',l:'Change'}];
    const peak=D.reduce((a,r)=>sum(r)>sum(a)?r:a);
    const rows=D.map((r,i)=>{
      const tot=sum(r), pv=i>0?sum(D[i-1]):0;
      return {r,tot,chg:(i>0&&pv>0)?(tot-pv)/pv*100:null};
    }).filter(o=>o.r.f.toLowerCase().includes(q)||o.r.m.toLowerCase().includes(q));
    const val=o=>sortK==='i'?o.r.i:sortK==='tot'?o.tot:sortK==='chg'?(o.chg===null?-1e9:o.chg):o.r[sortK];
    rows.sort((a,b)=>(val(a)-val(b))*dir);
    const max=Math.max(1,...rows.map(o=>o.tot));
    const off=k=>S.some(s=>s.k===k)&&!active.has(k)?' class="off"':'';
    document.querySelector('#vtable thead').innerHTML='<tr>'+cols.map(c=>
      `<th scope="col"${off(c.k)} aria-sort="${sortK===c.k?(dir>0?'ascending':'descending'):'none'}"><button type="button" data-k="${c.k}">${c.l}</button></th>`).join('')+'</tr>';
    document.querySelector('#vtable tbody').innerHTML=rows.length?rows.map(o=>{
      const r=o.r, ch=o.chg===null?'–':`<span class="${o.chg>=0?'up':'down'}">${o.chg>=0?'+':''}${o.chg.toFixed(1)}%</span>`;
      return `<tr${r.i===peak.i?' class="peak"':''}><td>${r.f}</td>`+
        S.map(s=>`<td${off(s.k)}>${fmt(r[s.k])}</td>`).join('')+
        `<td class="tot" style="--w:${(o.tot/max*100).toFixed(0)}%"><b>${fmt(o.tot)}</b></td><td>${ch}</td></tr>`;
    }).join(''):'<tr><td colspan="8">No month matches that search.</td></tr>';
    document.querySelector('#vtable tfoot').innerHTML=rows.length?'<tr><td>Total (rows shown)</td>'+
      S.map(s=>`<td${off(s.k)}>${fmt(rows.reduce((a,o)=>a+o.r[s.k],0))}</td>`).join('')+
      `<td>${fmt(rows.reduce((a,o)=>a+o.tot,0))}</td><td></td></tr>`:'';
  }

  document.querySelector('#vtable thead').addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    const k=b.dataset.k;
    if(sortK===k) dir=-dir; else { sortK=k; dir=(k==='i')?1:-1; }
    renderTable();
  });
  document.getElementById('tableSearch').addEventListener('input',e=>{ q=e.target.value.trim().toLowerCase(); renderTable(); });

  function render(){ renderStats(); renderChart(); renderTable(); }
  render();
})();
