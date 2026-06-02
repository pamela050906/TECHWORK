// Cambia el color del navbar cuando se hace scroll
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Definimos una clase llamada AnimacionFlotante
class AnimacionFlotante {
  // El constructor recibe el ID del elemento HTML que queremos animar
  constructor(elementId) {
    // Guardamos el elemento en una propiedad para usarlo después
    this.element = document.getElementById(elementId);

    // Empezamos en la posición vertical 0 (sin desplazamiento)
    this.posicion = 0;

    // La dirección indica si va hacia arriba (1) o hacia abajo (-1)
    this.direccion = -1;

    // Llamamos al método que hace la animación
    this.iniciar();
  }

  // Método que se encarga de hacer que la imagen se mueva
  iniciar() {
    // Usamos setInterval para repetir esta función cada 30 milisegundos
    setInterval(() => {
      // Cambiamos la posición sumando o restando 1, según la dirección
      this.posicion += this.direccion;

      // Si la posición supera los 15 píxeles o baja de -15, cambiamos de dirección
      if (this.posicion > 5 || this.posicion < -5) {
        this.direccion *= -1; // Invierte la dirección
      }

      // Usamos CSS transform para mover la imagen hacia arriba o abajo
      this.element.style.transform = `translateY(${this.posicion}px)`;
    }, 60); // Esto se repite cada 70 milisegundos
  }
}

// Creamos una instancia de la clase para iniciar la animación en la imagen con ID "imagenFlotante"
new AnimacionFlotante("imagenFlotante");

// Sistema de carrito unificado
document.addEventListener('DOMContentLoaded', () => {
  // Lista de cursos y sus precios (centralizada)
  const cursos = {
    'Desarrollo UI/UX': 899,
    'Ciberseguridad': 2899,
    'Inteligencia artificial para todos': 1150,
    'Minijuegos con Python': 399,
    'Fundamentos de Bases de Datos con SQL': 799,
    'Piensa como programador': 199
  };

  // Cargar carrito desde localStorage
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  let total = 0;

  // Elementos del DOM
  const contador = document.getElementById('contador');
  const carritoLista = document.getElementById('carrito-lista');
  const carritoItems = document.getElementById('carrito-items');
  const btnCarrito = document.getElementById('btn-carrito');
  const btnPago = document.getElementById('btn-pago');
  const btnLimpiarCarrito = document.getElementById('btn-limpiar-carrito');

  // Función para guardar carrito en localStorage
  function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }

  // Función para actualizar el carrito visualmente
  function actualizarCarrito() {
    if (!carritoItems) return;
    
    carritoItems.innerHTML = '';
    total = 0;

    carrito.forEach(item => {
      const li = document.createElement('li');
      li.className = 'd-flex justify-content-between align-items-center mb-2';
      
      const itemText = document.createElement('span');
      itemText.textContent = `${item.nombre} - $${item.precio}.00 MXN`;
      
      const removeBtn = document.createElement('button');
      removeBtn.className = 'btn btn-sm btn-outline-danger ms-2';
      removeBtn.innerHTML = '<i class="bi bi-trash"></i>';
      removeBtn.onclick = () => removerDelCarrito(item.nombre);
      
      li.appendChild(itemText);
      li.appendChild(removeBtn);
      carritoItems.appendChild(li);
      total += item.precio;
    });

    // Mostrar total
    if (carrito.length > 0) {
      const totalLi = document.createElement('li');
      totalLi.className = 'fw-bold mt-2 border-top pt-2';
      totalLi.textContent = `Total: $${total}.00 MXN`;
      carritoItems.appendChild(totalLi);
      if (btnPago) btnPago.style.display = 'block';
      if (btnLimpiarCarrito) btnLimpiarCarrito.style.display = 'block';
    } else {
      if (btnPago) btnPago.style.display = 'none';
      if (btnLimpiarCarrito) btnLimpiarCarrito.style.display = 'none';
    }

    if (contador) contador.textContent = carrito.length;
    
    // Guardar en localStorage
    guardarCarrito();
  }

  // Función global para agregar al carrito
  window.agregarAlCarrito = function(nombreCurso) {
    if (cursos[nombreCurso]) {
      // Verificar si el curso ya está en el carrito
      const cursoExistente = carrito.find(item => item.nombre === nombreCurso);
      if (!cursoExistente) {
        carrito.push({ nombre: nombreCurso, precio: cursos[nombreCurso] });
        actualizarCarrito();
        alert(`"${nombreCurso}" se agregó al carrito.`);
      } else {
        alert(`El curso "${nombreCurso}" ya está en el carrito.`);
      }
    }
  };

  // Función para remover del carrito
  window.removerDelCarrito = function(nombreCurso) {
    carrito = carrito.filter(item => item.nombre !== nombreCurso);
    actualizarCarrito();
  };

  // Función para limpiar todo el carrito
  window.limpiarCarrito = function() {
    if (confirm('¿Estás seguro de que quieres limpiar todo el carrito?')) {
      carrito = [];
      actualizarCarrito();
      alert('Carrito limpiado');
    }
  };

  // Event listeners
  if (btnCarrito) {
    btnCarrito.addEventListener('click', () => {
      carritoLista.classList.toggle('show');
    });
  }

  // Cerrar carrito al hacer clic fuera
  document.addEventListener('click', function (event) {
    if (carritoLista && btnCarrito) {
      if (!carritoLista.contains(event.target) && !btnCarrito.contains(event.target)) {
        carritoLista.classList.remove('show');
      }
    }
  });

  // Event listener para el botón de pago
  if (btnPago) {
    btnPago.addEventListener('click', function () {
      localStorage.setItem('totalPagar', total);
      window.location.href = 'metodopago.html';
    });
  }

  // Event listener para el botón de limpiar carrito
  if (btnLimpiarCarrito) {
    btnLimpiarCarrito.addEventListener('click', limpiarCarrito);
  }

  // Inicializar carrito al cargar la página
  actualizarCarrito();
});
