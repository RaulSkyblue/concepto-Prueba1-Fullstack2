// Datos de productos
const productos = [
	{codigo: 'TC001', categoria: 'Tortas Cuadradas', nombre: 'Torta Cuadrada de Chocolate', precio: 45000, descripcion: 'Deliciosa torta de chocolate con capas de ganache y un toque de avellanas. Personalizable con mensajes especiales.'},
	{codigo: 'TC002', categoria: 'Tortas Cuadradas', nombre: 'Torta Cuadrada de Frutas', precio: 50000, descripcion: 'Mezcla de frutas frescas y crema chantilly sobre bizcocho de vainilla.'},
	{codigo: 'TT001', categoria: 'Tortas Circulares', nombre: 'Torta Circular de Vainilla', precio: 40000, descripcion: 'Bizcocho de vainilla clásico relleno con crema pastelera y glaseado dulce.'},
	{codigo: 'TT002', categoria: 'Tortas Circulares', nombre: 'Torta Circular de Manjar', precio: 42000, descripcion: 'Torta tradicional chilena con manjar y nueces.'},
	{codigo: 'PI001', categoria: 'Postres Individuales', nombre: 'Mousse de Chocolate', precio: 5000, descripcion: 'Postre individual cremoso y suave, hecho con chocolate de alta calidad.'},
	{codigo: 'PI002', categoria: 'Postres Individuales', nombre: 'Tiramisú Clásico', precio: 5500, descripcion: 'Postre italiano con capas de café, mascarpone y cacao.'},
	{codigo: 'PSA001', categoria: 'Productos Sin Azúcar', nombre: 'Torta Sin Azúcar de Naranja', precio: 48000, descripcion: 'Torta ligera y deliciosa, endulzada naturalmente.'},
	{codigo: 'PSA002', categoria: 'Productos Sin Azúcar', nombre: 'Cheesecake Sin Azúcar', precio: 47000, descripcion: 'Suave y cremoso, opción perfecta para disfrutar sin culpa.'},
	{codigo: 'PT001', categoria: 'Pastelería Tradicional', nombre: 'Empanada de Manzana', precio: 3000, descripcion: 'Pastelería tradicional rellena de manzanas especiadas.'},
	{codigo: 'PT002', categoria: 'Pastelería Tradicional', nombre: 'Tarta de Santiago', precio: 6000, descripcion: 'Tarta española hecha con almendras, azúcar y huevos.'},
	{codigo: 'PG001', categoria: 'Productos Sin Gluten', nombre: 'Brownie Sin Gluten', precio: 4000, descripcion: 'Rico y denso, perfecto para quienes evitan el gluten.'},
	{codigo: 'PG002', categoria: 'Productos Sin Gluten', nombre: 'Pan Sin Gluten', precio: 3500, descripcion: 'Suave y esponjoso, ideal para acompañar cualquier comida.'},
	{codigo: 'PV001', categoria: 'Productos Vegana', nombre: 'Torta Vegana de Chocolate', precio: 50000, descripcion: 'Torta húmeda y deliciosa, hecha sin productos de origen animal.'},
	{codigo: 'PV002', categoria: 'Productos Vegana', nombre: 'Galletas Veganas de Avena', precio: 4500, descripcion: 'Crujientes y sabrosas, excelente opción para snack saludable.'},
	{codigo: 'TE001', categoria: 'Tortas Especiales', nombre: 'Torta Especial de Cumpleaños', precio: 55000, descripcion: 'Diseñada para celebraciones, personalizable con decoraciones y mensajes.'},
	{codigo: 'TE002', categoria: 'Tortas Especiales', nombre: 'Torta Especial de Boda', precio: 60000, descripcion: 'Elegante y deliciosa, diseñada para bodas.'}
];

let usuario = null;
let carrito = [];

function mostrarSeccion(seccion) {
	document.querySelectorAll('.seccion').forEach(s => s.style.display = 'none');
	document.getElementById(seccion).style.display = 'block';
	if(seccion === 'catalogo') renderProductos();
	if(seccion === 'carrito') renderCarrito();
}

