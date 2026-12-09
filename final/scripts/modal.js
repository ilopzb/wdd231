const escapeHtml=(value)=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function setupModal(){const dialog=document.querySelector('#food-modal');if(!dialog)return ()=>{};
 const content=dialog.querySelector('#modal-content');const close=dialog.querySelector('.modal-close');
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
 return (food)=>{content.innerHTML=`<div class="modal-head"><div><span class="chip">${escapeHtml(food.category)}</span><h2 id="modal-title">${escapeHtml(food.name)}</h2></div></div>
 <img class="modal-image" src="${escapeHtml(food.image)}" width="500" height="370" alt="${escapeHtml(food.name)}">
 <p class="fineprint">Approximate nutrients per 100 g; raw or dry where applicable.</p><div class="modal-stats"><div><strong>${food.calories}</strong>kcal</div><div><strong>${food.protein} g</strong>protein</div><div><strong>${food.fiber} g</strong>fiber</div></div>
 <h3>Key nutrients</h3><p>${escapeHtml(food.nutrients)}</p><h3>Why it matters</h3><p>${escapeHtml(food.benefit)}</p><h3>Try it this way</h3><p>${escapeHtml(food.preparation)}</p>`;dialog.showModal()};
}
