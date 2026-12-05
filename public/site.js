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


const museumHero = document.querySelector('.museum-hero-canvas');
if (museumHero && !navigator.connection?.saveData) {
  let started=false;
  const loadMuseum = () => {
    if(started)return;
    started=true;
    import('/museum/walk.js').catch(() => {
    museumHero.hidden = true;
    });
  };
  // Give the entrance image and navigation the network first. An interested visitor
  // can still start the 3D scene as soon as they focus or touch the canvas.
  museumHero.addEventListener('pointerdown',loadMuseum,{once:true});
  museumHero.addEventListener('focus',loadMuseum,{once:true});
  const afterPaint = () => {
    const schedule=()=> 'requestIdleCallback' in window
      ? window.requestIdleCallback(loadMuseum,{timeout:1200})
      : setTimeout(loadMuseum,0);
    if(document.readyState==='complete')schedule();
    else window.addEventListener('load',schedule,{once:true});
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        afterPaint();
      }
    });
    observer.observe(museumHero);
  } else {
    afterPaint();
  }
}

// Animate once on entry. Deep links, keyboard focus and pages without JS stay readable.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion:no-preference)').matches) {
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const section = entry.target;
      arrivals.unobserve(section);
      if (section.matches(':target,:focus-within')) continue;
      section.classList.add('era-arriving');
      section.addEventListener('animationend', () => section.classList.remove('era-arriving'), {once:true});
    }
  }, {threshold:.08});
  document.querySelectorAll('[data-money-era]').forEach(section => arrivals.observe(section));
}
