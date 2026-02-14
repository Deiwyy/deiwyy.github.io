// Simple gallery behavior: clicking a caption updates main image and caption
document.addEventListener('DOMContentLoaded', function(){
  const items = Array.from(document.querySelectorAll('.caption-list li'));
  const mainImage = document.getElementById('mainImage');
  const imageCaption = document.getElementById('imageCaption');

  function activate(item){
    items.forEach(i=>i.classList.remove('active'));
    item.classList.add('active');
    const src = item.getAttribute('data-src');
    const cap = item.getAttribute('data-caption') || '';
    // gentle fade:
    if(!mainImage) return;
    mainImage.style.opacity = 0;
    setTimeout(()=>{
      mainImage.src = src;
      imageCaption.textContent = cap;
      mainImage.style.opacity = 1;
    }, 180);
  }

  items.forEach(item=>{
    item.addEventListener('click', ()=> activate(item));
    item.addEventListener('keypress', (e)=>{ if(e.key==='Enter'||e.key===' ') activate(item); });
  });

  // mark first as active
  if(items.length) activate(items[0]);
});

// (No tabs or poems — simple gallery only)
