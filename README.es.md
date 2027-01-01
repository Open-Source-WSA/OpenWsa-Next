<div align="center">

<img src="docs/assets/openwsa-logo.png" width="128" height="128" alt="OpenWsa Next logo" />

# OpenWsa Next

**Subsistema Android 15 de código abierto para Windows 11**  
Continuación mantenida por la comunidad del proyecto OpenWsa.

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Auto-8A2BE2.svg)](#)
[![Status](https://img.shields.io/badge/Status-Active-2ea44f.svg)](https://github.com/Open-Source-WSA/OpenWsa-Next/pulls)

**Idiomas:** [English](README.md) · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · **Español**

</div>

---

## Descripción general

**OpenWsa Next** te permite ejecutar aplicaciones Android en un PC con Windows 11 en ventanas de escritorio normales y redimensionables, junto a tus aplicaciones de Windows.

Técnicamente, es un subsistema **Android 15 QPR2 (API 35)** independiente y de código abierto para **Windows 11 x64**. Ejecuta Android en una máquina virtual ligera basada en Hyper-V y presenta las aplicaciones Android como ventanas nativas del escritorio de Windows.

**¿Eres nuevo?** Lee la [guía en lenguaje sencillo](docs/START_HERE.md): explica qué es OpenWsa Next, qué descarga elegir, las tareas diarias, la seguridad y los términos comunes sin dar por hecho que eres desarrollador.

El proyecto combina:

- Una pila de host **C++20 / WinUI 3** creada desde cero
- Gestión directa de máquinas virtuales mediante **Hyper-V HCS**
- Un kernel invitado **Linux 6.6 LTS**
- Renderizado multi-GPU sin copia mediante Direct3D 11, ANGLE y Vulkan
- Bootloader, recuperación y `fastbootd` integrados
- Integración profunda con Windows 11 para entrada, audio, pantallas, almacenamiento, notificaciones, biometría y portapapeles

OpenWsa Next está desarrollado y mantenido por **[ITS Engineer](https://github.com/itsengineer)** dentro de la organización **[Open-Source-WSA](https://github.com/Open-Source-WSA)**.

## Características principales

- **Cambio de tamaño fluido en tiempo real** — las pantallas por aplicación se crean al tamaño máximo del monitor y se recortan con DirectComposition, por lo que cambiar el tamaño no conecta/desconecta pantallas ni reinicia la actividad Android. Android Freeform reorganiza el contenido en vivo.
- **Selección de múltiples GPU** — elige Alto rendimiento (dGPU), Ahorro de energía (iGPU) o una GPU concreta. El renderizado usa una ruta sin copia con identificadores NT de WDDM 2.0+ entre D3D11, ANGLE y Vulkan.
- **Ciclo de vida flexible de la VM** — *Según necesidad* (apagado automático en reposo), *Parcialmente en ejecución* (pausa de HCS con reanudación instantánea) y *Continua*.
- **Interfaz multiidioma** — ocho idiomas (English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español) más **Seguir a Windows**, con sincronización de la configuración regional de Android en el primer arranque.
- **Bootloader, recuperación AOSP y `fastbootd` integrados** — flashea `boot.img`, restaura una copia de seguridad o instala complementos desde la interfaz gráfica, `fastboot` o ADB sideload.
- **Integración con Windows**
  - Widget de escritorio, App Box y lanzador flotante lateral con instalación de APK al arrastrar
  - Carpeta compartida VirtioFS (`/sdcard/Windows` ↔ carpeta de usuario de Windows)
  - Puente biométrico Windows Hello (huella, rostro, PIN)
  - Controles de transporte de medios del sistema (SMTC), sincronización de volumen de la barra de tareas y del modo avión, sincronización de acento y tema Material You
  - Indicadores de privacidad en vivo y método de entrada TSF nativo de Windows (`OpenWsaImeService`)
  - Aislamiento de red estricto con Windows Filtering Platform (WFP) por defecto, con acceso opcional a la LAN
- **Herramientas OTA/ROM integradas** — conversión dinámica a VHDX, inspección y creación de imágenes de arranque, y empaquetado de ROM personalizadas `openwsa-rom-v1`.

## Paquetes de lanzamiento

La base actual es **v2.3.0**. Los paquetes se publican en la página [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) del repositorio.

| Paquete | Descripción |
| :--- | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | Sin GMS, imagen de arranque original — configuración estilo AOSP más limpia |
| `OpenWSA-v2.3.0-GMS-x64.zip` | GMS mínimo (Play Store, Servicios de Play, GSF) con imagen de arranque original |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | Sin GMS, imagen de arranque Magisk v31.1 pre-parcheada; Magisk Manager se instala en el primer arranque |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | GMS mínimo más Magisk v31.1 pre-parcheado |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | `stock_boot.img`, `magisk_v31.1_patched_boot.img`, archivos VHDX y kernel Linux 6.6 independientes |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Complemento flasheable desde recuperación que instala GMS mínimo sobre una instalación Stock |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Complemento flasheable desde recuperación que restaura una configuración sin GMS |

Verifica cada descarga con el archivo `SHA256SUMS.txt` correspondiente.

## Requisitos del sistema

| Componente | Mínimo | Recomendado |
| :--- | :--- | :--- |
| **SO** | Windows 11 x64, compilación 22000 (22H2) o posterior | Windows 11 23H2, 24H2 o 26H2 x64 |
| **CPU** | x86_64 de 64 bits con Intel VT-x o AMD-V | 4+ núcleos / 8+ hilos con virtualización por hardware |
| **Virtualización** | Plataforma de máquina virtual / Hyper-V habilitado | Plataforma de máquina virtual y Hyper-V habilitados en firmware y Windows |
| **RAM** | 8 GB (asignar 2–4 GB a OpenWsa Next) | 16 GB o más (asignación de 4–6 GB) |
| **GPU** | GPU Direct3D 11 / WDDM 2.0+ | GPU dedicada NVIDIA/AMD o GPU integrada Intel moderna con controladores actuales |
| **Almacenamiento** | 6 GB libres (SSD muy recomendado) | 15 GB o más en SSD NVMe o SATA |

> **Soporte de plataforma:** el host solo funciona en **Windows 11 x64**. Los hosts Windows ARM64, Windows de 32 bits y Windows 10 no son compatibles con la pila de host actual.

## Inicio rápido

1. Descarga el paquete que desees desde [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) y verifica su suma SHA-256.
2. Extrae el archivo en una **carpeta permanente** (por ejemplo `D:\OpenWSA`). No la muevas ni cambies su nombre después de instalar.
3. Ejecuta **`Run-Install.cmd`** y acepta el aviso de administrador. El instalador confía en el certificado de firma incluido, habilita la instalación de aplicaciones fuera de la tienda, registra el paquete, crea los archivos VHDX editables e inicia OpenWsa Next y Ajustes de Android para la configuración inicial.
4. Consulta la [guía de instalación](docs/INSTALLATION.md) para consejos de primer uso, actualizaciones y desinstalación limpia.

> **Versiones Magisk:** no vuelvas a bloquear el bootloader mientras haya una imagen de arranque parcheada por Magisk. Zygisk está desactivado por defecto; actívalo en Magisk → Ajustes → Zygisk y reinicia el subsistema.

## Notas de compatibilidad

- **Solo host x64** — las aplicaciones ARM (`arm64-v8a` y `armeabi-v7a`) se ejecutan mediante traducción binaria en los paquetes de lanzamiento. Las aplicaciones con comprobaciones estrictas antiemulador, antitrampas o de kernel ARM pueden no funcionar.
- **Cobertura de GPU** — el renderizado multi-GPU sin copia está verificado en hardware Intel UHD + NVIDIA GeForce. AMD Radeon, Intel Arc y controladores WDDM antiguos están menos probados; si el renderizado Vulkan presenta fallos, selecciona **Avanzado → Puentes y uso compartido → Controlador Vulkan → Ninguno** para usar OpenGL ES e informa del problema con los registros.
- **RAM y WSL2** — en equipos de 8–12 GB, evita ejecutar cargas pesadas de WSL2 mientras Android está en marcha; ambos comparten la memoria de Hyper-V.
- **Play Integrity y DRM** — GMS mínimo proporciona Play Store y Servicios de Play, pero Play Integrity respaldado por hardware y Widevine L1 no están garantizados en una VM.
- **Firma de código** — los binarios del host están firmados con un certificado del proyecto y sellados con marca de tiempo. Windows SmartScreen puede mostrar una advertencia la primera vez; el instalador confía en el certificado incluido.
- **Ruta de instalación fija** — mover la carpeta extraída después de instalar puede romper el registro del paquete y los accesos directos. Vuelve a ejecutar `Run-Install.cmd` desde la nueva ubicación si la mueves.

## Documentación

| Documento | Contenido |
| :--- | :--- |
| [Empieza aquí](docs/START_HERE.md) | Guía en lenguaje sencillo: qué es, qué descarga elegir, tareas diarias, seguridad, glosario |
| [Índice de documentación](docs/README.md) | Mapa completo de guías y política de idiomas |
| [Instalación](docs/INSTALLATION.md) | Requisitos, configuración, actualizaciones y desinstalación |
| [Arquitectura](docs/ARCHITECTURE.md) | Componentes de host e invitado, pila de VM y flujo de datos |
| [Compilación desde el código fuente](docs/BUILDING.md) | Host, invitado, kernel, firma y compilaciones de lanzamiento |
| [Flasheo y recuperación](docs/FLASHING_AND_RECOVERY.md) | Bootloader, recuperación, `fastbootd` y reversión |
| [Guía de ROM personalizada](docs/CUSTOM_ROM_GUIDE.md) | Formato de paquete `openwsa-rom-v1` y herramientas |
| [GPU y pantalla](docs/GPU_AND_DISPLAY.md) | Canal de renderizado, multi-GPU y solución de problemas |
| [Redes y puentes](docs/NETWORKING_AND_BRIDGES.md) | Aislamiento WFP, carpetas compartidas, puentes Bluetooth y Wi-Fi |
| [Preguntas frecuentes y solución de problemas](docs/FAQ.md) | Problemas comunes y soluciones |

## Hoja de ruta

- Portar **LineageOS** (Android 17 y 18) al contrato de hardware virtual de OpenWsa y publicar compilaciones mediante GitHub Actions.
- Mejorar la compatibilidad con AMD Radeon e Intel Arc, y probar configuraciones multimonitor con DPI mixto.
- Ampliar la compatibilidad con Bluetooth, cámara, mandos de juegos y mapas de teclas.
- Añadir CI automatizada y compilaciones de lanzamiento.
- Evaluar el soporte de hosts **Windows ARM64** en una futura versión mayor.

## Contribución y seguridad

Las contribuciones son bienvenidas. Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir una solicitud de cambios y sigue [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Para problemas de seguridad, utiliza el proceso de notificación privada descrito en [SECURITY.md](SECURITY.md).

## Mantenedor

**ITS Engineer** ([@itsengineer](https://github.com/itsengineer))  
Organización: [Open-Source-WSA](https://github.com/Open-Source-WSA)

## Aviso legal y licencia

OpenWsa Next es un proyecto independiente de código abierto y **no está afiliado, respaldado ni patrocinado por Microsoft Corporation, Google LLC ni Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk y otras marcas pertenecen a sus respectivos propietarios.

El código fuente original de este repositorio está licenciado bajo la **Licencia Apache 2.0** (consulta [LICENSE](LICENSE)). Los componentes de terceros, incluido el kernel Linux 6.6 LTS (GPL-2.0-only), Magisk (GPL-3.0-only, en los paquetes de lanzamiento con Magisk) y los binarios propietarios opcionales de los archivos de lanzamiento, siguen rigiéndose por sus propias licencias. Consulta [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) y [NOTICE](NOTICE).
