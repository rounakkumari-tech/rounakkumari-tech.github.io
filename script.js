(function(){const lb=document.getElementById('lb'),im=lb.querySelector('img');let from=null;
function close(){lb.classList.remove('on');if(from)from.focus()}
document.addEventListener('click',function(e){const s=e.target.closest('.shot');if(s){from=s;const i=s.querySelector('img');im.src=i.src;im.alt=i.alt;lb.classList.add('on');return}if(lb.classList.contains('on'))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('on'))close()});})();

(function(){
  const modal=document.getElementById('contact-modal');
  const form=document.getElementById('contact-form');
  const trigger=document.querySelector('[data-contact-trigger]');
  const closeButton=modal.querySelector('[data-contact-close]');
  let previousFocus=null;

  function openForm(event){
    if(event) event.preventDefault();
    previousFocus=document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('modal-open');
    document.getElementById('contact-name').focus();
  }
  function closeForm(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('modal-open');
    if(previousFocus) previousFocus.focus();
  }

  trigger.addEventListener('click',openForm);
  closeButton.addEventListener('click',closeForm);
  modal.addEventListener('click',function(event){
    if(event.target===modal) closeForm();
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape' && modal.classList.contains('open')) closeForm();
  });
  form.addEventListener('submit',function(event){
    event.preventDefault();
    if(!form.reportValidity()) return;
    const data=new FormData(form);
    const subject=encodeURIComponent(data.get('subject'));
    const body=encodeURIComponent(
      'Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message')
    );
    window.location.href='mailto:rounakkumaritech@gmail.com?subject='+subject+'&body='+body;
    closeForm();
  });
})();

(function(){
  const grid=document.getElementById('project-grid'),bar=document.getElementById('filters'),empty=document.getElementById('no-results');
  if(!grid||!bar) return;
  const cards=Array.from(grid.querySelectorAll('.card'));
  const order=['Excel','VBA','Python','Python + Tkinter + MySQL','Power BI','MySQL'];
  function techs(c){return c.dataset.tech.split('|')}
  const list=['All'].concat(order.filter(function(t){return cards.some(function(c){return techs(c).indexOf(t)!==-1})}));
  function apply(t){
    let n=0;
    cards.forEach(function(c){const show=t==='All'||techs(c).indexOf(t)!==-1;c.hidden=!show;if(show)n++});
    Array.from(bar.children).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.filter===t))});
    empty.hidden=n>0;
  }
  list.forEach(function(t){
    const b=document.createElement('button');
    b.type='button';b.className='filter-btn';b.dataset.filter=t;
    const n=t==='All'?cards.length:cards.filter(function(c){return techs(c).indexOf(t)!==-1}).length;
    b.innerHTML=t+'<span class="count">'+n+'</span>';
    b.addEventListener('click',function(){apply(t)});
    bar.appendChild(b);
  });
  apply('All');
})();
