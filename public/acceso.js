document.querySelector('#acceso').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const datos = new FormData(evento.currentTarget);
  if (datos.get('usuario') === 'Operario' && datos.get('clave') === 'Caliventas') {
    sessionStorage.setItem('sesionTaquilla', 'activa');
    location.assign('taquilla.html');
    return;
  }
  document.querySelector('#aviso').textContent = 'Usuario o contraseña incorrectos.';
});
