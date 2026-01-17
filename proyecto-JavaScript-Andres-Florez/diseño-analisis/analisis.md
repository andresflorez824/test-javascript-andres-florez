# Análisis del Proyecto Las Pulgas

## 1. Decisiones de Diseño de Interfaz (interfaz)

La interfaz se diseñó para ser clara, funcional y fácil de usar. Las decisiones principales fueron:

- **Header fijo (sticky)**: Permite al usuario tener siempre visible la barra de búsqueda y el select de ordenamiento sin necesidad de volver al inicio de la página.  
- **Grid de productos**: Cada producto se muestra en una tarjeta con imagen, título, precio y botón de agregar al carrito. Esto facilita la visualización rápida de múltiples productos.  
- **Carrito lateral**: Se colocó en la derecha como sección sticky, para que el usuario pueda ver los productos seleccionados y el total sin perder el contexto de los productos.   
- **Responsividad**: El diseño se adapta a dispositivos móviles y tablets, reorganizando el grid y el carrito para mantener usabilidad en pantallas pequeñas.

Estas decisiones buscan un equilibrio entre simplicidad claridad y accesibilidad.

## 2. Experiencia de Usuario (main)

Se priorizó que el usuario pudiera interactuar con la aplicación de manera intuitiva:

- Los botones de **Agregar al carrito** están visibles y accesibles en cada producto.  
- El carrito se actualiza automáticamente al añadir o eliminar productos, mostrando siempre el total.  
- La barra de búsqueda permite localizar productos por nombre rápidamente.  
- Los selectores de ordenamiento facilitan encontrar productos según precio o nombre sin esfuerzo adicional.  
- La persistencia de datos mediante `localStorage` asegura que la experiencia del usuario se mantenga entre sesiones.

## 3. Estructura de Datos

El carrito se representa mediante una **estructura de datos en JavaScript** basada en un **arreglo de objetos**, donde cada objeto contiene la información del producto:

```js
cart = [
  {
    id: 1,
    title: "Fjallraven Backpack",
    price: 109.95,
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
  },
  ...
]
