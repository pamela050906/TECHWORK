// Datos mock para simular la base de datos
const mockData = {
    // Datos de alumnos
    alumnos: [
        {
            id: 1,
            nombre: 'Frida Sofia Escamilla Olguín',
            email: 'sofiaescamilla@gmail.com',
            cursos: ['Desarrollo UI/UX', 'Ciberseguridad'],
            profesores: ['María López', 'Julian Martínez']
        },
        {
            id: 2,
            nombre: 'Pamela Ruíz Velasco',
            email: 'pamelaruiz@gmail.com',
            cursos: ['Piensa como programador', 'Fundamentos de Bases de Datos con SQL'],
            profesores: ['Julian Martínez', 'Pedro Fernández']
        },
        {
            id: 3,
            nombre: 'Said Lozada Vivar',
            email: 'saidlozada@gmail.com',
            cursos: ['Inteligencia artificial para todos'],
            profesores: ['Oso Polar']
        },
        {
            id: 4,
            nombre: 'Rodrigo Retana Ramírez',
            email: 'rodrigorretana@gmail.com',
            cursos: ['Minijuegos con Python'],
            profesores: ['Pedro Gómez']
        },
        {
            id: 5,
            nombre: 'Ana García Mendoza',
            email: 'anagarcia@gmail.com',
            cursos: ['Desarrollo UI/UX', 'Piensa como programador'],
            profesores: ['María López', 'Julian Martínez']
        },
        {
            id: 6,
            nombre: 'Carlos Hernández Silva',
            email: 'carloshernandez@gmail.com',
            cursos: ['Ciberseguridad', 'Fundamentos de Bases de Datos con SQL'],
            profesores: ['Julian Martínez', 'Pedro Fernández']
        },
        {
            id: 7,
            nombre: 'María Elena Torres',
            email: 'mariatorres@gmail.com',
            cursos: ['Inteligencia artificial para todos', 'Minijuegos con Python'],
            profesores: ['Oso Polar', 'Pedro Gómez']
        },
        {
            id: 8,
            nombre: 'Luis Fernando Morales',
            email: 'luismorales@gmail.com',
            cursos: ['Desarrollo UI/UX', 'Ciberseguridad'],
            profesores: ['María López', 'Julian Martínez']
        },
        {
            id: 9,
            nombre: 'Carmen Rodríguez Vega',
            email: 'carmenrodriguez@gmail.com',
            cursos: ['Piensa como programador', 'Fundamentos de Bases de Datos con SQL'],
            profesores: ['Julian Martínez', 'Pedro Fernández']
        },
        {
            id: 10,
            nombre: 'Diego Alejandro Pérez',
            email: 'diegoperez@gmail.com',
            cursos: ['Inteligencia artificial para todos', 'Minijuegos con Python'],
            profesores: ['Oso Polar', 'Pedro Gómez']
        },
        {
            id: 11,
            nombre: 'Valentina Castro Luna',
            email: 'valentinacastro@gmail.com',
            cursos: ['Desarrollo UI/UX', 'Piensa como programador'],
            profesores: ['María López', 'Julian Martínez']
        },
        {
            id: 12,
            nombre: 'Roberto Jiménez Díaz',
            email: 'robertojimenez@gmail.com',
            cursos: ['Ciberseguridad', 'Fundamentos de Bases de Datos con SQL'],
            profesores: ['Julian Martínez', 'Pedro Fernández']
        },
        {
            id: 13,
            nombre: 'Isabella Moreno Ríos',
            email: 'isabellamoreno@gmail.com',
            cursos: ['Inteligencia artificial para todos', 'Desarrollo UI/UX'],
            profesores: ['Oso Polar', 'María López']
        },
        {
            id: 14,
            nombre: 'Miguel Ángel Sánchez',
            email: 'miguelsanchez@gmail.com',
            cursos: ['Minijuegos con Python', 'Piensa como programador'],
            profesores: ['Pedro Gómez', 'Julian Martínez']
        },
        {
            id: 15,
            nombre: 'Daniela Flores Ortiz',
            email: 'danielaflores@gmail.com',
            cursos: ['Fundamentos de Bases de Datos con SQL', 'Ciberseguridad'],
            profesores: ['Pedro Fernández', 'Julian Martínez']
        },
        {
            id: 16,
            nombre: 'Javier Eduardo López',
            email: 'javierlopez@gmail.com',
            cursos: ['Desarrollo UI/UX', 'Inteligencia artificial para todos'],
            profesores: ['María López', 'Oso Polar']
        }
    ],

    // Datos de profesores
    profesores: [
        {
            id: 1,
            nombre: 'Oso Polar',
            email: 'osopolar@gmail.com',
            cursos: ['Inteligencia artificial para todos'],
            totalAlumnos: 5,
            alumnos: ['Said Lozada Vivar', 'María Elena Torres', 'Diego Alejandro Pérez', 'Isabella Moreno Ríos', 'Javier Eduardo López']
        },
        {
            id: 2,
            nombre: 'Pedro Gómez',
            email: 'pedrogomez@gmail.com',
            cursos: ['Minijuegos con Python'],
            totalAlumnos: 5,
            alumnos: ['Rodrigo Retana Ramírez', 'María Elena Torres', 'Diego Alejandro Pérez', 'Miguel Ángel Sánchez']
        },
        {
            id: 3,
            nombre: 'María López',
            email: 'marialopez@gmail.com',
            cursos: ['Desarrollo UI/UX'],
            totalAlumnos: 6,
            alumnos: ['Frida Sofia Escamilla Olguín', 'Ana García Mendoza', 'Luis Fernando Morales', 'Valentina Castro Luna', 'Isabella Moreno Ríos', 'Javier Eduardo López']
        },
        {
            id: 4,
            nombre: 'Julian Martínez',
            email: 'julianmartinez@gmail.com',
            cursos: ['Piensa como programador', 'Ciberseguridad'],
            totalAlumnos: 10,
            alumnos: ['Frida Sofia Escamilla Olguín', 'Pamela Ruíz Velasco', 'Ana García Mendoza', 'Carlos Hernández Silva', 'Luis Fernando Morales', 'Carmen Rodríguez Vega', 'Valentina Castro Luna', 'Roberto Jiménez Díaz', 'Miguel Ángel Sánchez', 'Daniela Flores Ortiz']
        },
        {
            id: 5,
            nombre: 'Pedro Fernández',
            email: 'pedrofernandez@gmail.com',
            cursos: ['Fundamentos de Bases de Datos con SQL'],
            totalAlumnos: 6,
            alumnos: ['Pamela Ruíz Velasco', 'Carlos Hernández Silva', 'Carmen Rodríguez Vega', 'Roberto Jiménez Díaz', 'Daniela Flores Ortiz']
        }
    ],

    // Datos de cursos
    cursos: [
        {
            id: 1,
            nombre: 'Desarrollo UI/UX',
            descripcion: 'Aprende a diseñar interfaces de usuario atractivas y experiencias de usuario efectivas directamente desde tu editor de código. Este curso combina teoría del diseño con implementación práctica usando VS Code, extensiones para diseño y principios de usabilidad aplicables al desarrollo frontend.'
        },
        {
            id: 2,
            nombre: 'Ciberseguridad',
            descripcion: 'Introducción completa a la seguridad informática y protección de datos. Aprenderás los fundamentos de ciberseguridad, amenazas comunes y las mejores prácticas para proteger sistemas y datos personales y empresariales.'
        },
        {
            id: 3,
            nombre: 'Inteligencia artificial para todos',
            descripcion: 'Descubre los conceptos fundamentales de inteligencia artificial y machine learning de forma accesible y práctica. Aprenderás cómo funciona la IA, sus aplicaciones cotidianas y cómo utilizar herramientas básicas sin necesidad de conocimientos técnicos avanzados.'
        },
        {
            id: 4,
            nombre: 'Minijuegos con Python',
            descripcion: 'Aprende a programar de forma divertida creando minijuegos clásicos con Python. Desde juegos de consola simples hasta proyectos gráficos básicos con Pygame, este curso te guiará paso a paso en el desarrollo de juegos mientras aprendes fundamentos de programación.'
        },
        {
            id: 5,
            nombre: 'Fundamentos de Bases de Datos con SQL',
            descripcion: 'Domina los conceptos esenciales de las bases de datos relacionales y aprende a trabajar con SQL usando MySQL. Desde instalación y configuración hasta consultas complejas, este curso te proporcionará las habilidades fundamentales para interactuar con bases de datos en entornos profesionales.'
        },
        {
            id: 6,
            nombre: 'Piensa como programador',
            descripcion: 'Desarrolla el pensamiento lógico y algorítmico esencial para programar, sin enfocarte en un lenguaje específico. Aprenderás a descomponer problemas, diseñar soluciones eficientes y entender los conceptos fundamentales que todo programador utiliza, mediante ejercicios prácticos y ejemplos de la vida real.'
        }
    ]
};

// Función para obtener alumnos por profesor
function getAlumnosPorProfesor(profesorNombre) {
    return mockData.alumnos.filter(alumno => 
        alumno.profesores.includes(profesorNombre)
    );
}

// Función para obtener profesor por nombre
function getProfesorPorNombre(nombre) {
    return mockData.profesores.find(profesor => profesor.nombre === nombre);
}

// Función para obtener todos los alumnos
function getAllAlumnos() {
    return mockData.alumnos;
}

// Función para obtener todos los profesores
function getAllProfesores() {
    return mockData.profesores;
}

// Función para obtener todos los cursos
function getAllCursos() {
    return mockData.cursos;
}

// Exportar funciones para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        mockData,
        getAlumnosPorProfesor,
        getProfesorPorNombre,
        getAllAlumnos,
        getAllProfesores,
        getAllCursos
    };
}
