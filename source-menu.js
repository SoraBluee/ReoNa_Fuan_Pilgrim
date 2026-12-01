(() => {
'use strict';
const nav=document.querySelector('.source-nav-inner');
const mobile=matchMedia('(max-width: 600px)');
const hover=matchMedia('(min-width: 601px) and (hover: hover)');
const nativePopover=typeof HTMLElement.prototype.showPopover==='function';
const anchored=nativePopover && CSS.supports('position-area: block-end span-all') && CSS.supports('width: anchor-size(width)');
const menus=Array.from(nav?.querySelectorAll('.source-menu') || [],bind);

function bind(menu){
 const toggle=menu.querySelector('button[popovertarget]');
 const panel=document.getElementById(toggle.getAttribute('popovertarget'));
 let hoverOpened=false,closeTimer;
 const isOpen=()=>nativePopover ? panel.matches(':popover-open') : !panel.hidden;

 function fit(){
  const viewport=window.visualViewport;
  const navBox=nav.getBoundingClientRect();
  const viewportTop=viewport?.offsetTop || 0;
  const above=navBox.top-viewportTop-12;
  const below=viewportTop+(viewport?.height || innerHeight)-navBox.bottom-12;
  const opensUp=below<115 && above>below;
  panel.classList.toggle('opens-up',opensUp);
  panel.style.setProperty('--source-menu-top',navBox.bottom+'px');
  panel.style.setProperty('--source-menu-bottom',innerHeight-navBox.top+'px');
  panel.style.setProperty('--source-menu-space',Math.max(0,opensUp?above:below)+'px');
  if(anchored)return;
  if(mobile.matches){
   panel.style.setProperty('--source-menu-left',navBox.left+'px');
   panel.style.setProperty('--source-menu-width',navBox.width+'px');
   return;
  }
  const triggerBox=toggle.getBoundingClientRect();
  const center=triggerBox.left+triggerBox.width/2;
  const halfWidth=Math.min(215,(innerWidth-32)/2);
  const fittedCenter=Math.max(halfWidth+12,Math.min(center,innerWidth-halfWidth-12));
  panel.style.setProperty('--source-menu-left',fittedCenter+'px');
  panel.style.setProperty('--source-menu-shift',fittedCenter-center+'px');
 }

 function sync(open){
  toggle.setAttribute('aria-expanded',String(open));
  if(open)fit();
  else{
   clearTimeout(closeTimer);
   hoverOpened=false;
  }
 }
 function setOpen(open){
  if(isOpen()===open)return;
  if(nativePopover){
   if(open)panel.showPopover();
   else panel.hidePopover();
   return;
  }
  if(open)for(const other of menus)if(other.panel!==panel)other.setOpen(false);
  panel.hidden=!open;
  sync(open);
 }

 if(nativePopover){
  panel.classList.add('native-popover');
  if(anchored)panel.classList.add('anchored-popover');
  panel.hidden=false;
  panel.addEventListener('beforetoggle',event=>sync(event.newState==='open'));
 }else{
  panel.removeAttribute('popover');
  toggle.removeAttribute('popovertarget');
  document.addEventListener('click',event=>{
   if(!menu.contains(event.target))setOpen(false);
  });
  document.addEventListener('keydown',event=>{
   if(event.key!=='Escape' || !isOpen())return;
   event.preventDefault();
   if(panel.contains(document.activeElement))toggle.focus();
   setOpen(false);
  });
 }
 toggle.addEventListener('click',event=>{
  if(hoverOpened){
   event.preventDefault();
   hoverOpened=false;
  }else if(!nativePopover)setOpen(!isOpen());
 });
 toggle.addEventListener('keydown',event=>{
  if(event.key!=='ArrowDown')return;
  event.preventDefault();
  setOpen(true);
  panel.querySelector('a')?.focus();
 });
 menu.addEventListener('mouseenter',()=>{
  clearTimeout(closeTimer);
  if(hover.matches && !isOpen()){
   setOpen(true);
   hoverOpened=true;
  }
 });
 menu.addEventListener('mouseleave',()=>{
  if(!hover.matches)return;
  closeTimer=setTimeout(()=>{
   if(!menu.matches(':hover') && !menu.contains(document.activeElement))setOpen(false);
  },160);
 });
 menu.addEventListener('focusout',event=>{
  if(!menu.contains(event.relatedTarget))setOpen(false);
 });
 panel.addEventListener('click',event=>{
  if(!event.target.closest('a'))return;
  if(panel.contains(document.activeElement))toggle.focus({preventScroll:true});
  setOpen(false);
 });
 return {panel,isOpen,fit,setOpen};
}
if(menus.length){
 const update=()=>{for(const menu of menus)if(menu.isOpen())menu.fit();};
 window.addEventListener('resize',update);
 window.addEventListener('scroll',update,{passive:true});
 window.visualViewport?.addEventListener('resize',update);
 window.visualViewport?.addEventListener('scroll',update);
}
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kinds={autobiography:'自传',photobook:'写真集',mv:'MV',video:'视频',magazine:'杂志',postcard:'特典',other:'其他'};
function links(works,activeId=null,prefix='#source/'){
 return works.map(w=>'<a class="source-option" href="'+prefix+encodeURIComponent(w.id)+'"'+(w.id===activeId?' aria-current="page"':'')+'><span>'+escape(w.title)+'</span><small>'+(window.ReoNaI18n?.t(kinds[w.kind])||kinds[w.kind])+'</small></a>').join('');
}
document.querySelector('#back-top')?.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
window.ReoNaSourceMenu={links};
})();
