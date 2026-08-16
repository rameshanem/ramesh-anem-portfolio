const menu=document.querySelector('.menu-btn'); const header=document.querySelector('.site-header');
menu.addEventListener('click',()=>header.classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>header.classList.remove('open')));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const data=[
{tag:'ING BANKING · AUSTRALIA · CURRENT',title:'Risk Shield',text:'Enterprise payment-platform risk and fraud-focused microservice ecosystem designed around secure, flexible and multichannel transaction processing. Current assignment under Birlasoft.',chips:['Java','Spring Boot','Microservices','Kafka','REST APIs','Azure','Jenkins','OpenShift']},
{tag:'TIAA · USA',title:'Financial Services Platform',text:'Enterprise financial-services application serving academic, research, medical and cultural communities, with Angular UI and Java services.',chips:['Java 8','TypeScript','Angular 8','Spring MVC','Spring Boot','Microservices']},
{tag:'CUMMINS · USA',title:'DARTS User Access System',text:'Access-request and approval platform covering new requests, requestor and approver dashboards, yearly renewals, reviews and audit/change logs.',chips:['Spring MVC','Spring Batch','Spring REST','Hibernate','AngularJS','Oracle','WebLogic']},
{tag:'GANGAVARAM PORT · INDIA',title:'Integrated Port Management System',text:'Web-based port operations solution covering marine, vessel, containers, cargo, stockyard, logistics, billing, security and facilities.',chips:['JSP','Struts 2','JPA 2.0','SQL Server','JBoss']}
];
const modal=document.getElementById('modal'), close=document.getElementById('close');
document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>{
 const d=data[Number(card.dataset.project)];
 document.getElementById('mTag').textContent=d.tag; document.getElementById('mTitle').textContent=d.title; document.getElementById('mText').textContent=d.text;
 document.getElementById('mChips').innerHTML=d.chips.map(x=>`<b>${x}</b>`).join('');
 modal.classList.add('show'); modal.setAttribute('aria-hidden','false');
}));
function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}
close.addEventListener('click',closeModal); modal.addEventListener('click',e=>{if(e.target===modal)closeModal()}); document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
