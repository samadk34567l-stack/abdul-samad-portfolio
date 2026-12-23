const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
const anchors=[...document.querySelectorAll('nav a,.talk')],sections=anchors.map(a=>document.querySelector(a.hash));
function currentSection(){
  let pos=sections.findLastIndex(x=>x.getBoundingClientRect().top<=Math.max(110,innerHeight*.3));
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)pos=sections.length-1;
  anchors.forEach((a,i)=>{if(i===pos)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',currentSection,{passive:true});currentSection();
const clock=document.querySelector('#clock');
const karachi=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',hour12:true});
function localTime(){clock.textContent=karachi.format(new Date())+' PKT'}
localTime();setInterval(localTime,15000)
