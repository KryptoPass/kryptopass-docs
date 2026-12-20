# Instalación

KryptoPass Desktop está pensado para KDE Plasma en Linux. Descarga la última versión desde [GitHub Releases](https://github.com/KryptoPass/KryptoPass/releases).

## Requisitos

- KDE Plasma 6 con Qt 6 y Kirigami.
- GnuPG y gpg-agent.
- Para compilar: Rust reciente, `just`, `bacon` y las dependencias de Qt/Kirigami que detalla `BUILD.md`.

## Compilar e instalar

Clona el repositorio y usa las recetas del proyecto:

```sh
git clone https://github.com/KryptoPass/KryptoPass.git
cd KryptoPass
just install
```

Para desarrollo, `just build` compila el binario de depuración, `just run` lo abre y `just verify` ejecuta las comprobaciones antes de enviar cambios.

Más detalles en [BUILD.md](https://github.com/KryptoPass/KryptoPass/blob/main/BUILD.md).
