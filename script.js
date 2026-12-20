const cfg=window.SARVANI_CONFIG||{whatsappNumber:""};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let lang="en";

/* YouTube channel link comes from config.js */
if(cfg.youtubeChannel)$$('a[href*="youtube.com/@"]').forEach(a=>a.href=cfg.youtubeChannel);

/* Language: English / Dutch (remembers choice, Dutch browsers start in Dutch) */
const toggle=$("#langToggle");
const titles={en:"Sarvani — Bharatanatyam, Bollywood & OneBeat · Indian Beats The Hague",nl:"Sarvani — Bharatanatyam, Bollywood & OneBeat · Indian Beats Den Haag"};
function setLanguage(next){
  lang=next;document.documentElement.lang=next;document.title=titles[next];
  $$("[data-en]").forEach(el=>{const v=el.dataset[next];if(v!==undefined)el.innerHTML=v});
  toggle.textContent=next==="en"?"NL":"EN";
  try{localStorage.setItem("sarvani-lang",next)}catch(e){}
}
toggle.addEventListener("click",()=>setLanguage(lang==="en"?"nl":"en"));
let saved=null;try{saved=localStorage.getItem("sarvani-lang")}catch(e){}
const start=saved||((navigator.language||"").toLowerCase().startsWith("nl")?"nl":"en");
if(start==="nl")setLanguage("nl");

/* Mobile menu */
const menu=$("#menuBtn"),nav=$(".nav nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
$$("a",nav).forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

/* Scroll reveal */
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));
$("#year").textContent=new Date().getFullYear();

/* Hero: gentle cross-fade between Sarvani's own photos */
const heroBg=$$(".hero-bg img"),heroArch=$$(".arch img");
if(heroArch.length>1&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  let i=0;
  setInterval(()=>{
    const n=(i+1)%heroArch.length;
    [heroBg,heroArch].forEach(set=>{set[i].classList.remove("active");void set[n].offsetWidth;set[n].classList.add("active")});
    i=n;
  },3000);
}

/* Gallery filters */
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  const f=btn.dataset.filter;
  $$(".gallery-item").forEach(item=>item.classList.toggle("hidden",f!=="all"&&item.dataset.category!==f));
}));

/* Lightbox for photos and films */
const lightbox=$("#lightbox"),lightContent=$(".lightbox-content",lightbox),lightYT=$(".lightbox-yt",lightbox);
let lastFocus=null;
function openMedia(item){
  lastFocus=document.activeElement;lightContent.innerHTML="";
  if(item.dataset.video){
    const v=document.createElement("video");v.src=item.dataset.video;v.controls=true;v.autoplay=true;v.playsInline=true;lightContent.appendChild(v);lightYT.hidden=false;
  }else{
    const im=document.createElement("img");im.src=item.dataset.full;im.alt=$("img",item).alt;lightContent.appendChild(im);lightYT.hidden=true;
  }
  lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");$(".lightbox-close",lightbox).focus();
}
function closeMedia(){
  lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");lightContent.innerHTML="";
  if(lastFocus)lastFocus.focus();
}
$$(".gallery-item,.honour-photo").forEach(item=>item.addEventListener("click",()=>openMedia(item)));
$(".lightbox-close",lightbox).addEventListener("click",closeMedia);
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeMedia()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMedia()});

/* Contact form (opens WhatsApp once a number is set in config.js) */
$("#contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const d=new FormData(e.currentTarget),name=d.get("name"),email=d.get("email"),interest=d.get("interest");
  const message=`Hello Sarvani! My name is ${name}. I’m interested in: ${interest}. You can reach me at ${email}.`;
  const note=$("#formNote");
  if(cfg.whatsappNumber){
    const number=cfg.whatsappNumber.replace(/\D/g,"");
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,"_blank","noopener");
    note.textContent=lang==="en"?"Your WhatsApp message is ready to send.":"Je WhatsApp-bericht staat klaar om te verzenden.";
  }else{
    note.textContent=lang==="en"?"Thanks! Direct messaging is not connected yet — please reach Sarvani through the YouTube channel for now.":"Bedankt! Direct berichten is nog niet gekoppeld — neem voorlopig contact op via het YouTube-kanaal.";
  }
});

/* YouTube films: thumbnail first, the player loads only on click (fast page, full quality) */
document.querySelectorAll(".yt-facade").forEach(btn=>btn.addEventListener("click",()=>{
  /* YouTube refuses to play embeds with no website address (Error 153) — happens when index.html is opened as a file */
  if(location.protocol==="file:"){
    const a=btn.closest(".film").querySelector(".film-meta a");window.open(a.href,"_blank","noopener");return;
  }
  const f=document.createElement("iframe");
  f.src=`https://www.youtube.com/embed/${btn.dataset.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1&origin=${encodeURIComponent(location.origin)}`;
  f.title=btn.getAttribute("aria-label")||"YouTube video";
  f.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
  f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
  btn.replaceWith(f);
}));
