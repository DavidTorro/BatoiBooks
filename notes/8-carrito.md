# 8. Carrito de la compra

Vamos a implementar lo que nos falta de carrito de la compra.

Para ello añadiremos a nuestra página un nuevo elemento del menú ('Carrito') y un nuevo DIV#cart donde mostraremos los libros del carrito igual que hacemos con los libros de la aplicación pero con un único botón para eliminar el libro del carrito.

Debajo habrán 2 botones:

- Realizar la compra: lo que debería hacer es una petición a la API pasándole el carrito para que la API se encargará del pago y de poner los libros como vendidos. En lugar de eso simplemente mostraremos un alert informando al usuario de que se ha realizado la compra y vaciaremos el carrito
- Vaciar carrito: tras pedir confirmación al usuario vacía el carrito

El carro de la compra no se almacenará en la base de datos sino en el ***LocalStorage*** del navegador, pero si tenemos el carrito con libros cuando cerramos la aplicación al abrirla queremos que continúen estando allí.
