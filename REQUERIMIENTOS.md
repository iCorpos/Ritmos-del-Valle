# Requerimientos del Caso B

## RF-01 · Acceso de operario
**Categoría:** Funcional.
**Aceptación:** Operario y Caliventas abren la taquilla. Si los datos no coinciden, se muestra un aviso y permanece el login.

## RF-02 · Consultar la cartelera
**Categoría:** Funcional.
**Aceptación:** Eventos muestra tres conciertos próximos con fotos y precios. El carrusel avanza automáticamente y permite moverse manualmente.

## RF-03 · Registrar y confirmar una compra
**Categoría:** Funcional.
**Aceptación:** Con nombre, apellido, cédula, concierto y cantidad válidos, se genera el comprobante y se habilitan débito, crédito y punto físico. Una compra en cero no consume aforo.

## RF-04 · Salir de la taquilla
**Categoría:** Funcional.
**Aceptación:** Cerrar sesión devuelve al login. Abrir la URL de taquilla sin una sesión activa también devuelve al login.

## RD-01 · Limitar ventas por cédula y aforo
**Categoría:** Dominio.
**Aceptación:** Una misma cédula puede comprar una boleta y luego dos, pero la cuarta se bloquea incluso después de recargar. Al confirmarse la compra se reduce el aforo del evento. Una venta que excede el aforo se rechaza.

## RNF-01 · Separar responsabilidades y automatizar el login
**Categoría:** No funcional.
**Aceptación:** HTML, CSS y JavaScript están separados, el proyecto se sirve con Node y las pruebas de login están en la carpeta tests.

## RI-01 · Organizar la taquilla y su comprobante
**Categoría:** Interfaz.
**Aceptación:** Eventos, Comprar boletas y Cerrar sesión están arriba. El comprobante está reunido en un marco blanco y el selector de pago permanece deshabilitado hasta registrar una compra válida.
