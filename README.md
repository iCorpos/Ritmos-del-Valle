# Ritmos del Valle

Proyecto académico del Caso de estudio B. La taquilla simula la venta de
boletas y el registro del medio de pago.

## Iniciar el proyecto

Con Node.js y npm instalados, ejecutar `npm ci` y luego `npm start`.
Abrir http://127.0.0.1:8080. El usuario del caso es **Operario** y su
contraseña es **Caliventas**.

## Prueba automática del login

Ejecutar `npx playwright install chromium` una vez y después `npm test`.
Playwright inicia el servidor para las pruebas.

## Estructura y alcance

- `public/` contiene el HTML, el CSS, los módulos JavaScript y las imágenes.
- `tests/` contiene los casos de login válido e inválido.
- Node sirve la aplicación con `http-server`.
- El acumulado por cédula y el aforo disponible se conservan en el navegador
  después de recargar o cerrar sesión. La demostración usa un perfil de
  navegador y cédulas ficticias.
- Los aforos se redujeron para poder demostrar el agotamiento. Los precios
  son de referencia y las imágenes son ilustrativas.

## Fuentes de la cartelera

- [Concierto de Navidad](https://www.tuboleta.com/es/eventos/concierto-de-temporada-concierto-de-navidad)
- [Más Íntimo, Más Privado y Cali Vive el Flow](https://viveboletos.com/eventos/?ciudad=Cali&mes=2026-12)
- Fotografías ilustrativas de Unsplash ([uno](https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f), [dos](https://images.unsplash.com/photo-1514525253161-7a46d19cd819), [tres](https://images.unsplash.com/photo-1501386761578-eac5c94b800a)).
