# Cómo protege tus datos

KryptoPass está diseñado para que tus secretos no dependan de un servidor del proyecto.

## Cifrado OpenPGP

Cada elemento se cifra con tu propia clave OpenPGP antes de guardarse. La clave privada se queda en tu llavero de GnuPG; KryptoPass no la guarda ni la envía a ninguna nube. Sin cuentas ni suscripciones.

## Qué queda en claro en el disco

Para poder listar y buscar, el índice local guarda el título, la carpeta, la plantilla y las huellas de los destinatarios de cada elemento. El usuario, la contraseña, las notas y el resto del contenido nunca se guardan en claro.

## Aprobaciones

Cuando un programa pide usar tu clave (por ejemplo, Git al firmar un commit o SSH al conectarse a un servidor), gpg-agent lanza el pinentry de KryptoPass. La ventana muestra quién lo pide y para qué, y puedes aprobarlo en el escritorio o en tu teléfono vinculado. El pinentry del sistema queda como respaldo si la app no está disponible.

## Copias y revocación

Puedes exportar una copia cifrada de la bóveda y preparar un certificado de revocación de tu clave. Las operaciones irreversibles avisan y no se permiten si no tienes una copia de la clave de la bóveda.

## Estado de las funciones conectadas

La sincronización, el emparejamiento con Android y la transferencia de claves están en pruebas y aún no tienen una revisión de seguridad independiente. No son necesarios para usar la bóveda en un solo equipo.
