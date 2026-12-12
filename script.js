const cfg=window.SARVANI_CONFIG||{whatsappNumber:""};
const translations={};
let lang="en";
const toggle=document.getElementById("langToggle");
function setLanguage(next){lang=next;document.documentElement.lang=next;document.querySelectorAll("[data-en]").forEach(el=>{const value=el.dataset[next];if(value!==undefined)el.innerHTML=value});toggle.textContent=next==="en"?"NL":"EN";}
toggle.addEventListener("click",()=>setLanguage(lang==="en"?"nl":"en"));
const menu=document.getElementById("menuBtn"),nav=document.querySelector(".nav nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;document.querySelectorAll(".gallery-item").forEach(item=>item.classList.toggle("hidden",f!=="all"&&item.dataset.category!==f));}));
const lightbox=document.getElementById("lightbox"),lightContent=lightbox.querySelector(".lightbox-content");
function openMedia(item){lightContent.innerHTML="";if(item.dataset.video){const v=document.createElement("video");v.src=item.dataset.video;v.controls=true;v.autoplay=true;v.playsInline=true;lightContent.appendChild(v)}else{const im=document.createElement("img");im.src=item.dataset.full;im.alt=item.querySelector("img").alt;lightContent.appendChild(im)}lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false")}
function closeMedia(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");lightContent.innerHTML=""}
document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>openMedia(item)));
lightbox.querySelector(".lightbox-close").addEventListener("click",closeMedia);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeMedia()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMedia()});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=data.get("name"),email=data.get("email"),interest=data.get("interest");const message=`Hello Sarvani! My name is ${name}. I’m interested in: ${interest}. You can reach me at ${email}.`;const note=document.getElementById("formNote");if(cfg.whatsappNumber){const number=cfg.whatsappNumber.replace(/\D/g,"");window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,"_blank","noopener");note.textContent=lang==="en"?"Your WhatsApp message is ready to send.":"Je WhatsApp-bericht staat klaar om te verzenden.";}else{note.textContent=lang==="en"?"Thanks! The WhatsApp number has not been connected yet. Please use the YouTube link above for now.":"Bedankt! Het WhatsApp-nummer is nog niet gekoppeld. Gebruik voorlopig de YouTube-link hierboven.";}});