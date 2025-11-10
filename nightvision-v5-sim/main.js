(function(){
  const form = document.getElementById('contact-form');
  const status = document.getElementById('status');
  if(!form) return;
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    status.textContent='';
    status.className='status';

    const fullName = form.fullName?.value?.trim();
    const role = form.role?.value?.trim();
    const capacity = form.capacity?.value?.trim();
    const phone = form.phone?.value?.trim();
    const email = form.email?.value?.trim();

    if(!fullName || !capacity || !phone){
      status.textContent = 'Merci de compléter : Nom Prénom, Capacité et Téléphone.';
      status.classList.add('err');
      return;
    }

    try{
      const res = await fetch('/api/contact', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ fullName, role, capacity, phone, email })
      });
      const data = await res.json();
      if(!res.ok || !data.ok) throw new Error(data.error || 'Erreur serveur');
      status.textContent = 'Message envoyé (simulation). Merci !';
      status.classList.add('ok');
      form.reset();
    }catch(err){
      console.error(err);
      status.textContent = 'Une erreur est survenue. Réessaie plus tard.';
      status.classList.add('err');
    }
  });
})();
