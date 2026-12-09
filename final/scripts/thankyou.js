const params=new URLSearchParams(window.location.search);
const safeText=value=>String(value||'').trim().slice(0,500);
const fields=[['Name',params.get('name')],['Email',params.get('email')],['Favorite food group',params.get('food-group')],['What would you like to learn?',params.get('interest')]];
const output=document.querySelector('#submission-results');
if(output){if(!params.has('name')){output.textContent='No form submission found. Visit Eat Well to send a suggestion.'}else{const dl=document.createElement('dl');fields.forEach(([label,value])=>{const dt=document.createElement('dt');dt.textContent=label;const dd=document.createElement('dd');dd.textContent=safeText(value)||'Not provided';dl.append(dt,dd)});output.append(dl)}}
