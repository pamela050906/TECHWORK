# Carrito de Compras - Documentación

## Resumen de Cambios Realizados

He corregido y mejorado el funcionamiento del carrito de compras en tu aplicación. Los principales problemas que se solucionaron fueron:

### Problemas Identificados:
1. **Implementaciones duplicadas**: Había código del carrito en múltiples archivos con diferentes lógicas
2. **Falta de persistencia**: El carrito se perdía al navegar entre páginas
3. **Inconsistencia en precios**: Los precios estaban definidos en diferentes lugares
4. **Falta de sincronización**: El carrito no se actualizaba correctamente entre páginas

### Soluciones Implementadas:

#### 1. **Sistema Unificado** (`js/tilina_script.js`)
- Centralización de toda la lógica del carrito en un solo archivo
- Lista de precios unificada y consistente
- Persistencia en localStorage
- Funciones globales para agregar y remover items

#### 2. **Persistencia de Datos**
- El carrito se guarda automáticamente en localStorage
- Los datos persisten entre navegaciones
- Se carga automáticamente al iniciar cualquier página

#### 3. **Funcionalidades Mejoradas**
- **Agregar al carrito**: Verifica duplicados antes de agregar
- **Remover items**: Botón de eliminar en cada item del carrito
- **Limpiar carrito**: Botón para vaciar todo el carrito
- **Cálculo automático**: El total se calcula y actualiza automáticamente
- **Validaciones**: Previene agregar el mismo curso múltiples veces

#### 4. **Interfaz Mejorada**
- Diseño consistente con el tema de la aplicación
- Botones de eliminar individuales
- Botón para limpiar todo el carrito
- Animaciones y efectos visuales
- Responsive design

#### 5. **Integración con Pago**
- El total se pasa correctamente a la página de pago
- Limpieza automática del carrito después del pago
- Redirección apropiada

## Cómo Usar el Carrito

### Para Usuarios:
1. **Agregar cursos**: Haz clic en "Agregar al carrito" en cualquier curso
2. **Ver carrito**: Haz clic en el ícono del carrito en la navbar
3. **Remover items**: Haz clic en el botón de eliminar (🗑️) junto a cada curso
4. **Limpiar todo**: Haz clic en "Limpiar carrito" para vaciar todo
5. **Proceder al pago**: Haz clic en "Realizar pago" cuando estés listo

### Para Desarrolladores:

#### Agregar un nuevo curso al carrito:
```javascript
// En cualquier botón de "Agregar al carrito"
onclick="agregarAlCarrito('Nombre del Curso')"
```

#### Agregar un nuevo curso a la lista de precios:
```javascript
// En js/tilina_script.js, agregar a la lista de cursos
const cursos = {
    'Nombre del Curso': precio,
    // ... otros cursos
};
```

#### Funciones disponibles:
- `agregarAlCarrito(nombreCurso)`: Agrega un curso al carrito
- `removerDelCarrito(nombreCurso)`: Remueve un curso específico
- `limpiarCarrito()`: Vacía todo el carrito

## Archivos Modificados:

1. **`js/tilina_script.js`** - Lógica principal del carrito
2. **`css/styles.css`** - Estilos del carrito
3. **`cursos.html`** - Eliminación de código duplicado
4. **`perfil.html`** - Eliminación de código duplicado
5. **`js/perfil.js`** - Eliminación de código duplicado
6. **`metodopago.html`** - Mejoras en la página de pago
7. **Todas las páginas HTML** - Agregado botón "Limpiar carrito"

## Archivos Nuevos:

1. **`test-carrito.html`** - Página de prueba del carrito
2. **`CARRITO_README.md`** - Esta documentación

## Pruebas:

Para probar el carrito:
1. Abre `test-carrito.html` en tu navegador
2. Agrega algunos cursos al carrito
3. Navega entre páginas para verificar la persistencia
4. Prueba las funciones de eliminar y limpiar
5. Verifica que el total se calcule correctamente

## Notas Importantes:

- El carrito funciona en todas las páginas que incluyan `tilina_script.js`
- Los datos se guardan en localStorage del navegador
- El carrito se limpia automáticamente después del pago
- Los precios están centralizados en `tilina_script.js`

## Precios Actuales:

- Desarrollo UI/UX: $899.00 MXN
- Ciberseguridad: $2899.00 MXN
- Inteligencia artificial para todos: $1150.00 MXN
- Minijuegos con Python: $399.00 MXN
- Fundamentos de Bases de Datos con SQL: $799.00 MXN
- Piensa como programador: $199.00 MXN
