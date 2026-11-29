(function resourceMenu(){
 function init(){
  if(document.querySelector("[data-wcm-menu]"))return;
  const base="https://ronandownes.github.io/";
  const links=[["Book","book/"],["Apps","apps/"],["Past Papers","pastpapers/"],["Worksheets","apps/apps/expansion-worksheets/"],["Desmos","https://www.desmos.com/calculator"],["Calculator","calculator/"],["Formulae and Tables","ft/"],["Formulas","formulas/"]];
  const here=location.pathname.startsWith("/apps/apps/expansion-worksheets/")?"Worksheets":(links.find(x=>location.pathname.startsWith("/"+x[1]))||["this page"])[0];
  const css=document.createElement("style");
  css.textContent=".book-abcd-quick-links,.wc-quick-links{display:none!important}.wcm-trigger{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;flex:0 0 auto!important;width:auto!important;height:auto!important;min-height:28px!important;padding:2px 4px!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;cursor:pointer!important;color:inherit!important;line-height:1!important;vertical-align:middle!important}.wcm-trigger img,.wcm-trigger svg{display:block!important;object-fit:contain!important;margin:0!important;flex:none!important}.wcm-trigger.wcm-book svg{width:40px!important;height:40px!important}.wcm-trigger:focus-visible,.wcm-menu a:focus-visible,.wcm-menu button:focus-visible{outline:2px solid #2879c9!important;outline-offset:2px!important}.wcm-menu{position:fixed!important;z-index:2147483646!important;width:230px!important;max-width:calc(100vw - 16px)!important;max-height:calc(100dvh - 16px)!important;overflow:auto!important;background:#fff!important;color:#233044!important;border:1px solid #ccd5df!important;border-radius:8px!important;padding:5px!important;box-shadow:0 8px 28px #0003!important;font:14px/1.3 system-ui,sans-serif!important;text-align:left!important}.wcm-menu[hidden]{display:none!important}.wcm-menu a,.wcm-menu button{display:block!important;box-sizing:border-box!important;width:100%!important;text-align:left!important;padding:9px 12px!important;border:0!important;border-radius:4px!important;background:transparent!important;color:#233044!important;text-decoration:none!important;font:inherit!important;cursor:pointer!important;margin:0!important}.wcm-menu a:hover,.wcm-menu button:hover{background:#edf3fa!important}.wcm-menu .wcm-stay{font-weight:650!important;border-bottom:1px solid #e0e5eb!important}.wcm-fallback{position:fixed!important;top:6px!important;left:6px!important;z-index:9999!important;background:white!important;color:#233044!important}@media print{.wcm-trigger,.wcm-menu{display:none!important}}";
  document.head.append(css);
  const image=document.querySelector('img[src*="four-dots.svg"],img[src*="maths-logo.svg"],img[src*="brand-inline.svg"]');
  const ft=document.querySelector("header details#menu:has(.logo)");
  const dots=document.querySelector("header nav.dots");
  const target=ft||dots||(image&&(image.closest("a")||image))||document.querySelector("header .logo");
  const btn=document.createElement("button");
  btn.type="button";btn.className="wcm-trigger";btn.dataset.wcmMenu="true";btn.title="Well Connected Maths resources";btn.setAttribute("aria-label","Open Well Connected Maths resources");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","wcm-resource-menu");
  if(image&&!ft&&!dots&&!image.src.includes("four-dots.svg")){
   const copy=image.cloneNode(true);copy.removeAttribute("id");copy.alt="";const r=image.getBoundingClientRect();if(r.width>0)copy.style.setProperty("width",Math.min(r.width,240)+"px","important");if(image.src.includes("brand-inline.svg")){copy.style.setProperty("width","68px","important");copy.style.setProperty("height","18px","important");}btn.append(copy);
  }else{
   btn.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true" width="34" height="34"><circle cx="7" cy="7" r="5.5" fill="#E63329"/><circle cx="33" cy="7" r="5.5" fill="#3FAE49"/><circle cx="7" cy="33" r="5.5" fill="#2D7DD2"/><circle cx="33" cy="33" r="5.5" fill="#1A1A1A" stroke="#aaa" stroke-width=".5"/><circle cx="20" cy="20" r="5.5" fill="#858585"/></svg>';
   if(image&&image.src.includes("four-dots.svg"))btn.classList.add("wcm-book");
   if(ft){const name=document.createElement("span");name.textContent="Well Connected Maths";btn.append(name);}
  }
  const arrow=document.createElement("span");arrow.textContent="▾";arrow.setAttribute("aria-hidden","true");btn.append(arrow);
  if(target)target.replaceWith(btn);else{const head=document.querySelector("header,.sitehead,.topbar");if(head)head.prepend(btn);else{btn.classList.add("wcm-fallback");document.body.append(btn);}}
  if(here==="Formulas")document.querySelectorAll('header > a[href="../ft/"],header > a[href="../book/"],header > a[href="../apps/"],header > a[href="../calculator/"]').forEach(a=>a.remove());
  const menu=document.createElement("nav");menu.id="wcm-resource-menu";menu.className="wcm-menu";menu.hidden=true;menu.setAttribute("aria-label","Maths resources");
  const stay=document.createElement("button");stay.type="button";stay.className="wcm-stay";stay.textContent="Stay here — "+here;menu.append(stay);
  for(const [label,p] of links){const a=document.createElement("a");a.href=p.startsWith("http")?p:base+p;a.textContent=label+(label===here?" home":"");if(label==="Desmos"){a.target="_blank";a.rel="noopener noreferrer";}else if(window.parent!==window)a.target="_top";menu.append(a);}
  if(here==="Book"){const a=document.createElement("a");a.href=base+"book/chapter-glossary.html";a.textContent="Glossary";menu.append(a);}
  document.body.append(menu);
  function position(){const r=btn.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(r.left,innerWidth-menu.offsetWidth-8))+"px";menu.style.top=Math.max(8,Math.min(r.bottom+6,innerHeight-menu.offsetHeight-8))+"px";}
  function close(focus=false){menu.hidden=true;btn.setAttribute("aria-expanded","false");if(focus)btn.focus();}
  btn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(!menu.hidden){close(true);return;}menu.hidden=false;btn.setAttribute("aria-expanded","true");position();stay.focus({preventScroll:true});});
  stay.onclick=()=>close(true);menu.addEventListener("click",e=>{if(e.target.closest("a"))close();});
  document.addEventListener("pointerdown",e=>{if(!menu.hidden&&!menu.contains(e.target)&&!btn.contains(e.target))close();});
  document.addEventListener("keydown",e=>{if(menu.hidden)return;if(e.key==="Escape"){e.preventDefault();close(true);}else if(["ArrowDown","ArrowUp"].includes(e.key)&&menu.contains(document.activeElement)){e.preventDefault();const a=[...menu.querySelectorAll("button,a")];a[(a.indexOf(document.activeElement)+(e.key==="ArrowDown"?1:-1)+a.length)%a.length].focus();}});
  window.addEventListener("resize",()=>{if(!menu.hidden)position();});window.addEventListener("scroll",()=>{if(!menu.hidden)position();},true);
  document.addEventListener("fullscreenchange",()=>{const f=document.fullscreenElement;if(f&&f.contains(btn))f.append(menu);else document.body.append(menu);close();});
  if(here==="Book"){const author=document.querySelector(".ptx-banner .byline,#masthead .byline,.ptx-masthead .byline");if(author){author.style.margin="0";author.style.whiteSpace="nowrap";author.style.fontSize=".85rem";const title=author.parentElement;if(title){title.style.display="flex";title.style.alignItems="baseline";title.style.flexWrap="wrap";title.style.columnGap="1rem";}}document.querySelectorAll(".ptx-navbar button,.ptx-navbar a,.ptx-toolbar button,.ptx-toolbar a").forEach(e=>{if(e.textContent.trim()==="F2")e.style.display="none";});}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
