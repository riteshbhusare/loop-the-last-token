'use strict';
const $=id=>document.getElementById(id);

function world(){
const canvas=$('city'),bg=document.createElement('canvas'),h=168;
let c,w,x,seed=739,stars=[],phase=-1;
const rand=n=>(seed=seed*16807%2147483647)/2147483647*n|0;
function r(a,b,d,e,f){c.fillStyle=f;c.fillRect(Math.floor(a),Math.floor(b),d,e)}
function line(a,b,d,e,f){let n=Math.max(Math.abs(d-a),Math.abs(e-b),1);for(let j=0;j<=n;j++)r(a+(d-a)*j/n,b+(e-b)*j/n,1,1,f)}
function scene(){
w=Math.max(210,2*Math.ceil(canvas.offsetWidth*h/canvas.offsetHeight/2));x=w/2;
canvas.width=bg.width=w;canvas.height=bg.height=h;seed=739;stars=[];c=bg.getContext('2d');
let g=c.createLinearGradient(0,0,0,140);
phase=gem();
['#221f51','#544086','#a2569c','#ec759a','#ffa270','#ffe18a'].forEach((v,i)=>g.addColorStop(i/5,v));r(0,0,w,h,g);
if(phase)r(0,0,w,h,'rgba(18,18,72,'+phase*.105+')');
for(let i=0;i<w/5;i++)stars.push([rand(w),rand(63),rand(10)]);
let glow=c.createRadialGradient(x,90,20,x,90,148);
glow.addColorStop(0,'#ffe678');glow.addColorStop(.4,'#ff914786');glow.addColorStop(1,'#ff776300');r(0,0,w,h,glow);
for(let i=-42;i<=42;i++){
let a=Math.round(Math.sqrt(42**2-i*i));if(i>8&&i%7===0)continue;
r(x-a,88+i,a*2,1,i<0?'#fff6bf':i<15?'#ffe99b':'#ffce7b')}
for(let i=0;i<w/7;i++){
let a=rand(w),b=28+rand(85),l=7+rand(62);
if(Math.abs(a-x)<52&&b<85)continue;
let tint=b<58?'#865599':b<81?'#db688c':'#ff906f';
for(let j=0;j<8;j++)r(a+rand(l)-l/2,b-rand(5),4+rand(l/2),1+rand(4),tint+'a0');
r(a-l/3,b+1,l,1,b<58?'#dd7799':'#ffb477');r(a-l/2,b+4,l/3|0,1,'#ffd59180')}
for(let k=0;k<4;k++){
let shade=['#b85c86','#834779','#493365','#241f45'][k],edge=['#ff9a76','#db6a89','#9660a3','#634783'][k];
for(let a=-8;a<w;){
let d=6+rand(11)+k*4,dist=Math.min(1,Math.abs(a+d/2-x)/Math.min(205,w*.55));
let b=Math.floor(119+k*9-rand(16)-dist*(16+k*10+rand(24+k*11)));
let s=a<x?1:0;
r(a,b,d,168-b,shade);r(a+s*(d-3),b,3,h-b,edge);r(a,b,d,1,edge);
r(a+2,b-4,d/2|0,4,shade);
if(rand(3)==0){let t=rand(19)+7;r(a+4,b-t,1,t,shade);r(a+4,b-t-1,1,1,'#ffb677')}
for(let j=b+4;j<152;j+=4)for(let f=a+2;f<a+d-3;f+=4)if(rand(4)<2)r(f,j,2,rand(2)+1,['#ffc177','#fd819b','#bc76cf','#ffdc90','#8e73d3'][rand(5)]+(k<2?'88':'dd'));
if(k>1&&rand(3)==0){r(a+3,b+5,6,23,'#251945');for(let j=0;j<4;j++){let col=['#ff658d','#ffc790','#86cdf3'][Math.abs(a)%3];r(a+4,b+7+5*j,4,1,col);r(a+4+rand(4),b+8+5*j,1,3,col);if((a+j)%2)r(a+4,b+10+5*j,4,1,col)}}
a+=d+rand(3);
}}
const ink='#17152d';
for(let s of [-1,1]){
let p=x+s*Math.min(w*.37|0,201);
r(p-2,42,4,110,ink);r(p-12,49,24,2,ink);r(p-9,59,18,2,ink);
for(let j=-1;j<=1;j++)r(p+9*j-1,46,2,4,ink);
for(let j=0;j<3;j++){
let end=x+s*(j==1?68:94),length=Math.abs(end-p);
for(let i=0;i<length;i++){let t=i/length;r(p-i*s,50+j*5+37*t+19*Math.sin(t*3.14),1,2,ink)}
line(p,49+j*5,p+90*s,20+j*11,ink);r(end,85,2,70,ink)}
 for(let i=35;i<w/2;i+=19)r(x+s*i,129,2,20,ink);
r(s==1?x+34:0,129,w/2-34,2,ink);r(s==1?x+34:0,135,w/2-34,1,ink)}
r(0,145,w,23,ink);r(x-52,141,104,5,ink);r(x-51,141,102,1,'#ffc390');r(x-54,143,108,2,'#5b365d');
for(let i=0;i<80;i++)r(x+rand(103)-51,145+rand(11),rand(8),1,'#342343');
c=canvas.getContext('2d')
}
const black='#17132c',white='#fff4db',grey='#a09aba',red='#fb4f32',orange='#ffae46';
function box(a,b,d,e,f){r(a+2,b,d-4,e,f);r(a,b+2,d,e-4,f)}
function head(a,b,blink){
box(a-2,b+5,26,10,black);r(a-1,b+7,24,6,grey);
box(a,b,22,18,black);box(a+1,b+1,20,16,grey);box(a+1,b+1,19,14,white);
box(a+2,b+4,18,11,black);r(a+5,b+5,10,1,'#423658');
for(let i of [6,14])r(a+i,b+8,2,blink?1:4,'#6cfff2')
}
c=$('face').getContext('2d');head(0,0,false);scene();
new ResizeObserver(scene).observe(canvas);
let last=-100;
function draw(t){
requestAnimationFrame(draw);if(t-last<12)return;last=t;
if(phase!==gem())scene();
tick(t,w);t/=1000;c.drawImage(bg,0,0);
for(let [a,b,k] of stars)if(Math.sin(t*2+k)>.02){r(a,b,1,1,'#fff4cb');if(k===1){r(a-1,b,3,1,'#ffefdeb0');r(a,b-1,1,3,'#ffefdeb0')}}
for(let j=0;j<5;j++){
let a=(t*8+j*9+w*.6)%(w+60)-30,b=57+Math.sin(t*.8+j)*4+j*2;
for(let s of [-1,1])line(a,b,a+3*s,b+Math.round(2*Math.sin(t*5+j)),black)}
// The last train crosses the district below the roof.
let train=Math.round((t*49)%(w+520))-310;
r(0,126,w,3,black);r(0,126,w,1,'#854569');
for(let k=0;k<5;k++){
 let a=train-k*45;
 box(a,116,44,10,'#342144');r(a+2,116,40,1,'#ff927e');r(a+1,123,42,1,'#d65972');
 for(let j=0;j<8;j++)r(a+3+j*5,119,3,2,'#ffc684');
 if(!k)r(a+42,122,2,1,'#fff7bc')
}
let px=Math.round(w*.2),ground=142
r(0,128,w,15,black)
for(let j=0;j<w+30;j+=28){let a=j-Math.floor(dist*.61%28);r(a,128,2,15,grey);r(a,131,28,1,grey);r(a,136,28,1,'#583654')}
r(0,142,w,26,'#29203e');r(0,142,w,2,'#ffbe89')
for(let j=0;j<w+48;j+=48){let a=j-Math.floor(dist%48);r(a,145,46,10,'#593657');r(a+3,147,40,7,black);r(a+6,148,16,2,'#f78864');r(a+27,148,12,2,'#975982')}
let items=mode==='ready'?[{x:w*.34,type:1,y:18},{x:w*.58,type:0}]:objects
for(let o of items){
 if(o.gone)continue
 let a=Math.round(px+o.x)
 if(o.type){
 let b=ground-o.y+Math.round(2*Math.sin(t*5))
 c.shadowColor='#37ffba';c.shadowBlur=9;box(a-6,b-9,12,18,'#4cffb3');c.shadowBlur=0
 r(a-5,b-8,10,16,'#10735e');r(a-5,b-9,10,2,white);r(a-5,b+7,10,2,white)
 for(let j=0;j<10;j++)r(a+1-j%5*.75,b-5+j,3,1,'#eaff97')
 }else{
 for(let z of o.big?[-9,9]:[0]){
 let size=o.big?24:18
 for(let j=0;j<size;j++){let d=Math.floor(j*10/size);r(a+z-d,142-size+j,d*2+1,1,'#ff3459');r(a+z-d,142-size+j,2,1,'#fff4ce')}
 r(a+z-11,138,22,4,'#b21946');r(a+z-10,138,20,1,white)
 }
 }}
for(let p of particles)r(p.x,p.y,3,2,p.col)
let b=ground-Math.round(height),stride=height?.8:mode==='run'?Math.sin(dist*.124):0
c.save();c.translate(px,b)
if(shield){c.strokeStyle='#bbaaff';c.lineWidth=2;c.beginPath();c.arc(0,-21,26,0,Math.PI*2);c.stroke()}
if(mode==='dead')c.rotate(-1.26)
if(double){r(-43,-17,36,2,'#ff93df');r(-32,-24,28,1,white)}
for(let i of [-1,1]){
 let f=Math.round(stride*i*8)+i*3,lift=f<0&&stride?4:0
 for(let z=-2;z<=2;z++)line(z,-12,f+z,-4-lift,grey);box(f-4,-6-lift,10,6,black);r(f-3,-5-lift,7,3,white)
}
let bob=Math.round(Math.abs(stride)*2)
c.translate(0,-bob)
box(-8,-23,16,15,black);box(-6,-21,12,10,grey);r(-4,-20,9,7,white)
for(let i=30;i>=0;i--){let y=-22+Math.sin(t*10-i*.29)*2;r(-6-i,y,2,5,red);r(-6-i,y,2,1,orange)}
r(-8,-23,18,5,red);r(-6,-22,15,1,orange)
let arm=Math.round(-stride*8);box(arm-6,-17,8,8,black);r(arm-4,-15,5,4,grey)
r(0,-45,2,6,black);r(-1,-47,4,4,orange);head(-8,-40,t%4<.16)
c.restore()
}
requestAnimationFrame(draw)
}

