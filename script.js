(function(){
/* nav */
var menu=document.getElementById('menu'),links=document.getElementById('links');
menu.addEventListener('click',function(){var o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o);});
links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
var map={};[].forEach.call(links.querySelectorAll('a'),function(a){map[a.getAttribute('href').slice(1)]=a;});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){for(var k in map)map[k].classList.remove('on');if(map[e.target.id])map[e.target.id].classList.add('on');}});},{rootMargin:'-45% 0px -50% 0px'});
[].forEach.call(document.querySelectorAll('main section[id]'),function(s){io.observe(s);});}
/* terminal */
var tm=document.getElementById('tm'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var L=[['c','git push origin main'],['o','Jenkins pipeline triggered'],['o','Maven build successful'],['o','Trivy scan completed'],['o','Docker image built and pushed'],['o','Deployed to Kubernetes'],['c','kubectl get pods'],['d','boardgame-app   1/1   Running']];
function line(t,s){return t==='c'?'<span class="p">$</span> '+s:t==='o'?'<span class="p">✓</span> '+s:'<span class="d">'+s+'</span>';}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
async function run(){
  while(true){
    var out=[];
    for(var i=0;i<L.length;i++){
      var t=L[i][0],s=L[i][1];
      if(t==='c'){for(var j=1;j<=s.length;j++){tm.innerHTML=out.concat(line('c',s.slice(0,j))+'<span class="cur"></span>').join('\n');await sleep(38);}await sleep(350);}
      else await sleep(450);
      out.push(line(t,s));tm.innerHTML=out.join('\n');
    }
    tm.innerHTML=out.join('\n')+'\n<span class="p">$</span> <span class="cur"></span>';
    await sleep(4000);
  }
}
if(rm){tm.innerHTML=L.map(function(x){return line(x[0],x[1]);}).join('\n');}else run();
})();
