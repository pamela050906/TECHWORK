# Sistema de Autenticación y Logout - Documentación

## Resumen de Implementación

He implementado un sistema completo de autenticación y logout que funciona en todas las páginas del sitio. El sistema incluye:

### Características Principales:

1. **Autenticación por Roles**: Admin, Estudiante, Profesor
2. **Logout Funcional**: Botón presente en todas las páginas
3. **Persistencia de Sesión**: Usando localStorage
4. **Navegación Inteligente**: Redirección automática según rol
5. **Protección de Páginas**: Acceso restringido según autenticación
6. **Integración con Carrito**: Limpieza automática al cerrar sesión

## Usuarios de Prueba

### Credenciales Disponibles:

| Rol | Email | Contraseña |
|-----|-------|------------|
| Admin | admin@gmail.com | 1234 |
| Estudiante | estudiante@gmail.com | estudiante123 |
| Profesor | profesor@gmail.com | Profe0sito |

## Funcionamiento del Sistema

### 1. **Inicio de Sesión**
- El usuario ingresa sus credenciales en `login.html`
- El sistema valida contra la lista de usuarios predefinidos
- Si las credenciales son correctas, se guarda la sesión en localStorage
- Se redirige automáticamente según el rol del usuario

### 2. **Navegación por Roles**
- **Admin**: Acceso a `admin.html`
- **Estudiante**: Acceso a `perfil.html`
- **Profesor**: Acceso a `profesor.html`

### 3. **Logout**
- Botón "Cerrar Sesión" presente en todas las páginas
- Limpia automáticamente:
  - Datos de sesión del usuario
  - Carrito de compras
  - Total de pago
- Muestra confirmación al usuario
- Redirige a `login.html`

### 4. **Protección de Páginas**
- Las páginas protegidas (`admin.html`, `profesor.html`, `perfil.html`) requieren autenticación
- Si un usuario no autenticado intenta acceder, se redirige a `login.html`
- Si un usuario autenticado accede a `login.html`, se redirige a su página correspondiente

## Estructura del Navbar

### Elementos Dinámicos:
- **Panel Admin**: Visible solo para administradores
- **Mi Perfil**: Visible para todos los usuarios logueados
- **Panel Prof**: Visible solo para profesores
- **Botón Cerrar Sesión**: Visible cuando hay sesión activa
- **Botón Iniciar Sesión**: Visible cuando no hay sesión activa

### Elementos Estáticos:
- Logo y marca
- Enlaces de navegación (Inicio, Cursos, Blog, Contacto)
- Carrito de compras

## Archivos Modificados

### Páginas HTML Actualizadas:
1. **`index.html`** - Navbar completo con botones de sesión
2. **`cursos.html`** - Navbar completo con botones de sesión
3. **`contacto.html`** - Navbar completo con botones de sesión
4. **`perfil.html`** - Navbar estandarizado con botones de sesión
5. **`metodopago.html`** - Agregado navbar completo
6. **`tarjeta.html`** - Agregado navbar completo
7. **`registro.html`** - Agregado navbar completo

### Páginas Sin Navbar (Páginas Específicas):
- **`login.html`** - Página de autenticación (sin navbar)
- **`admin.html`** - Panel de administrador (sin navbar)
- **`profesor.html`** - Panel de profesor (sin navbar)

### Archivos JavaScript:
1. **`js/auth.js`** - Sistema de autenticación mejorado
2. **`js/tilina_script.js`** - Integración con carrito

## Cómo Probar el Sistema

### 1. **Probar Login:**
1. Abrir `login.html`
2. Usar cualquiera de las credenciales de prueba
3. Verificar redirección automática según rol

### 2. **Probar Logout:**
1. Iniciar sesión con cualquier usuario
2. Navegar a cualquier página del sitio
3. Hacer clic en "Cerrar Sesión"
4. Verificar que se muestre el mensaje de confirmación
5. Verificar redirección a `login.html`

### 3. **Probar Protección de Páginas:**
1. Sin iniciar sesión, intentar acceder a:
   - `admin.html` → Debe redirigir a `login.html`
   - `profesor.html` → Debe redirigir a `login.html`
   - `perfil.html` → Debe redirigir a `login.html`

### 4. **Probar Navegación por Roles:**
1. Iniciar sesión como admin → Debe ir a `admin.html`
2. Iniciar sesión como estudiante → Debe ir a `perfil.html`
3. Iniciar sesión como profesor → Debe ir a `profesor.html`

### 5. **Probar Integración con Carrito:**
1. Iniciar sesión
2. Agregar cursos al carrito
3. Cerrar sesión
4. Verificar que el carrito se limpie automáticamente

## Funciones JavaScript Principales

### `cerrarSesion()`
- Limpia localStorage (sesión y carrito)
- Muestra confirmación
- Redirige a login

### `actualizarNavbar()`
- Actualiza la visibilidad de elementos según el estado de sesión
- Configura botones de login/logout
- Muestra/oculta elementos según rol

### `verificarSesion()`
- Verifica si hay sesión activa
- Protege páginas según autenticación
- Redirige según corresponda

### `redirigirSegunRol()`
- Redirige usuarios a sus páginas correspondientes según rol

## Notas Importantes

1. **Persistencia**: La sesión persiste hasta que el usuario cierre sesión o cierre el navegador
2. **Seguridad**: Este es un sistema de demostración. En producción se requeriría autenticación del lado del servidor
3. **Carrito**: Se integra completamente con el sistema de autenticación
4. **Responsive**: El navbar funciona correctamente en dispositivos móviles
5. **Consistencia**: Todas las páginas tienen el mismo navbar con funcionalidad completa

## Credenciales de Prueba Resumen

```
Admin: admin@gmail.com / 1234
Estudiante: estudiante@gmail.com / estudiante123
Profesor: profesor@gmail.com / Profe0sito
```

El sistema está completamente funcional y listo para usar. Todos los usuarios pueden iniciar sesión, navegar según su rol, y cerrar sesión desde cualquier página del sitio.
