document.addEventListener('DOMContentLoaded', () => {
    // Verificar autenticación
    const usuario = JSON.parse(localStorage.getItem('usuarioLogueado'));
    if (!usuario || usuario.rol !== 'profesor') {
        window.location.href = 'login.html';
        return;
    }

    // Obtener alumnos de Julián Martínez usando los datos mock
    const alumnosJulian = getAlumnosPorProfesor('Julian Martínez');
    // Obtener información del profesor Julián Martínez
    const profesorJulian = getProfesorPorNombre('Julian Martínez');
    
    // Función para cargar los alumnos en la tabla
    function cargarAlumnosJulian() {
        const tbody = document.querySelector('#tabla-alumnos-julian tbody');
        if (tbody) {
            tbody.innerHTML = ''; // Limpiar tabla
            
            alumnosJulian.forEach(alumno => {
                const tr = document.createElement('tr');
                
                // Determinar el curso y su clase CSS
                const cursoCiberseguridad = alumno.cursos.includes('Ciberseguridad');
                const cursoProgramador = alumno.cursos.includes('Piensa como programador');
                
                let cursoDisplay = '';
                if (cursoCiberseguridad && cursoProgramador) {
                    cursoDisplay = '<span class="badge bg-info">Ciberseguridad</span><br><span class="badge bg-warning">Piensa como programador</span>';
                } else if (cursoCiberseguridad) {
                    cursoDisplay = '<span class="badge bg-info">Ciberseguridad</span>';
                } else if (cursoProgramador) {
                    cursoDisplay = '<span class="badge bg-warning">Piensa como programador</span>';
                }
                
                tr.innerHTML = `
                    <td>${cursoDisplay}</td>
                    <td>${alumno.nombre}</td>
                    <td>${alumno.email}</td>
                    <td><span class="badge bg-success">Activo</span></td>
                `;
                tbody.appendChild(tr);
            });
        }
    }

    // Función para actualizar estadísticas
    function actualizarEstadisticas() {
        const totalAlumnos = alumnosJulian.length;
        // Obtener el número de cursos que imparte Julián Martínez
        const cursosImpartidos = profesorJulian ? profesorJulian.cursos.length : 2;
        
        // Actualizar contadores si existen
        const totalElement = document.querySelector('.card.bg-primary .display-4');
        const cursosElement = document.querySelector('.card.bg-success .display-4');
        
        if (totalElement) totalElement.textContent = totalAlumnos;
        if (cursosElement) cursosElement.textContent = cursosImpartidos;
    }

    // Inicializar la página
    cargarAlumnosJulian();
    actualizarEstadisticas();
});

// Función para cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('usuarioLogueado');
    window.location.href = 'login.html';
}
