# KryptoPass en Android

Android es un igual de Desktop, no un simple cliente: tiene su propia identidad y bóveda y puede sincronizarse con tu equipo.

## Vincular el teléfono

1. En Desktop abre **Dispositivos**: si no hay ninguno vinculado, muestra el código QR.
2. En Android abre **Dispositivos** y pulsa **Escanear QR**.
3. Compara los siete emojis y sus nombres en las dos pantallas y confirma solo si coinciden.
4. En Desktop pulsa **Enviar y sincronizar**. La clave principal ya está elegida; GnuPG pide su contraseña para exportarla.
5. En el teléfono escribe la contraseña de la clave y confirma con tu huella. Eso guarda la clave y activa Sync.

Después de vincularlos, la conexión se recupera sola por la red local o por Internet sin repetir el QR.

## Sincronización

Sync se activa al enviar la clave y se cambia después en la página de cada dispositivo, donde eliges qué claves sincronizar. Solo se envían los elementos cifrados para esas claves; el teléfono los abre cuando tiene la clave privada correspondiente.

## Aprobar desde el teléfono

Cuando GnuPG pide tu clave en el escritorio, la petición también puede aparecer en el teléfono con la misma información sobre quién la pide y para qué. Vale la primera respuesta, en el escritorio o en el móvil.

## Transferir una clave privada

Puedes enviar una clave privada de tu identidad OpenPGP al teléfono después de confirmarlo en ambos lados. La clave se exporta protegida por su frase de contraseña y se guarda en un almacén que no se sobrescribe.

> [!WARNING]
> El emparejamiento, Sync y la transferencia de claves están en pruebas y pendientes de una revisión de seguridad independiente.
