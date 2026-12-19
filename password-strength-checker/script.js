const input=document.getElementById('password'),bar=document.getElementById('bar'),
label=document.getElementById('label'),tips=document.getElementById('tips');
document.getElementById('show').addEventListener('change',e=>input.type=e.target.checked?'text':'password');
const weak=['password','123456','qwerty','india','rajkot','admin','letmein'];
input.addEventListener('input',()=>{
  const p=input.value;let score=0;const t=[];
  if(p.length>=8)score++;else t.push('Use at least 8 characters (12+ is better).');
  if(p.length>=12)score++;
  if(/[a-z]/.test(p)&&/[A-Z]/.test(p))score++;else t.push('Mix uppercase and lowercase letters.');
  if(/\d/.test(p))score++;else t.push('Add a number.');
  if(/[^A-Za-z0-9]/.test(p))score++;else t.push('Add a symbol like @ # !');
  if(weak.some(w=>p.toLowerCase().includes(w))){score=Math.max(0,score-2);t.push('Avoid common words like password, 123456, qwerty.');}
  const names=['Very weak','Weak','Okay','Good','Strong','Very strong'];
  const colors=['#ef4444','#f97316','#eab308','#84cc16','#22c55e','#16a34a'];
  bar.style.width=(p?Math.max(10,score/5*100):0)+'%';
  bar.style.background=colors[score];
  label.textContent=p?names[score]+' ('+score+'/5)':'Start typing…';
  tips.innerHTML=t.map(x=>'<li>'+x+'</li>').join('');
});
