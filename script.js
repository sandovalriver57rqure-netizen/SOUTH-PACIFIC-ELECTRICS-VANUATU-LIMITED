document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('spe-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='TRANSMITTING...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ RECEIVED';b.style.boxShadow='0 0 25px rgba(34,211,238,.3)';b.style.borderColor='var(--neon)';b.style.color='var(--neon)';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.boxShadow='';b.style.borderColor='';b.style.color=''},3000)},1500)})}
    // Grid lines + energy particles + scanning beam
    const cv=document.getElementById('mecha-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    // Horizontal scan lines
    const scans=[];for(let i=0;i<3;i++){scans.push({y:Math.random()*h,speed:Math.random()*.5+.2,o:Math.random()*.02+.005})}
    // Energy particles
    const particles=[];for(let i=0;i<22;i++){particles.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.5+.3,vx:(Math.random()-.5)*.15,vy:(Math.random()-.5)*.15,o:Math.random()*.06+.02,phase:Math.random()*Math.PI*2,color:Math.random()>.7?'34,211,238':'59,130,246'})}
    // Grid dots
    const gridS=80;
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.008;
    // Grid dots
    const fl=.3+.15*Math.sin(t*2);
    for(let gx=0;gx<w;gx+=gridS){for(let gy=0;gy<h;gy+=gridS){
    ctx.beginPath();ctx.arc(gx,gy,.5,0,Math.PI*2);ctx.fillStyle=`rgba(59,130,246,${.015*fl})`;ctx.fill()}}
    // Scan lines
    scans.forEach(s=>{s.y+=s.speed;if(s.y>h)s.y=-2;
    const g=ctx.createLinearGradient(0,0,w,0);g.addColorStop(0,`rgba(59,130,246,0)`);g.addColorStop(.3,`rgba(59,130,246,${s.o})`);g.addColorStop(.7,`rgba(59,130,246,${s.o})`);g.addColorStop(1,`rgba(59,130,246,0)`);
    ctx.fillStyle=g;ctx.fillRect(0,s.y,w,1)});
    // Energy particles
    particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;
    if(p.x<-10)p.x=w+10;if(p.x>w+10)p.x=-10;if(p.y<-10)p.y=h+10;if(p.y>h+10)p.y=-10;
    const pf=.5+.5*Math.sin(t*3+p.phase);
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*pf,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*pf})`;ctx.fill();
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*pf*3.5,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*pf*.06})`;ctx.fill();
    // Connection lines
    particles.forEach(q=>{if(p===q)return;const dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<120){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(59,130,246,${(.008-d/120*.008)*pf})`;ctx.lineWidth=.5;ctx.stroke()}})});
    requestAnimationFrame(dr)}dr()}
});
