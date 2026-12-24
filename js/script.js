(function(){
  var header=document.getElementById('header'),lastY=window.scrollY;
  window.addEventListener('scroll',function(){
    var y=window.scrollY;
    if(y>140&&y>lastY+4){header.classList.add('hidden');}
    else if(y<lastY-4||y<=140){header.classList.remove('hidden');}
    lastY=y;
  },{passive:true});

  var form=document.getElementById('form-orcamento');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var nome=form.nome.value.trim();
    var tipo=(form.querySelector('input[name="tipo"]:checked')||{}).value||'';
    var data=form.data.value;
    var msg=form.mensagem.value.trim();
    var linhas=['Olá! Vim pelo site do Sítio da Paz Itaguaí e quero um orçamento.'];
    if(nome)linhas.push('Meu nome é '+nome+'.');
    if(tipo)linhas.push('Tipo de evento: '+tipo+'.');
    if(data){
      var p=data.split('-');
      linhas.push('Data do evento: '+p[2]+'/'+p[1]+'/'+p[0]+'.');
    }
    if(msg)linhas.push(msg);
    window.open('https://wa.me/5521982417925?text='+encodeURIComponent(linhas.join('\n')),'_blank');
  });
})();

(function(){
  var figs=[].slice.call(document.querySelectorAll('.gallery figure'));
  var lb=document.getElementById('lightbox');
  if(!figs.length||!lb)return;
  var img=lb.querySelector('img'),cap=lb.querySelector('figcaption'),i=0;
  function show(n){
    i=(n+figs.length)%figs.length;
    var f=figs[i],im=f.querySelector('img');
    img.src=im.src;img.alt=im.alt;
    cap.textContent=f.querySelector('figcaption').textContent;
  }
  function open(n){show(n);lb.hidden=false;document.body.style.overflow='hidden';}
  function close(){lb.hidden=true;document.body.style.overflow='';}
  figs.forEach(function(f,n){f.addEventListener('click',function(){open(n);});});
  lb.querySelector('.lb-close').addEventListener('click',close);
  lb.querySelector('.lb-prev').addEventListener('click',function(e){e.stopPropagation();show(i-1);});
  lb.querySelector('.lb-next').addEventListener('click',function(e){e.stopPropagation();show(i+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){
    if(lb.hidden)return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft')show(i-1);
    else if(e.key==='ArrowRight')show(i+1);
  });
})();
