# KryptoPass en Android

Android es un igual de Desktop, no un simple cliente: tiene su propia identidad y bóveda y puede sincronizarse con tu equipo.

## Vincular el teléfono

1. En Desktop abre la invitación para vincular un dispositivo y muestra el código QR.
2. En Android elige **Vincular dispositivo** y escanea el QR.
3. Compara los siete emojis y sus nombres en las dos pantallas y confirma solo si coinciden.

Después de vincularlos, la conexión se recupera sola por la red local o por Internet sin repetir el QR.

## Sincronización

Activa Sync en el teléfono y elige qué claves sincronizar. Solo se envían los elementos cifrados para esas claves; el teléfono los abre cuando tiene la clave privada correspondiente.

## Aprobar desde el teléfono

Cuando GnuPG pide tu clave en el escritorio, la petición también puede aparecer en el teléfono con la misma información sobre quién la pide y para qué. Vale la primera respuesta, en el escritorio o en el móvil.

## Transferir una clave privada

Puedes enviar una clave privada de tu identidad OpenPGP al teléfono después de confirmarlo en ambos lados. La clave se exporta protegida por su frase de contraseña y se guarda en un almacén que no se sobrescribe.

> [!WARNING]
> El emparejamiento, Sync y la transferencia de claves están en pruebas y pendientes de una revisión de seguridad independiente.
