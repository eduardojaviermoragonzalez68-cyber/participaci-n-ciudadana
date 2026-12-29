function mostrar(id) {
  document.querySelectorAll('.seccion').forEach(function (sec) {
    sec.style.display = 'none';
  });
  const destino = document.getElementById('sec-' + id);
  if (destino) {
    destino.style.display = 'block';
    destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function enviarWhatsApp(event) {
  event.preventDefault();
  const colonia = document.getElementById('colonia').value;
  const nombre = document.getElementById('nombre').value;
  const telefono = document.getElementById('telefono').value;
  const tipo = document.getElementById('tipo').value;
  const descripcion = document.getElementById('descripcion').value;

  const texto =
    `Hola Morita, soy ${nombre}\n` +
    `Colonia: ${colonia}\n` +
    `Teléfono: ${telefono}\n` +
    `Tipo: ${tipo}\n` +
    `Gestión: ${descripcion}`;

  const mensajeCodificado = encodeURIComponent(texto);
  window.open(`https://wa.me{mensajeCodificado}`, '_blank');
}

function verificarAdmin() {
  const clave = document.getElementById('clave-admin').value;
  const resultado = document.getElementById('resultado-admin');

  if (clave === 'EMK2026') {
    resultado.innerHTML =
      '<p style="color:#00338D;font-weight:bold;">✅ Acceso correcto. Revisa tu WhatsApp (999 764 6962), ahí llegan directamente las gestiones de las colonias.</p>';
  } else {
    alert('Contraseña incorrecta. Acceso exclusivo para el administrador.');
  }
}
