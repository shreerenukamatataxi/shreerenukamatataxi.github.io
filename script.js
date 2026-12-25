var WA='919359511778';
function wa(t){window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener')}

function tick(){
  var now=new Date();
  document.getElementById('clock').textContent=now.toLocaleString('en-IN',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Kolkata'});
  var h=+now.toLocaleString('en-IN',{hour:'2-digit',hour12:false,timeZone:'Asia/Kolkata'})%24;
  var s=h>=5&&h<12?'Good morning – cabs ready for early darshan':h<17?'Cabs available now – booking open':h<21?'Evening bookings open – 24/7 service':'Night service available – call us anytime';
  document.getElementById('status').textContent=s;
}
tick();setInterval(tick,1000);

var ROUTES=[['🛕 Mahurgad','⇄','🏛️ Nanded',132,'~1.5 hrs','Mahurgad to Nanded'],['🛕 Mahurgad','⇄','🌿 Kinwat',60,'~1 hr','Mahurgad to Kinwat'],['🚂 Kinwat Stn','→','🛕 Mahurgad',60,'Station pickup','Kinwat Station to Mahurgad'],['🛕 Mahurgad','→','✈️ Hyderabad',220,'~4 hrs','Mahurgad to Hyderabad'],['🛕 Mahurgad','→','🏙️ Aurangabad',270,'~5 hrs','Mahurgad to Aurangabad'],['🛕 Mahurgad','→','🙏 Shegaon',310,'~6 hrs','Mahurgad to Shegaon']];
document.getElementById('routeGrid').innerHTML=ROUTES.map(function(r){
  return '<div class="card rt rv-in"><div class="p"><span>'+r[0]+'</span><em>'+r[1]+'</em><span>'+r[2]+'</span></div><div class="m"><span><i class="fas fa-road"></i> ~'+r[3]+' km</span><span><i class="fas fa-clock"></i> '+r[4]+'</span></div><div class="est" style="font-size:16px">Rate on request</div><a class="sm" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Please tell me the '+r[5]+' taxi rate')+'">Get Rate &amp; Book</a></div>';
}).join('')+'<div class="card rt rv-in"><div class="p"><span>📍 Any Location</span><em>→</em><span>📍 Custom</span></div><div class="m"><span><i class="fas fa-star"></i> Custom route</span><span><i class="fas fa-phone"></i> Call for rate</span></div><div class="est">Custom <small>rate</small></div><a class="sm" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent('I need a taxi for a custom route')+'">Custom Booking</a></div>';

function estimateBook(){
  wa('Hello, please send me the rate for this trip.\nRoute: '+eRoute.value+'\nPickup point: '+(ePick.value.trim()||'Not given')+'\nDrop point: '+(eDrop.value.trim()||'Not given')+'\nVehicle: '+eVeh.value+'\nReturn trip: '+(eRound.checked?'Yes':'No'));
}
function quickBook(){
  var f=qFrom.value,t=qTo.value;
  if(f===t){alert('Please choose different From and To locations.');return}
  if(qDrop.value&&qDate.value&&qDrop.value<qDate.value){alert('Drop date cannot be before pickup date.');return}
  wa('Hello, I want to book a taxi.\nFrom: '+f+'\nTo: '+t+'\nPickup date: '+(qDate.value||'Not decided')+'\nDrop date: '+(qDrop.value||'Same day / not decided'));
}
function submitBooking(){
  var n=cName.value.trim(),p=cPhone.value.replace(/[\s-]/g,''),e=document.getElementById('err');
  if(!n){e.textContent='Please enter your name.';cName.focus();return}
  if(!/^(\+91|91)?[6-9]\d{9}$/.test(p)){e.textContent='Please enter a valid 10-digit mobile number.';cPhone.focus();return}
  if(!cDate.value){e.textContent='Please choose a pickup date.';cDate.focus();return}
  if(cDrop.value&&cDrop.value<cDate.value){e.textContent='Drop date cannot be before pickup date.';cDrop.focus();return}
  e.textContent='';
  wa('*New Taxi Booking*\nName: '+n+'\nMobile: '+p+'\nFrom: '+cFrom.value+'\nTo: '+cTo.value+'\nPickup: '+cDate.value+(cTime.value?' at '+cTime.value:'')+'\nDrop date: '+(cDrop.value||'Same day / not decided')+'\nPassengers: '+(cPersons.value||'-')+'\nVehicle: '+cVehicle.value+'\nMessage: '+(cMsg.value.trim()||'-'));
}

var today=new Date().toISOString().split('T')[0];
['qDate','cDate'].forEach(function(id){var d=document.getElementById(id);d.min=today;d.value=today});
['q','c'].forEach(function(p){var a=document.getElementById(p+'Date'),d=document.getElementById(p+'Drop');d.min=today;a.addEventListener('change',function(){d.min=a.value||today;if(d.value&&d.value<a.value)d.value=''})});
document.getElementById('yr').textContent=new Date().getFullYear();
burger.addEventListener('click',function(){links.classList.toggle('open')});
links.addEventListener('click',function(e){if(e.target.tagName==='A')links.classList.remove('open')});

window.addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight;document.getElementById('prog').style.transform='scaleX('+(h>0?scrollY/h:0)+')'},{passive:true});
var io='IntersectionObserver' in window;
document.querySelectorAll('.rv-in').forEach(function(el){
  if(!io){el.classList.add('on');return}
  new IntersectionObserver(function(en,ob){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');ob.unobserve(x.target)}})},{threshold:.12}).observe(el);
});
document.querySelectorAll('[data-count]').forEach(function(el){
  var T=+el.dataset.count;
  function run(){var s=null;(function f(ts){s=s||ts;var p=Math.min((ts-s)/1400,1);el.textContent=Math.floor((1-Math.pow(1-p,3))*T).toLocaleString('en-IN')+(p===1?'+':'');if(p<1)requestAnimationFrame(f)})(performance.now())}
  if(io)new IntersectionObserver(function(en,ob){if(en[0].isIntersecting){run();ob.disconnect()}},{threshold:.5}).observe(el);else run();
});
(function(){
  var g=document.getElementById('gal'),n=document.getElementById('gnav'),f=g.children,i=0,seen=false,hold=0;
  function btn(t,label,fn){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',label);b.onclick=fn;n.appendChild(b);return b}
  function mark(k){i=k;[].forEach.call(f,function(el,j){el.classList.toggle('on',j===k)});dots.forEach(function(d,j){d.classList.toggle('on',j===k)})}
  function go(k){k=(k+f.length)%f.length;g.scrollTo({left:f[k].offsetLeft-f[0].offsetLeft,behavior:'smooth'})}
  function user(k){hold=Date.now()+8000;go(k)}
  btn('‹','Previous photo',function(){user(i-1)}).className='ar';
  var dots=[].map.call(f,function(_,j){return btn('','Photo '+(j+1),function(){user(j)})});
  btn('›','Next photo',function(){user(i+1)}).className='ar';
  g.addEventListener('scroll',function(){var x=g.scrollLeft,best=0,d=1e9;[].forEach.call(f,function(el,j){var v=Math.abs(el.offsetLeft-f[0].offsetLeft-x);if(v<d){d=v;best=j}});if(best!==i)mark(best)},{passive:true});
  g.addEventListener('pointerdown',function(){hold=Date.now()+8000});
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting},{threshold:.3}).observe(g);else seen=true;
  mark(0);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){if(seen&&Date.now()>hold&&!document.hidden)go(i+1)},3500);
})();
