try{const b=+localStorage.getItem('sd-best')||0;if(b)$('bestLine').textContent='Your best: '+b;}catch(e){}
try{const g=JSON.parse(localStorage.getItem('sd-ghost')||'null');$('ghostLine').textContent=g?`Solo · race the ghost of your ${g.score}`:'Solo · your best game becomes your ghost';}catch(e){}
renderGoals();renderCard();requestAnimationFrame(frame);
