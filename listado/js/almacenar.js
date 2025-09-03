// Referencias a elementos del DOM
const campoTexto = document.getElementById('item');
const botonAgregar = document.getElementById('agregar');
const botonLimpiar = document.getElementById('limpiar');
const contenedorLista = document.getElementById('contenedor');

// Clave LocalStorage
const CLAVE = 'listadoItems';

// ERRORES: En obtenerLista() estás parseando la variable equivocada. Debería ser guardado, no lista.
// Obtener la lista desde LocalStorage
function obtenerLista() {
  try {
    const guardado = localStorage.getItem(CLAVE);
    return guardado ? JSON.parse(guardado) : [];
  } catch (error) {
    console.error('Error al obtener la lista del almacenamiento local:', error);
    localStorage.removeItem(CLAVE);
    return [];
  }
}

// Guardar la lista en LocalStorage
function guardarLista(lista) {
  localStorage.setItem(CLAVE, JSON.stringify(lista));
}

// Mostrar la lista en pantalla
function mostrarLista() {
  const lista = obtenerLista();
  contenedorLista.innerHTML = '';

  if (lista.length === 0) {
    const li = document.createElement('li');
    li.className = 'list-group-item text-muted';
    li.textContent = 'No hay elementos en la lista.';
    contenedorLista.appendChild(li);
    return;
  }

  lista.forEach((texto) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex align-items-center';
    li.textContent = texto;
    contenedorLista.appendChild(li);
  });
}

// Agregar un ítem a la lista
// ERRORES: En agregarItem() usás lista.push(...) pero lista no existe ahí. Primero tenés que obtenerla:
function agregarItem() {
  const valor = (campoTexto.value || '').trim();
  if (!valor) {
    campoTexto.classList.add('is-invalid');
    campoTexto.focus();
    return;
  }
  campoTexto.classList.remove('is-invalid');

  const lista = obtenerLista();   // ← ahora sí existe
  lista.push(valor);
  guardarLista(lista);

  mostrarLista();
  campoTexto.value = '';
  campoTexto.focus();
}

// Limpiar toda la lista
function limpiarLista() {
  localStorage.removeItem(CLAVE);
  mostrarLista();
}

// Eventos
botonAgregar.addEventListener('click', agregarItem);
botonLimpiar.addEventListener('click', limpiarLista);
document.addEventListener('DOMContentLoaded', mostrarLista);

// (Opcional) Enter para agregar y sacar el error al tipear
campoTexto.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarItem();
});

// Si vuelve a escribir, se corrige el error
campoTexto.addEventListener('input', () => campoTexto.classList.remove('is-invalid'));