const jobs=[
['Sort data',6,10,'#72e6d1','M1 5H3V3H9V5H21V7H23V19H21V21H3V19H1Z','M3 8H21V10H3ZM4 14H12V16H4Z','Tap the smallest number. Twice.'],
['Debug code',11,19,'#b599ff','M1 3H23V19H1ZM7 19H17V21H7Z','M3 5H21V17H3Z','Find the pair that doesn’t match.'],
['Train model',18,30,'#ff97bb','M9 1H15V4H19V7H22V11H24V15H21V19H17V22H7V19H3V15H0V11H2V7H5V4H9Z','M8 8H16V10H18V16H16V18H8V16H6V10H8Z','Watch the lights, then repeat the pattern.']
];
const pick=a=>a[Math.random()*a.length|0],modal=$('modal');
function tone(hz,duration=.14,gain=.05,delay=0,type='sine'){
 if(!s.sound||!audio||document.hidden)return;
 const osc=audio.createOscillator(),vol=audio.createGain(),t=audio.currentTime+delay;
 osc.type=type;osc.frequency.value=hz;vol.gain.setValueAtTime(.0001,t);
 vol.gain.exponentialRampToValueAtTime(gain,t+.015);vol.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(vol).connect(audio.destination);osc.start(t);osc.stop(t+duration+.03)
}
function chord(...notes){notes.forEach((f,i)=>tone(f,.45,.055,i*.09,'triangle'))}
function unlock(){
 if(!s.sound||!window.AudioContext)return;
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}catch{}
}
function speaker(){
 $('sound').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3Z '+(s.sound?'M16 8q4 4 0 8m3-11q7 7 0 14':'M16 9l6 6m0-6l-6 6')+'"/></svg>';
 $('sound').setAttribute('aria-pressed',s.sound)
}
function icon(i){
 let [,,,color,p,q]=jobs[i];
 return '<svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="'+color+'" d="'+p+'"/><path fill="#241e39" d="'+q+'"/><path fill="#fff4e4" d="'+['M3 5H9V7H3ZM3 10H21V12H3Z','M5 7H7V9H9V11H7V13H5V11H7V9H5ZM11 13H17V15H11Z','M8 11H10V15H8ZM14 11H16V15H14ZM10 3H14V5H10Z'][i]+'"/></svg>'
}
function generate(t){
 if(t.i===0){
 t.options=[];while(t.options.length<3){let n=100+(Math.random()*900|0);if(!t.options.includes(n))t.options.push(n)}
 t.answer=t.options.indexOf(Math.min(...t.options))
 }else if(t.i===1){
 t.answer=pick([0,1,2]);t.options=[0,1,2].map(j=>{
 let a=32+Math.floor(Math.random()*32),b=j===t.answer?a^(1<<pick([0,1,2,3,4])):a;
 return a.toString(2)+'\n'+b.toString(2)})
 }else{
 t.options=['▲','●','■'];t.seq=Array.from({length:4+(gem()>=3)},()=>pick([0,1,2]));t.show=t.seq.length*.63+.44
 }
}
function full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
let s={sound:true,life:100},audio,dist=0,height=0,v=0,jumps=0,mode='ready',previous=0,objects=[],best=0,shield=false,quest=null,until=0,slow=0,elapsed=0,cd=[0,0,0],particles=[],reason='',speed=115
try{best=+localStorage.loopRunnerBest||0}catch{}
const gem=()=>Math.min(5,Math.floor(dist/1800)),rewards=['+25 energy','Shield','2× distance'],names=['Sort data','Debug code','Train model']
let score=0,double=0
function alertRun(msg){$('notice').textContent=msg;until=performance.now()+1400}
function status(){
 $('tokens').textContent=Math.ceil(s.life);$('fill').style.width=s.life+'%';$('stats').classList.toggle('low',s.life<25)
 $('meters').textContent=Math.floor(score)+' m';$('best').textContent=Math.max(best,Math.floor(score))+' m'
 $('prompt').innerHTML=mode==='ready'?'▶  Click to run<small>Tap or press Space to jump twice</small>':mode==='dead'?reason+' · '+Math.floor(score)+' m<small>Tap to run again</small>':mode==='paused'?'Paused<small>Tap to resume</small>':''
}
function cards(){
 $('line').textContent=quest?['Pick the lowest number twice','Find the mismatched pair twice',quest.show>0?'Watch the flashes':'Repeat the sequence'][quest.i]+' · '+quest.step+'/'+(quest.seq?.length||2)+' · Space still jumps':'Side quests  ·  Optional boosts while you run. Grab green cans and jump over spikes.'
 $('work').innerHTML=quest?'<div class="grid">'+quest.options.map((o,i)=>'<button class="answer" data-i="'+i+'">'+o+'</button>').join('')+'</div>':'<div class="grid jobs">'+names.map((n,i)=>'<button class="job" data-i="'+i+'" style="--c:'+jobs[i][3]+'">'+icon(i)+'<span class="key">'+(i+1)+'</span><b>'+n+'</b><span class="reward">'+rewards[i]+'</span></button>').join('')+'</div>'
}
function action(i){
 if(mode==='paused'||mode==='dead')return
 if(mode==='ready')jump()
 if(!quest){
 if(cd[i]>elapsed)return
 quest={i,step:0};generate(quest);slow=9;cards();tone(500);return
 }
 let q=quest;if(q.show>0)return
 if(i!==(q.seq?q.seq[q.step]:q.answer)){alertRun('Missed bonus');tone(120);finishQuest(5);return}
 tone(440+i*120)
 if(++q.step<(q.seq?.length||2)){if(!q.seq)generate(q);cards();return}
 if(q.i===0)s.life=Math.min(100,s.life+25)
 if(q.i===1)shield=true
 if(q.i===2)double=12
 alertRun(rewards[q.i]);chord(500,650,800);finishQuest(14)
}
function finishQuest(delay){cd[quest.i]=elapsed+delay;quest=null;cards()}
function jump(){
 unlock()
 if(mode==='paused'){mode='run';status();return}
 if(mode!=='run'){
 dist=score=height=v=jumps=elapsed=double=0;cd=[0,0,0];particles=[];quest=null;shield=false;s.life=100;mode='run';objects=[{x:174,type:0},{x:265,type:1,y:19}];cards();status();chord(330,494);return
 }
 if(jumps<2){v=211;height+=1;tone(jumps?710:480,.21);jumps++}
}
function pause(){if(mode==='run'){mode='paused';status()}else if(mode==='paused')jump()}
function burst(x,y,col){for(let i=0;i<16;i++)particles.push({x,y,col,dx:Math.random()*105-65,dy:-Math.random()*95,ttl:.5})}
function die(msg){mode='dead';reason=msg;quest=null;cards();chord(300,170,92);best=Math.max(best,Math.floor(score));try{localStorage.loopRunnerBest=best}catch{}status()}
function tick(now,w){
 let dt=Math.min(.055,(now-previous)/1000);previous=now
 if(now>until)$('notice').textContent=''
 if(mode==='paused')return
 for(let p of particles){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=240*dt;p.ttl-=dt}particles=particles.filter(p=>p.ttl>0)
 if(mode!=='run')return
 if(quest){
 slow-=dt
 if(quest.show>0){
 quest.show=Math.max(0,quest.show-dt)
 let k=quest.seq.length-Math.ceil(quest.show/.63)
 document.querySelectorAll('.answer').forEach((el,i)=>el.classList.toggle('flash',quest.seq[k]===i&&quest.show%.63>.12))
 if(!quest.show)cards()
 }
 if(slow<=0){finishQuest(4);alertRun('Bonus timed out')}
 dt*=.23
 }
 elapsed+=dt;double=Math.max(0,double-dt)
 speed=Math.min(203,112+elapsed*1.45);let step=speed*dt
 dist+=step;score+=step/10*(double?2:1);s.life=Math.max(0,s.life-dt*3.5)
 v-=520*dt;height+=v*dt;if(height<=0){height=v=jumps=0}
 let last=objects.at(-1)
 while(last.x<w+200){
 let drink=last.type===0&&Math.random()<.69
 last={x:last.x+(drink?87:last.type===1?95+Math.random()*65:148+Math.random()*85),type:drink?1:0,y:drink?pick([17,34,53]):0,big:elapsed>10&&Math.random()<.4}
 objects.push(last)
 }
 for(let o of objects){
 o.x-=step
 if(o.gone)continue
 if(o.type&&Math.abs(o.x)<15&&Math.abs(height+18-o.y)<23){o.gone=true;s.life=Math.min(100,s.life+24);score+=5;burst(w*.2,142-o.y,'#70ffbc');chord(659,988);alertRun('+24 energy  +5 m')}
 if(!o.type&&Math.abs(o.x)<(o.big?22:14)&&height<(o.big?21:15)){
 burst(w*.2,132,'#ff9255')
 if(shield){shield=false;o.gone=true;alertRun('Shield absorbed hit');tone(180)}
 else return die('Crashed')
 }
 }
 objects=objects.filter(o=>o.x>-w*.3)
 if(!s.life)return die('Out of energy')
 document.querySelectorAll('.job').forEach((el,i)=>{let wait=Math.ceil(cd[i]-elapsed);el.disabled=wait>0;el.querySelector('.reward').textContent=wait>0?wait+'s':rewards[i]})
 status()
}
document.querySelector('header').onclick=e=>{if(!e.target.closest('button'))jump()}
$('jump').onclick=jump;$('pause').onclick=pause;$('full').onclick=full
function mute(){s.sound=!s.sound;speaker();unlock();tone(440)}
$('sound').onclick=mute
$('work').onclick=e=>{let b=e.target.closest('button');if(b)action(+b.dataset.i)}
$('help').onclick=()=>{if(mode==='run')pause();modal.innerHTML='<h2>Run the loop</h2><p>Tap the skyline or press Space to start. Tap again to jump, then once more in midair. Clear the red spikes and catch green energy drinks. Every drink also adds 5 metres.</p><p>Optional side quests slow the run for nine seconds. Use 1–3 or tap an answer. Sort restores energy, Debug blocks one hit and Train doubles distance for 12 seconds.</p><p>P pauses · M toggles sound · F goes fullscreen</p><button class="primary">Got it</button>';modal.showModal();modal.querySelector('button').onclick=()=>modal.close()}
document.onkeydown=e=>{if(e.repeat||modal.open||e.ctrlKey||e.altKey)return
 let k=e.key.toLowerCase();if([' ','arrowup','w'].includes(k)){e.preventDefault();jump()}else if(/^[123]$/.test(k))action(+k-1);else ({p:pause,m:mute,f:full,escape:pause})[k]?.()}
document.onvisibilitychange=()=>{if(document.hidden&&mode==='run')pause()}
speaker();cards();status();world()
