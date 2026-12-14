/* Navbar + Footer ใช้ร่วมกันทุกหน้า (แก้ที่นี่ที่เดียว) | ใส่ data-page="home|about|projects|activities|contact" ที่ <body> */
tailwind.config={theme:{extend:{colors:{ink:'#0b1220',panel:'#131c2e',line:'#25314a',sand:'#e8c27a'},fontFamily:{sans:['Noto Sans Thai','sans-serif'],serif:['Noto Serif Thai','serif']}}}};
(function(){
const p=document.body.dataset.page;
const m=[['home','index.html','หน้าแรก'],['about','about.html','ประวัติ'],['projects','projects.html','ผลงาน'],['activities','activities.html','กิจกรรมและเกียรติบัตร'],['contact','contact.html','ติดต่อ']];
const links=m.map(([k,h,t])=>`<a href="${h}" class="px-3 py-2 rounded-md ${k===p?'text-sand bg-panel':'text-slate-300 hover:text-white'}" ${k===p?'aria-current="page"':''}>${t}</a>`).join('');
document.getElementById('nav').innerHTML=`<header class="sticky top-0 z-40 bg-ink/90 backdrop-blur border-b border-line"><div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between"><a href="index.html" class="font-serif text-lg text-white">จตุพร · Portfolio</a><nav class="hidden md:flex gap-1 text-sm">${links}</nav><button id="mb" class="md:hidden text-slate-200 p-2" aria-label="เมนู">☰</button></div><nav id="mm" class="hidden md:hidden flex-col px-4 pb-3 text-sm">${links}</nav></header>`;
document.getElementById('mb').onclick=()=>{const e=document.getElementById('mm');e.classList.toggle('hidden');e.classList.toggle('flex')};
document.getElementById('foot').innerHTML=`<footer class="border-t border-line mt-20"><div class="max-w-6xl mx-auto px-4 py-8 text-sm text-slate-400 flex flex-col sm:flex-row justify-between gap-2"><p>© 2569 จตุพร มุ่งดี · Portfolio สำหรับ TCAS รอบ 1</p><p>nattida.portfolio@email.com</p></div></footer>`;
})();
/* Lightbox ใช้ร่วมกัน: <img data-zoom> จะขยายได้เมื่อคลิก */
document.addEventListener('click',e=>{const i=e.target.closest('[data-zoom]');if(i){const b=document.createElement('div');b.className='fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out';b.innerHTML=`<img src="${i.dataset.zoom||i.src}" alt="${i.alt}" class="max-h-full max-w-full rounded-lg">`;b.onclick=()=>b.remove();document.body.append(b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.cursor-zoom-out').forEach(x=>x.remove())});
