const dialog=document.querySelector('dialog'), jump=document.querySelector('#jump'), input=dialog.querySelector('input'), results=document.querySelector('#results');
const links=[...document.querySelectorAll('nav a, .project h3 a, .project-actions a[href*="room-cards"], #about a')];
function filterLinks(){
 const matches=links.filter(a=>a.textContent.toLowerCase().includes(input.value.trim().toLowerCase()));
 results.replaceChildren(...matches.map(a=>{const link=a.cloneNode(true);link.className='';link.onclick=()=>dialog.close();return link}));
 if(!matches.length)results.textContent='No matches. Try “web” or “MSc”.';
}
function openMenu(){input.value='';filterLinks();dialog.showModal();input.focus()}
jump.hidden=false;jump.onclick=openMenu;input.oninput=filterLinks;
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();results.querySelector('a')?.click()}};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.open?dialog.close():openMenu()}});
const canvas=document.querySelector('#mesh'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const nodes=Array.from({length:42},(_,i)=>[.45+.55*((i*73)%101)/101,((i*47)%97)/97]);
let frame,visible=true;
function paint(t=0){
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);
 const points=nodes.map(([x,y],i)=>[x*w+12*Math.sin(t/3100+i),y*h+14*Math.cos(t/4200+i)]);
 points.forEach(([x,y],i)=>{
 ctx.fillStyle='#86ffcc88';ctx.beginPath();ctx.arc(x,y,1.6,0,Math.PI*2);ctx.fill();
 for(const [a,b] of points.slice(i+1)){const d=Math.hypot(a-x,b-y);if(d<150){ctx.strokeStyle='rgba(109,241,187,'+.32*(1-d/150)+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}}
 });
 if(visible&&!motion.matches)frame=requestAnimationFrame(paint);
}
function refresh(){cancelAnimationFrame(frame);canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight;paint()}
new ResizeObserver(refresh).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(canvas);
motion.addEventListener('change',refresh);