function renderProductos() {
	const cont = document.getElementById('productos');
	cont.innerHTML = '';
	let filtro = document.getElementById('filtroCategoria').value;
	let filtrados = filtro ? productos.filter(p => p.categoria === filtro) : productos;
	filtrados.forEach(p => {
		let div = document.createElement('div');
		div.className = 'producto';
		div.innerHTML = `<h3>${p.nombre}</h3>
			<p>${p.descripcion}</p>
			<p class='precio'>$${p.precio.toLocaleString()} CLP</p>
			<div class='personalizar'>
				<label>Mensaje especial: <input type='text' id='msg-${p.codigo}' placeholder='Opcional'></label>
			</div>
			<button onclick="agregarCarrito('${p.codigo}')">Agregar al carrito</button>`;
		cont.appendChild(div);
	});
}

function filtrarProductos() {
	renderProductos();
}

function agregarCarrito(codigo) {
	let prod = productos.find(p => p.codigo === codigo);
	let mensaje = document.getElementById('msg-' + codigo).value;
	let item = {...prod, mensaje};
	carrito.push(item);
	alert('Producto agregado al carrito');
}

function renderCarrito() {
	const cont = document.getElementById('carritoProductos');
	cont.innerHTML = '';
	if(carrito.length === 0) {
		cont.innerHTML = '<p>El carrito está vacío.</p>';
		document.getElementById('resumenCarrito').innerHTML = '';
		return;
	}
	carrito.forEach((item, idx) => {
		let div = document.createElement('div');
		div.className = 'producto';
		div.innerHTML = `<h3>${item.nombre}</h3>
			<p>${item.descripcion}</p>
			<p class='precio'>$${item.precio.toLocaleString()} CLP</p>
			<p>Mensaje: ${item.mensaje || 'Sin mensaje'}</p>
			<button onclick="eliminarCarrito(${idx})">Eliminar</button>`;
		cont.appendChild(div);
	});
	mostrarResumenCarrito();
}

function eliminarCarrito(idx) {
	carrito.splice(idx, 1);
	renderCarrito();
}

function mostrarResumenCarrito() {
	let total = carrito.reduce((sum, item) => sum + item.precio, 0);
	let descuento = calcularDescuento(total);
	let totalFinal = total - descuento;
	let resumen = `<p>Total: $${total.toLocaleString()} CLP</p>`;
	if(descuento > 0) resumen += `<p>Descuento aplicado: -$${descuento.toLocaleString()} CLP</p>`;
	resumen += `<p><strong>Total a pagar: $${totalFinal.toLocaleString()} CLP</strong></p>`;
	document.getElementById('resumenCarrito').innerHTML = resumen;
}

function calcularDescuento(total) {
	if(!usuario) return 0;
	if(usuario.esDuoc && usuario.esCumple) return total; // torta gratis en cumpleaños
	if(usuario.edad >= 50) return total * 0.5;
	if(usuario.codigo === 'FELICES50') return total * 0.1;
	return 0;
}

function registrarUsuario(e) {
	e.preventDefault();
	const form = e.target;
	const nombre = form.nombre.value;
	const correo = form.correo.value;
	const edad = parseInt(form.edad.value);
	const codigo = form.codigo.value.trim();
	let esDuoc = correo.endsWith('@duocuc.cl');
	let hoy = new Date();
	let esCumple = false;
	// Simulación: si el día de hoy es el cumpleaños
	esCumple = hoy.getDate() === 5 && hoy.getMonth() + 1 === 9; // 5 de septiembre
	usuario = {nombre, correo, edad, codigo, esDuoc, esCumple};
	let mensaje = 'Registro exitoso.';
	if(esDuoc && esCumple) mensaje += ' ¡Torta gratis por tu cumpleaños!';
	else if(edad >= 50) mensaje += ' Descuento del 50% aplicado.';
	else if(codigo === 'FELICES50') mensaje += ' Descuento del 10% aplicado.';
	document.getElementById('mensajeRegistro').innerText = mensaje;
}

function confirmarPedido() {
	if(carrito.length === 0) {
		alert('El carrito está vacío.');
		return;
	}
	alert('Pedido confirmado. ¡Gracias por tu compra!');
	carrito = [];
	renderCarrito();
}

function compartirRedes() {
	alert('¡Comparte tu torta en redes sociales!');
}

// Inicializar catálogo al cargar
document.addEventListener('DOMContentLoaded', () => {
	mostrarSeccion('catalogo');
});
