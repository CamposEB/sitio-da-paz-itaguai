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
