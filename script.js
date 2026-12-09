'use strict';
const get=id=>document.getElementById(id);
const element=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
const metric=(label,n)=>{const li=element('li','');li.append(element('strong',label),element('span',n+'%'));li.lastChild.className='number';return li;};
const average=values=>Math.round(values.reduce((a,b)=>a+b,0)/values.length);
function draw(){
 const rows=examples[get('cohort').value].slice(-Number(get('period').value));
 const attendance=average(rows.map(r=>r[1])), assessments=average(rows.map(r=>r[2]));
 get('metrics').replaceChildren(metric('Average attendance',attendance),metric('Average assessment completion',assessments));
 get('weeks').replaceChildren(...rows.map(([week,a,c])=>{const tr=element('tr','');const th=element('th',week);th.scope='row';tr.append(th,element('td',a+'%'),element('td',c+'%'));return tr;}));
 const change=rows.at(-1)[1]-rows[0][1];get('support').textContent=change<0?'Attendance declined '+(-change)+' percentage points in this window. Ask about barriers and available support; the data does not explain why.':change>0?'Attendance improved '+change+' percentage points in this window. Ask what helped the class.':'Attendance was unchanged in this window.';
}
for(const id of ['cohort','period'])get(id).addEventListener('change',draw);draw();
