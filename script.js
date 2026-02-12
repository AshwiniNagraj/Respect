function go(n){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.getElementById('s'+n).classList.add('active');
  window.scrollTo(0,0);
}

function heart(){
  const h=document.createElement("div");
  h.className="heart";
  h.innerHTML="&#10084;";
  h.style.left=Math.random()*window.innerWidth+"px";
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),6000);
}

setInterval(heart,2000);
