<div align="center">

<img src="docs/assets/openwsa-logo.png" width="112" height="112" alt="OpenWsa Next logo" />

# OpenWsa Next

**Aplicaciones Android, ventanas nativas de Windows.**

Un subsistema **Android 15 QPR2 (API 35)** independiente y de código abierto para **Windows 11 x64**: ejecuta aplicaciones Android en ventanas de escritorio redimensionables, junto a tus aplicaciones de Windows.

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)](#)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)

**Idiomas:** [English](README.md) · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · **Español**

<img src="docs/assets/docs-hero.svg" alt="OpenWsa Next: aplicaciones Android en ventanas de escritorio nativas y redimensionables de Windows, basado en Android 15 QPR2, Linux 6.6 LTS y un host C++20 / WinUI 3" width="100%" />

</div>

> [!TIP]
> **¿Primera vez aquí? Empieza por la [guía en lenguaje sencillo](docs/START_HERE.md).** Explica qué es OpenWsa Next, qué descarga elegir, cómo instalarlo, las tareas del día a día, la seguridad y todos los términos que quizá no conozcas, sin dar por hecho que eres desarrollador.

---

## ¿Qué es OpenWsa Next?

**OpenWsa Next te permite ejecutar aplicaciones Android en un PC con Windows 11 en ventanas de escritorio normales y redimensionables.**

Cada aplicación Android tiene su propia ventana de Windows, con barra de título, botón en la barra de tareas y compatibilidad con Alt+Tab. Puedes arrastrarla a cualquier tamaño, moverla entre monitores, copiar y pegar con tu teclado de Windows y seguir trabajando en tu escritorio al mismo tiempo.

Por debajo, una **máquina virtual Hyper-V** ligera ejecuta **Android 15 QPR2** sobre un núcleo **Linux 6.6 LTS**. Una pila anfitriona escrita desde cero en **C++20 / WinUI 3** controla las ventanas, los gráficos, el audio, los dispositivos, la política de red y la propia máquina virtual, y después integra Android en Windows para que se sienta como parte de tu escritorio y no como una pantalla de teléfono dentro de una ventana.

> [!NOTE]
> OpenWsa Next es un proyecto comunitario independiente. **No está afiliado, respaldado ni patrocinado por Microsoft Corporation, Google LLC ni Intel Corporation.** Consulta [Licencia y descargo de responsabilidad](README.md#license-and-disclaimer).

## ¿Por qué OpenWsa Next?

| Lo que lo hace diferente | Qué significa para ti |
| :--- | :--- |
| **Ventanas reales de Windows, redimensionado en vivo** | La pantalla de cada aplicación se crea al tamaño máximo del monitor y se recorta a la ventana con DirectComposition. Al arrastrar el borde, Android vuelve a maquetar la aplicación en el sitio: sin reconectar pantallas, sin reiniciar la actividad y sin fotogramas negros. |
| **Pila anfitriona abierta** | Los binarios de Windows, el código de integración con Android, el cargador de arranque, el entorno de recuperación y las herramientas de publicación se desarrollan en público bajo Apache-2.0. No requiere ningún anfitrión propietario de Microsoft. |
| **Tu GPU, tu elección** | Elige alto rendimiento (gráfica dedicada), ahorro de energía (gráfica integrada) o un adaptador concreto. El renderizado usa una ruta de copia cero mediante identificadores NT de WDDM 2.0+ entre Direct3D 11, ANGLE y Vulkan, con OpenGL ES como alternativa si un controlador falla. |
| **Integración nativa con Windows** | Carpeta compartida, portapapeles, notificaciones, controles multimedia del sistema, volumen en la barra de tareas, biometría de Windows Hello, método de entrada TSF nativo y tema Material You que sigue a Windows. |
| **Privacidad por defecto** | El aislamiento estricto de Windows Filtering Platform impide que Android llegue a tu equipo o a tu red local salvo que actives el acceso a la red local. Los servicios de Google y el root son paquetes opcionales. |
| **Recuperación y flasheo de ROM integrados** | Un cargador de arranque virtual, la recuperación AOSP y `fastbootd` forman parte del producto: flashea una imagen de arranque, instala un complemento de recuperación o escribe una ROM personalizada completa con instantáneas de reversión automáticas. |
| **Tu dispositivo, tus reglas** | Herramientas OTA y de ROM (`openwsa-rom-v1`), conversión dinámica a VHDX, inspección de imágenes de arranque y un contrato de hardware virtual documentado para portar otros sistemas Android. |

## Funciones destacadas

### Un escritorio que se siente como Windows
- **Cada aplicación en su propia ventana**, con redimensionado libre, ajuste a bordes, Alt+Tab y entrada independiente en la barra de tareas.
- **Redimensionado en vivo sin reconstrucción**: la pantalla no cambia mientras la ventana cambia de tamaño; Android Freeform vuelve a maquetar el contenido de forma continua.
- **Widget de escritorio, App Box y lanzador flotante de borde** con instalación de APK arrastrando y soltando.
- **Instalador de APK integrado**: haz doble clic en un APK, arrástralo a una ventana o instálalo desde OpenWsa Settings.
- **Carpeta compartida VirtioFS**: Android ve tu carpeta de usuario de Windows en `/sdcard/Windows`; no se duplica ninguna imagen de disco.
- **Entrada de texto TSF nativa de Windows**, composición de IME y manejo del teclado físico.

### Gráficos que aprovechan tu hardware
- **Selección de GPU múltiple**: alto rendimiento, ahorro de energía o un adaptador concreto.
- **Renderizado Direct3D 11 + ANGLE + Vulkan** con **gfxstream** sobre `virtio-gpu`.
- **Cadena de intercambio al tamaño del monitor** presentada con DirectComposition e `IDCompositionVisual::SetClip`, la base del redimensionado fluido.
- **Alternativa OpenGL ES** mediante ANGLE cuando Vulkan se ajusta en **None**.
- **Compatibilidad con varios monitores**, incluidas configuraciones con DPI mixto (depende del hardware; los informes son bienvenidos).

### Integración con Windows
- **Puente biométrico Windows Hello** para huella, rostro y PIN.
- **Notificaciones y controles de transporte multimedia del sistema (SMTC)**, sincronización de volumen con la barra de tareas, modo avión, y acento y tema Material You.
- **Indicadores de privacidad en vivo**, uso compartido del portapapeles, puentes de cámara y audio, y puentes de Bluetooth y Wi-Fi del anfitrión en vsock (`22510` y `22511`).
- **Aislamiento de red WFP estricto por defecto** con un interruptor opcional de **acceso a la red local**.

### Ciclo de vida y control
- **Tres modos de ciclo de vida de la VM**: *Según sea necesario* (se apaga cuando está inactiva), *Parcialmente en ejecución* (pausa de HCS con reanudación instantánea) y *Continuo*.
- **Ocho idiomas de interfaz más Seguir a Windows**: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español, con sincronización de la configuración regional de Android en el primer arranque.
- **OpenWsa Settings** con pestañas de Aplicaciones, Widgets, Sistema, Avanzado y Acerca de, además de búsqueda global.

### Recuperación, ROM y herramientas avanzadas
- **Cargador de arranque virtual** con menú de estilo Pixel y estado bloqueado/desbloqueado.
- **Recuperación AOSP** para actualizaciones locales, ADB sideload, reversión y restauración del arranque original.
- **`fastbootd`** por TCP en el puerto `5554` para flashear particiones.
- **Instantáneas de reversión automáticas** antes de escribir cualquier partición.
- Paquetes de ROM personalizada **`openwsa-rom-v1`**, conversión dinámica a VHDX, inspección y creación de imágenes de arranque, e imágenes limpias del Bootloader Control Block.
- **Matriz de publicación de siete paquetes**: Stock, GMS, Magisk, GMS + Magisk, Boot-Tools y dos complementos de recuperación.

## ¿Para quién es?

| Si eres… | OpenWsa Next te da… |
| :--- | :--- |
| **Alguien que solo quiere aplicaciones Android en su PC** | Un instalador guiado para Windows, ayuda para elegir el paquete y aplicaciones que se comportan como programas normales de Windows. Empieza por [Start here](docs/START_HERE.md). |
| **Usuario avanzado o aficionado a experimentar** | Selección de GPU, controles de aislamiento de red, modos de ciclo de vida de la VM, ADB en `127.0.0.1:58526`, la carpeta compartida y recuperación integrada. |
| **Creador de ROM** | Un contrato de hardware virtual documentado, paquetes `openwsa-rom-v1`, herramientas de imágenes de arranque y VHDX, y flasheo seguro con reversión. Consulta la [Guía de ROM personalizada](docs/CUSTOM_ROM_GUIDE.md). |
| **Desarrollador o colaborador** | Una arquitectura clara de anfitrión e invitado, un flujo de trabajo directo con MSBuild y NDK, y un lugar amable para enviar tu primera contribución. Empieza por [Arquitectura](docs/ARCHITECTURE.md) y [Contribuir](CONTRIBUTING.md). |

## Inicio rápido

1. **Comprueba los requisitos.** Necesitas Windows 11 x64 (compilación 22000 o posterior) con la virtualización activada. Consulta [Requisitos del sistema](README.md#system-requirements).
2. **Descarga un paquete** desde [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) y verifícalo con `SHA256SUMS.txt`.
3. **Extrae el archivo en una carpeta permanente**, por ejemplo `D:\OpenWSA`, y ejecuta **`Run-Install.cmd`**; acepta el aviso de administrador.
4. **Espera al primer arranque** (de uno a tres minutos). Se abre Ajustes de Android, se sincronizan las aplicaciones e iconos y ya puedes instalar APK.

> [!IMPORTANT]
> **Versiones con Magisk:** nunca vuelvas a bloquear el cargador de arranque mientras haya una imagen de arranque parcheada con Magisk. Zygisk está desactivado por defecto; actívalo en Magisk → Ajustes → Zygisk y reinicia OpenWsa Next si lo necesitas.

Para los comandos de verificación de sumas, consejos del primer arranque, actualizaciones y una desinstalación limpia, lee la [Guía de instalación](docs/INSTALLATION.md).

## Elige tu paquete

La base actual es **v2.3.0**. Todos los paquetes se publican en la página de [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) junto con `SHA256SUMS.txt`.

| Paquete | Servicios de Google | Root (Magisk v31.1) | Ideal para |
| :--- | :---: | :---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | Una instalación limpia de estilo AOSP, sin servicios de Google ni root |
| `OpenWSA-v2.3.0-GMS-x64.zip` | Mínimos | — | **La mayoría de la gente**: Play Store y Servicios de Google Play sin root |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | Sí | Usuarios avanzados que quieren root sin servicios de Google |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | Mínimos | Sí | Usuarios avanzados que quieren servicios de Google y root |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | Ambas imágenes | `stock_boot.img`, `magisk_v31.1_patched_boot.img`, archivos VHDX y el núcleo Linux 6.6 para reparaciones manuales |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Añade GMS | — | Añade servicios de Google a una instalación Stock desde la recuperación |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Quita GMS | — | Devuelve una instalación con GMS a una configuración sin GMS desde la recuperación |

- **GMS** significa Google Mobile Services: Google Play Store, Google Play Services y el marco de servicios de Google. Es un conjunto mínimo, no la experiencia completa de Google.
- **Magisk** es una solución de root opcional para usuarios avanzados. Si no necesitas root concretamente, elige una versión sin Magisk.
- **¿No sabes cuál elegir?** Lee [¿Qué descarga debo elegir?](docs/START_HERE.md#which-download-should-i-choose) o las [preguntas frecuentes](docs/FAQ.md#which-package-should-i-install).

## Requisitos del sistema

| Componente | Mínimo | Recomendado |
| :--- | :--- | :--- |
| **Sistema operativo** | Windows 11 x64, compilación 22000 (22H2) o posterior | Windows 11 23H2, 24H2 o 26H2 x64 |
| **CPU** | x86_64 de 64 bits con Intel VT-x o AMD-V | 4+ núcleos / 8+ hilos con virtualización por hardware |
| **Virtualización** | Plataforma de máquina virtual o Hyper-V activados | Plataforma de máquina virtual y Hyper-V activados en el firmware y en Windows |
| **RAM** | 8 GB (asigna 2–4 GB a OpenWsa Next) | 16 GB o más (asignación de 4–6 GB) |
| **GPU** | GPU con Direct3D 11 / WDDM 2.0+ y controladores actuales | GPU dedicada NVIDIA/AMD o GPU integrada Intel moderna |
| **Almacenamiento** | 6 GB libres (SSD muy recomendado) | 15 GB o más en un SSD NVMe o SATA |

> [!WARNING]
> **Solo Windows 11 x64.** Windows 10, Windows de 32 bits y los equipos con Windows para ARM no son compatibles con la pila anfitriona actual. El soporte para equipos ARM64 está en la hoja de ruta; las aplicaciones ARM de Android se ejecutan mediante traducción binaria dentro del invitado x86_64.

Comprueba en PowerShell si la virtualización está lista:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

## Centro de documentación

| Soy… | Empieza por | Después lee |
| :--- | :--- | :--- |
| **Usuario nuevo** | [Start here](docs/START_HERE.md) | [Instalación](docs/INSTALLATION.md) · [FAQ](docs/FAQ.md) · [Glosario](docs/GLOSSARY.md) |
| **Usuario avanzado o creador de ROM** | [Flasheo y recuperación](docs/FLASHING_AND_RECOVERY.md) | [Guía de ROM personalizada](docs/CUSTOM_ROM_GUIDE.md) · [GPU y pantalla](docs/GPU_AND_DISPLAY.md) · [Redes y puentes](docs/NETWORKING_AND_BRIDGES.md) |
| **Desarrollador** | [Arquitectura](docs/ARCHITECTURE.md) | [Compilar desde el código fuente](docs/BUILDING.md) · [Inventario de código](SOURCE_INVENTORY.md) · [Contribuir](CONTRIBUTING.md) |
| **Colaborador o traductor** | [Contribuir](CONTRIBUTING.md) | [Política de traducciones](docs/i18n/README.md) · [Código de conducta](CODE_OF_CONDUCT.md) |

- **Mapa completo de la documentación:** [docs/README.md](docs/README.md)
- **Vistas visuales:** [arquitectura del sistema](docs/assets/architecture.svg) · [secuencia de arranque](docs/assets/boot-flow.svg) · [canal de pantalla](docs/assets/display-pipeline.svg) · [flasheo y recuperación](docs/assets/recovery-flow.svg)
- **Portal de documentación interactivo:** [docs/index.html](docs/index.html) (servido por GitHub Pages desde esta carpeta)
- **Notas de versión e historial:** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)

## Notas de compatibilidad

- **Invitado x64 con traducción ARM** — Android se ejecuta como `x86_64`; las aplicaciones `arm64-v8a` y `armeabi-v7a` se ejecutan mediante traducción binaria en los paquetes de publicación. Las aplicaciones con comprobaciones estrictas antiemulador, antitrampas o de núcleo ARM pueden negarse a funcionar.
- **Cobertura de GPU** — El renderizado de copia cero con varias GPU está verificado en hardware Intel UHD + NVIDIA GeForce. AMD Radeon, Intel Arc y los controladores WDDM antiguos están menos probados. Si Vulkan causa artefactos, ajusta **Avanzado → Puentes y uso compartido → Controlador Vulkan → None** para usar OpenGL ES mediante ANGLE y notifica el problema con registros.
- **RAM y WSL2** — En equipos de 8–12 GB, evita cargas de trabajo pesadas de WSL2 mientras Android esté en ejecución; ambos comparten la memoria de Hyper-V.
- **Play Integrity y DRM** — GMS mínimo ofrece Play Store y Play Services, pero Play Integrity respaldado por hardware y Widevine L1 no están garantizados dentro de una máquina virtual.
- **Firma de código** — Los binarios oficiales del anfitrión están firmados con Authenticode y llevan sello de tiempo. Windows SmartScreen puede advertir en la primera descarga; el instalador confía en el certificado incluido. Consulta [SECURITY.md](SECURITY.md).
- **Ruta de instalación fija** — Mover la carpeta extraída después de instalar puede romper el registro del paquete y los accesos directos. Si la mueves, vuelve a ejecutar `Run-Install.cmd` desde la nueva ubicación.

## Hoja de ruta

- Portar **LineageOS** (Android 17 y 18) al contrato de hardware virtual de OpenWsa y publicar compilaciones mediante GitHub Actions.
- Mejorar la compatibilidad con AMD Radeon e Intel Arc, y probar configuraciones de varios monitores con DPI mixto.
- Ampliar la compatibilidad con Bluetooth, cámara, mandos de juegos y mapeo de teclas, y completar la integración de los puentes de Bluetooth y Wi-Fi en el invitado.
- Añadir CI automatizada y compilaciones de publicación reproducibles.
- Evaluar la compatibilidad con equipos **ARM64 con Windows** en una futura versión mayor.

## Comunidad, seguridad y contribuciones

- **Las contribuciones son bienvenidas**: código, documentación, traducciones, informes de pruebas y resultados de hardware. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md) y sigue el [Código de conducta](CODE_OF_CONDUCT.md).
- **¿Encontraste un error?** Abre un [issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) con tu compilación de Windows, GPU, variante del paquete, pasos para reproducirlo y registros.
- **¿Un problema de seguridad?** Infórmalo en privado mediante [GitHub Security Advisories](https://github.com/Open-Source-WSA/OpenWsa-Next/security/advisories/new). Nunca abras un issue público para una vulnerabilidad. Consulta [SECURITY.md](SECURITY.md).
- **Traducciones** — La documentación se escribe primero en inglés; las traducciones del README viven en la raíz del repositorio. Consulta la [política de traducciones](docs/i18n/README.md).

## Mantenedor

**ITS Engineer** ([@itsengineer](https://github.com/itsengineer))  
Organización: [Open-Source-WSA](https://github.com/Open-Source-WSA)

## Licencia y descargo de responsabilidad

OpenWsa Next es un proyecto de código abierto independiente y **no está afiliado, respaldado ni patrocinado por Microsoft Corporation, Google LLC ni Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk y otras marcas pertenecen a sus respectivos propietarios.

El código fuente original de este repositorio está licenciado bajo la **Licencia Apache 2.0** (consulta [LICENSE](LICENSE) y [NOTICE](NOTICE)). Los componentes de terceros — incluido el núcleo Linux 6.6 LTS (GPL-2.0-only), Magisk (GPL-3.0-only, en los paquetes con Magisk) y los binarios propietarios opcionales de los archivos de publicación — siguen rigiéndose por sus propias licencias. Consulta [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
