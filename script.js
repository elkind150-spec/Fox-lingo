const panel=document.getElementById('phrasePanel'),home=document.getElementById('home');
function closePhrase(){panel.classList.add('hidden');home.classList.remove('hidden');document.getElementById('feedback').textContent='';document.querySelectorAll('.answer').forEach(b=>b.classList.remove('correct','incorrect'));window.scrollTo({top:0,behavior:'smooth'});}
document.getElementById('discoverBtn').addEventListener('click',()=>{home.classList.add('hidden');panel.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});});
document.getElementById('closeBtn').addEventListener('click',closePhrase);
document.getElementById('anotherBtn').addEventListener('click',()=>{document.getElementById('feedback').textContent='This is the demo phrase. The phrase collection will be added in the next stage.';});
document.querySelectorAll('.answer').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.answer').forEach(x=>x.classList.remove('correct','incorrect'));const ok=b.dataset.correct==='true';b.classList.add(ok?'correct':'incorrect');document.getElementById('feedback').textContent=ok?'Correct! It means something very easy.':'Not quite. Try again!';}));
document.getElementById('year').textContent=new Date().getFullYear();
