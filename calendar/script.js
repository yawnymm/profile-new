const gallery = [
  {src:'assets/cal00.png', label:'封面｜2027 CAT ARCHIVE'},
  {src:'assets/cal01_1.png', label:'1 月｜三花貓｜月曆正面'},
  {src:'assets/cal01_2.png', label:'1 月｜三花貓｜貓咪檔案反面'},
  {src:'assets/cal02_1.png', label:'2 月｜橘貓｜月曆正面'},
  {src:'assets/cal02_2.png', label:'2 月｜橘貓｜貓咪檔案反面'},
  {src:'assets/cal03_1.png', label:'3 月｜英國短毛貓｜月曆正面'},
  {src:'assets/cal03_2.png', label:'3 月｜英國短毛貓｜貓咪檔案反面'},
  {src:'assets/cal04_1.png', label:'4 月｜乳牛貓／賓士貓｜月曆正面'},
  {src:'assets/cal04_2.png', label:'4 月｜乳牛貓／賓士貓｜貓咪檔案反面'},
  {src:'assets/cal05_1.png', label:'5 月｜狸花貓／虎斑貓｜月曆正面'},
  {src:'assets/cal05_2.png', label:'5 月｜狸花貓／虎斑貓｜貓咪檔案反面'},
  {src:'assets/cal06_1.png', label:'6 月｜暹羅貓｜月曆正面'},
  {src:'assets/cal06_2.png', label:'6 月｜暹羅貓｜貓咪檔案反面'},
  {src:'assets/cal07_1.png', label:'7 月｜布偶貓｜月曆正面'},
  {src:'assets/cal07_2.png', label:'7 月｜布偶貓｜貓咪檔案反面'},
  {src:'assets/cal08_1.png', label:'8 月｜米克斯貓｜月曆正面'},
  {src:'assets/cal08_2.png', label:'8 月｜米克斯貓｜貓咪檔案反面'},
  {src:'assets/cal09_1.png', label:'9 月｜波斯貓｜月曆正面'},
  {src:'assets/cal09_2.png', label:'9 月｜波斯貓｜貓咪檔案反面'},
  {src:'assets/cal10_1.png', label:'10 月｜黑貓｜月曆正面'},
  {src:'assets/cal10_2.png', label:'10 月｜黑貓｜貓咪檔案反面'},
  {src:'assets/cal11_1.png', label:'11 月｜俄羅斯藍貓｜月曆正面'},
  {src:'assets/cal11_2.png', label:'11 月｜俄羅斯藍貓｜貓咪檔案反面'},
  {src:'assets/cal12_1.png', label:'12 月｜緬因貓｜月曆正面'},
  {src:'assets/cal12_2.png', label:'12 月｜緬因貓｜貓咪檔案反面'}
];
const modal=document.getElementById('image-modal');
const modalImage=document.getElementById('modal-image');
const modalCaption=document.getElementById('modal-caption');
let current=0;
function showImage(){const item=gallery[current];modalImage.src=item.src;modalImage.alt=item.label;modalCaption.textContent=`${item.label}　${current+1} / ${gallery.length}`;}
function openImage(i){current=Number(i)||0;showImage();modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeImage(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modalImage.src='';document.body.style.overflow='';}
document.querySelectorAll('[data-gallery-index]').forEach(button=>button.addEventListener('click',()=>openImage(button.dataset.galleryIndex)));
document.querySelector('.modal-close').addEventListener('click',closeImage);
modal.addEventListener('click',e=>{if(e.target===modal)closeImage();});
function step(delta){current=(current+delta+gallery.length)%gallery.length;showImage();}
document.querySelector('.modal-prev').addEventListener('click',()=>step(-1));
document.querySelector('.modal-next').addEventListener('click',()=>step(1));
document.addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape')closeImage();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);});
