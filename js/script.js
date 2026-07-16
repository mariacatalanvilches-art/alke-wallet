$(function(){
  const DEFAULT_BALANCE=1000000;
  const formatCLP=(value)=>new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0}).format(value);
  const getBalance=()=>Number(localStorage.getItem('saldo')??DEFAULT_BALANCE);
  const setBalance=(value)=>localStorage.setItem('saldo',String(value));
  const getMovements=()=>JSON.parse(localStorage.getItem('movimientos')||'[]');
  const setMovements=(items)=>localStorage.setItem('movimientos',JSON.stringify(items));
  const getContacts=()=>JSON.parse(localStorage.getItem('contactos')||'["Ana Pérez","Carlos Soto","Fernanda Díaz"]');
  const setContacts=(items)=>localStorage.setItem('contactos',JSON.stringify(items));
  if(localStorage.getItem('saldo')===null)setBalance(DEFAULT_BALANCE);

  $('#loginForm').on('submit',function(e){e.preventDefault();const user=$('#email').val().trim().toLowerCase();const pass=$('#password').val();if(user==='maria'&&pass==='1234'){localStorage.setItem('sesion','activa');window.location.href='menu.html';}else{$('#loginMessage').removeClass('d-none').text('Usuario o contraseña incorrectos. Usa maria / 1234.');}});
  $('#logoutBtn').on('click',function(){localStorage.removeItem('sesion');window.location.href='login.html';});
  if($('#saldo').length)$('#saldo').text(formatCLP(getBalance()));

  $('#formDeposito').on('submit',function(e){e.preventDefault();const amount=Number($('#montoDeposito').val());if(!Number.isFinite(amount)||amount<=0){$('#depositMessage').removeClass('d-none alert-success').addClass('alert-danger').text('Ingresa un monto válido mayor que cero.');return;}setBalance(getBalance()+amount);const items=getMovements();items.unshift({tipo:'deposito',descripcion:'Depósito realizado',monto:amount,fecha:new Date().toLocaleString('es-CL')});setMovements(items);$('#depositMessage').removeClass('d-none alert-danger').addClass('alert-success').text('Depósito realizado correctamente. Nuevo saldo: '+formatCLP(getBalance()));$('#montoDeposito').val('');});

  const renderContacts=()=>{const list=$('#contactos');if(!list.length)return;list.empty();getContacts().forEach(name=>list.append($('<option>').attr('value',name)));};renderContacts();
  $('#btnAddContact').on('click',()=>$('#formContact').toggleClass('d-none'));
  $('#saveContact').on('click',function(){const name=$('#newName').val().trim();const alias=$('#newAlias').val().trim();if(!name||!alias){$('#sendMessage').removeClass('d-none alert-success').addClass('alert-danger').text('Completa el nombre y el alias del contacto.');return;}const contacts=getContacts();contacts.push(name+' - '+alias);setContacts(contacts);renderContacts();$('#nombre').val(name+' - '+alias);$('#newName,#newAlias').val('');$('#formContact').addClass('d-none');$('#sendMessage').removeClass('d-none alert-danger').addClass('alert-success').text('Contacto guardado correctamente.');});
  $('#enviarBtn').on('click',function(){const recipient=$('#nombre').val().trim();const amount=Number($('#montoEnvio').val());if(!recipient||!Number.isFinite(amount)||amount<=0){$('#sendMessage').removeClass('d-none alert-success').addClass('alert-danger').text('Ingresa un destinatario y un monto válido.');return;}if(amount>getBalance()){$('#sendMessage').removeClass('d-none alert-success').addClass('alert-danger').text('Saldo insuficiente para realizar la transferencia.');return;}setBalance(getBalance()-amount);const items=getMovements();items.unshift({tipo:'transferencia',descripcion:'Transferencia a '+recipient,monto:-amount,fecha:new Date().toLocaleString('es-CL')});setMovements(items);$('#sendMessage').removeClass('d-none alert-danger').addClass('alert-success').text('Transferencia realizada correctamente. Saldo restante: '+formatCLP(getBalance()));$('#montoEnvio').val('');});

  function renderMovements(filter='todos'){if(!$('#movimientos').length)return;const items=getMovements().filter(item=>filter==='todos'||item.tipo===filter);$('#movimientos').empty();$('#emptyState').toggleClass('d-none',items.length>0);items.forEach(item=>{const positive=item.monto>=0;const icon=item.tipo==='deposito'?'💰':'💸';const li=$('<li>').addClass('list-group-item movement-item');li.append($('<div>').addClass('movement-info').append($('<span>').addClass('movement-icon').text(icon),$('<div>').append($('<div>').addClass('fw-semibold').text(item.descripcion),$('<small>').addClass('text-muted').text(item.fecha))));li.append($('<span>').addClass('movement-amount '+(positive?'amount-positive':'amount-negative')).text((positive?'+ ':'- ')+formatCLP(Math.abs(item.monto))));$('#movimientos').append(li);});}
  renderMovements();$('#filter').on('change',function(){renderMovements($(this).val());});
});
