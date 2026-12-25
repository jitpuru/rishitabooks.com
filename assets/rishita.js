/* Rishita Books: shared script for the 2026 redesign. */
(function(){
  // Phone menu
  var header=document.querySelector('.site-header'),
      button=document.querySelector('.menu-button');
  if(header&&button){
    var set=function(open){
      header.classList.toggle('is-open',open);
      button.setAttribute('aria-expanded',open?'true':'false');
    };
    var isOpen=function(){return header.classList.contains('is-open')};
    button.addEventListener('click',function(){set(!isOpen())});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&isOpen()){set(false);button.focus()}
    });
    document.addEventListener('click',function(e){
      if(isOpen()&&!header.contains(e.target)) set(false);
    });
    header.addEventListener('focusout',function(e){
      if(isOpen()&&e.relatedTarget&&!header.contains(e.relatedTarget)) set(false);
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change',function(){set(false)});
  }

  // Rows of books: reachable by keyboard only while they scroll sideways
  var shelves=[].slice.call(document.querySelectorAll('.shelf'));
  if(shelves.length){
    var check=function(){shelves.forEach(function(s){
      if(s.scrollWidth>s.clientWidth+1) s.setAttribute('tabindex','0');
      else s.removeAttribute('tabindex');
    })};
    check();
    window.addEventListener('resize',check);
  }
})();
