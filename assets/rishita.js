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

  // Contact page: three short routes choose the matching line in the form,
  // and the form opens an email, filled in and ready to send
  var form=document.getElementById('contact-form');
  if(form){
    var topic=document.getElementById('f-topic'),
        routes=document.querySelector('.routes'),
        choices=[].slice.call(routes.querySelectorAll('button')),
        mark=function(){choices.forEach(function(b){
          b.setAttribute('aria-pressed',b.getAttribute('data-topic')===topic.value?'true':'false');
        })};
    routes.hidden=false;
    routes.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b) return;
      topic.value=b.getAttribute('data-topic'); mark();
    });
    topic.addEventListener('change',mark);
    window.addEventListener('pageshow',mark);
    mark();
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(id){return document.getElementById(id).value.trim()};
      location.href='mailto:info@rishitabooks.com?subject='+encodeURIComponent('Rishita Books enquiry \u2014 '+topic.value)
        +'&body='+encodeURIComponent('Name: '+v('f-name')+'\r\nEmail: '+v('f-email')+'\r\nReaching out as: '+topic.value+'\r\n\r\n'+v('f-msg'));
    });
  }

  // Books page: show one subject at a time
  var filter=document.querySelector('.filter');
  if(filter){
    var buttons=[].slice.call(filter.querySelectorAll('button')),
        status=document.querySelector('.filter-status');
    filter.hidden=false;
    filter.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b) return;
      var subject=b.getAttribute('data-subject'), shown=0;
      buttons.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      [].forEach.call(document.querySelectorAll('[data-subjects]'),function(book){
        var on=!subject||book.getAttribute('data-subjects').split(',').indexOf(subject)>-1;
        book.hidden=!on; if(on) shown++;
      });
      [].forEach.call(document.querySelectorAll('[data-group],[data-list]'),function(g){
        g.hidden=!g.querySelector('[data-subjects]:not([hidden])');
      });
      status.textContent=shown+(shown===1?' book':' books')+' shown';
    });
  }
})();
