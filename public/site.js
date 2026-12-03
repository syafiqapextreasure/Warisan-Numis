const menu=document.querySelector('#site-menu'), search=document.querySelector('#site-search');
function toggle(button,panel,open){panel.hidden=!open;button.setAttribute('aria-expanded',String(open))}
const menuButton=document.querySelector('.menu-toggle'), searchButton=document.querySelector('.search-toggle');
menuButton.onclick=()=>{toggle(searchButton,search,false);toggle(menuButton,menu,menu.hidden)};
searchButton.onclick=()=>{toggle(menuButton,menu,false);toggle(searchButton,search,search.hidden);if(!search.hidden)search.querySelector('input').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!menu.hidden)menuButton.focus();if(!search.hidden)searchButton.focus();toggle(menuButton,menu,false);toggle(searchButton,search,false)}});
if(document.body.dataset.inventory==='yes'){
  let busy=false;
  async function refresh(){if(busy||document.hidden)return;busy=true;try{
    const response=await fetch('/api/inventory/version',{cache:'no-store'});
    if(response.ok && String((await response.json()).version)!==document.body.dataset.revision)location.reload();
  }catch{}finally{busy=false}}
  setInterval(refresh,12000);document.addEventListener('visibilitychange',refresh);
}


const museumHero=document.querySelector('.shop-home-hero');
if(museumHero && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  let waiting=false;
  function moveBackdrop(){museumHero.style.setProperty('--museum-drift', Math.min(scrollY*.12,48)+'px');waiting=false}
  window.addEventListener('scroll',()=>{if(!waiting && scrollY<museumHero.offsetHeight+100){waiting=true;requestAnimationFrame(moveBackdrop)}},{passive:true});
}
