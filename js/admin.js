document.addEventListener("DOMContentLoaded", () => {
    // Verificar autenticación
    const usuario = JSON.parse(localStorage.getItem('usuarioLogueado'));
    
    if (!usuario || usuario.rol !== 'admin') {
        window.location.href = 'login.html';
        return;
    }
    
    // Cargar datos usando mock data
    cargarDatosConMock();
});

// Función para cargar datos usando mock data
function cargarDatosConMock() {
    const profesores = getAllProfesores();
    const alumnos = getAllAlumnos();
    
    console.log('Datos cargados desde mock data');
    console.log('Total profesores:', profesores.length);
    console.log('Total alumnos:', alumnos.length);
    
    // Verificar que las tablas existan y tengan los datos correctos
    verificarTablas();
}

// Función para verificar que las tablas tengan los datos correctos
function verificarTablas() {
    const tablaAlumnos = document.getElementById('tabla-alumnos');
    const tablaProfesores = document.getElementById('tabla-profesores');
    
    if (tablaAlumnos) {
        console.log('Tabla de alumnos encontrada');
    }
    
    if (tablaProfesores) {
        console.log('Tabla de profesores encontrada');
    }
}

// Función para cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('usuarioLogueado');
    window.location.href = 'login.html';
}

// Función para mostrar errores
function mostrarError(mensaje) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show';
    alertDiv.role = 'alert';
    alertDiv.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    const container = document.querySelector('.container');
    container.prepend(alertDiv);
}

// Función para obtener estadísticas de profesores
function obtenerEstadisticasProfesores() {
    const profesores = getAllProfesores();
    return profesores.map(profesor => ({
        nombre: profesor.nombre,
        totalAlumnos: profesor.totalAlumnos,
        cursos: profesor.cursos,
        alumnos: profesor.alumnos
    }));
}

// Función para obtener alumnos por profesor
function obtenerAlumnosPorProfesor(profesorNombre) {
    return getAlumnosPorProfesor(profesorNombre);
}