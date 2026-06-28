

   const track = document.getElementById('track');
   const dots = document.getElementById('dots');
   const items = document.querySelectorAll('.carousel-item');
   const count = items.length;

 
   for(let i=0; i<count; i++){
       const d = document.createElement('span');
       d.className = i===0 ? 'dot active' : 'dot';
       d.dataset.index = i;
       dots.appendChild(d);
   }

   const allDots = document.querySelectorAll('.dot');
   let index = 0;
   let timer;

   
   function updateCarousel(){
       track.style.transform = `translateX(-${index * 100}%)`;
       allDots.forEach((dot,i)=> dot.classList.toggle('active', i === index));
   }

   function autoPlay(){
       index = (index + 1) % count;
       updateCarousel();
   }

   function startAutoPlay(){
       timer = setInterval(autoPlay, 3800);
   }
   startAutoPlay();

   allDots.forEach(dot => {
       dot.addEventListener('click',()=>{
           clearInterval(timer);
           index = Number(dot.dataset.index);
           updateCarousel();
           startAutoPlay();
       });
   });