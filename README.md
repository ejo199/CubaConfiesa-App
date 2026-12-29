# SOS

**Creado por Glich.** SOS continúa el proyecto CubaConfiesa conservando su backend y sus funciones, con identidad visual roja.

## Funciones conectadas

- Registro e inicio de sesión con correo y contraseña mediante Supabase Auth.
- Perfil con nombre de usuario y enlace personal.
- Envío de mensajes anónimos desde el enlace público, sin exigir cuenta al remitente.
- Bandeja privada de mensajes, actualización en tiempo real y avisos del navegador cuando el dispositivo los permite.
- Compartir un mensaje como imagen.
- Reportar mensajes y retirarlos de la bandeja.
- Cola administrativa de reportes: revisar, cerrar o retirar un mensaje.
- Panel administrativo con estadísticas y revisión de pedidos Premium.
- PWA instalable y aplicación Android WebView con recursos empaquetados.

## Backend

El backend existente de CubaConfiesa se conserva. El proyecto Supabase contiene perfiles, mensajes, reportes, bloqueos, pedidos Premium y límites de envío; las tablas expuestas tienen Row Level Security activado. Las funciones de servidor validan la sesión o limitan el envío anónimo.

La función `admin-moderation` requiere una sesión válida y comprueba el rol de administrador en el servidor. El acceso a `is_admin_user` se limita al rol de servicio; el cliente no puede consultar qué cuentas son administradoras.

## Seguridad y límites

- Los mensajes anónimos no revelan la identidad del remitente al destinatario. El servidor aplica límites de frecuencia, pero el sistema aún requiere pruebas de abuso y moderación operativa antes de abrirlo al público.
- Los reportes quedan en una cola administrativa. El administrador debe revisarlos con regularidad.
- No se leen los SMS del teléfono. Android solo recibe texto que el usuario comparte manualmente con SOS.
- Un SMS o una captura no confirma por sí solo un pago. La activación Premium requiere revisión humana independiente; no existe conexión oficial de confirmación de recargas.
- Las funciones en línea necesitan Internet. La interfaz local puede abrirse sin conexión, pero no puede registrar, enviar ni sincronizar mensajes offline.
- No se deben publicar claves privadas ni la clave `service_role` en el cliente. La clave publicable incluida en la web está diseñada para uso público y depende de RLS y de las funciones seguras.

## Android y compilación

- Android usa WebViewAssetLoader para servir los archivos empaquetados mediante un origen HTTPS local, evitando el origen opaco de `file://`.
- El workflow de GitHub Actions compila la APK desde `main` y `sos/rebrand`.
- La publicación de la APK se realiza en el release `sos-android-latest` como `SOS.apk`.
- La compilación correcta no sustituye las pruebas funcionales en dispositivos reales.

## Antes de publicar

1. Ejecutar la compilación Android y comprobar que el APK se instala y abre.
2. Probar registro, inicio/cierre de sesión, recuperación de contraseña y enlace personal.
3. Probar envío anónimo, recepción, actualización de bandeja, reporte y retirada de mensajes.
4. Probar que una cuenta normal no puede entrar al panel de administración y que solo las cuentas autorizadas pueden moderar.
5. Revisar la configuración de correo de Supabase, dominios de redirección y protección contra contraseñas filtradas.
6. Confirmar la URL pública de GitHub Pages y probarla desde otro dispositivo.
7. Definir política de privacidad, edad mínima, canal de soporte y supervisión de moderación antes de aceptar usuarios reales.

**Estado:** implementación en revisión. No anunciar SOS como lista para producción hasta que las pruebas anteriores terminen correctamente.
