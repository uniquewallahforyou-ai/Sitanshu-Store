(function(){
  var grid=document.getElementById('grid'),filters=document.getElementById('filters'),
      search=document.getElementById('search'),empty=document.getElementById('empty'),active='All';
  document.getElementById('year').textContent=new Date().getFullYear();
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function card(p){
    var c=el('article','card'),th=el('div','thumb');
    if(p.image){var i=document.createElement('img');i.src=p.image;i.alt=p.title;i.loading='lazy';th.appendChild(i)}
    else{th.textContent=p.emoji||'🛍️';th.setAttribute('aria-hidden','true')}
    var b=el('div','body');
    b.appendChild(el('span','store',p.store));
    b.appendChild(el('h3',null,p.title));
    b.appendChild(el('p',null,p.desc));
    if(p.price)b.appendChild(el('div','price',p.price));
    var a=el('a','buy '+(p.store||'').toLowerCase(),'Buy on '+p.store);
    a.href=p.link;a.target='_blank';a.rel='sponsored nofollow noopener noreferrer';
    b.appendChild(a);c.appendChild(th);c.appendChild(b);return c;
  }
  function render(){
    var q=search.value.trim().toLowerCase(),n=0;grid.innerHTML='';
    PRODUCTS.forEach(function(p){
      if(active!=='All'&&p.category!==active)return;
      if(q&&(p.title+' '+p.desc+' '+p.store).toLowerCase().indexOf(q)<0)return;
      grid.appendChild(card(p));n++;
    });
    empty.hidden=n>0;
  }
  var cats=['All'];PRODUCTS.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category)});
  cats.forEach(function(c){
    var b=el('button','chip',c);b.type='button';b.setAttribute('aria-pressed',c==='All');
    b.onclick=function(){active=c;[].forEach.call(filters.children,function(x){x.setAttribute('aria-pressed',x===b)});render()};
    filters.appendChild(b);
  });
  search.addEventListener('input',render);render();
  /* Product structured data for Google */
  var ld={"@context":"https://schema.org","@type":"ItemList","itemListElement":PRODUCTS.map(function(p,i){return{"@type":"ListItem","position":i+1,"name":p.title,"url":p.link}})};
  var s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(ld);document.head.appendChild(s);
})();
