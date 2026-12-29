# CubaConfiesa

**Creado por Glich.** Aplicación web instalable (PWA) con identidad visual cubana.

## Funciones de la versión actual
- Navegación: Inicio, Mensajes, Premium y Perfil.
- Enlace de perfil de demostración.
- Vista previa del futuro registro con número cubano (+53) y nombre de usuario.
- Pantalla Premium propuesta: 200 CUP por 10 días. Número mostrado: +53 55338519.
- Avisos de privacidad, pagos y funciones aún no disponibles.
- Manifiesto PWA, icono y caché básica para abrir la interfaz previamente cargada sin conexión.

## Diseño previsto para cuentas y Premium
1. El usuario creará una cuenta con un nombre de usuario y un número cubano.
2. El número deberá verificarse mediante un proceso seguro de titularidad; no se debe publicar ni mostrar a otros usuarios.
3. Una recarga solo podrá asociarse a esa cuenta si existe confirmación fiable del operador o un mecanismo de verificación independiente.
4. Premium se activará en el servidor solo después de confirmar la operación y se registrará la fecha de vencimiento.

## SMS y seguridad
- **No hay lectura de SMS en esta PWA.** Una web instalable no tiene acceso general a los SMS del teléfono.
- No existe una API oficial de confirmación de recargas conectada en este proyecto.
- No se debe conceder acceso general a los SMS ni confiar solo en el texto de un mensaje, porque puede ser falso, reenviado o no corresponder a la transacción.
- Si en el futuro se evalúa una app Android nativa, el acceso tendría que ser opcional, limitado a un flujo de verificación claramente explicado y sin recopilar otros mensajes; aun así, el SMS no sustituye la confirmación independiente del operador.
- No se activa Premium automáticamente por SMS, OCR ni capturas de pantalla.

## Limitaciones actuales
- El formulario de mensajes es una vista previa: los mensajes no se envían ni se reciben entre usuarios.
- El registro mostrado es una vista previa: no crea cuentas ni guarda números.
- No hay backend, base de datos, autenticación, pagos ni moderación real.
- La caché offline permite abrir la interfaz previamente cargada; las funciones en línea requieren internet.

## Instalar en Android
Abre la URL HTTPS de GitHub Pages en Chrome y, si aparece la opción, selecciona **Instalar aplicación** o **Añadir a pantalla de inicio**.

Antes de producción se necesita un backend seguro, autenticación, protección de datos, moderación, políticas de privacidad y un método legítimo de verificación de pagos administrado con supervisión adulta. No guardes secretos ni credenciales en este repositorio público.
