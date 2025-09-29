// Hash vacío para almacenar los registros
let registro = {};

// Función para validar que todos los campos estén llenos
function validarCampos(nombre, edad, correo) {
	return nombre.trim() !== '' && edad.trim() !== '' && correo.trim() !== '';
}

// Función para mostrar la tabla dinámica
function mostrarTabla() {
	const contenedor = document.getElementById('tablaContenedor');
	let tabla = '<table border="1"><tr><th>Clave</th><th>Nombre</th><th>Edad</th><th>Correo Electrónico</th></tr>';
	for (const clave in registro) {
		const datos = registro[clave];
		tabla += `<tr><td>${clave}</td><td>${datos.nombre}</td><td>${datos.edad}</td><td>${datos.correo}</td></tr>`;
	}
	tabla += '</table>';
	contenedor.innerHTML = tabla;
}

// Evento para registrar datos
document.getElementById('btnRegistrar').addEventListener('click', function() {
	const nombre = document.getElementById('nombre').value;
	const edad = document.getElementById('edad').value;
	const correo = document.getElementById('correo').value;
	if (!validarCampos(nombre, edad, correo)) {
		alert('Por favor, llena todos los campos.');
		return;
	}
	// Clave única: timestamp + random
	const clave = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
	registro[clave] = { nombre, edad, correo };
	mostrarTabla();
	document.getElementById('formRegistro').reset();
});

// Evento para eliminar registro
document.getElementById('btnEliminar').addEventListener('click', function() {
	const clave = prompt('Ingresa la clave del registro a eliminar:');
	if (clave in registro) {
		delete registro[clave];
		mostrarTabla();
		alert('Registro eliminado correctamente.');
	} else {
		alert('Clave no encontrada.');
	}
});

// Mostrar tabla al cargar la página
window.onload = mostrarTabla;
