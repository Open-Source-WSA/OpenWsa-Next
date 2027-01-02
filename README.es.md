<a id="readme-top"></a>

<div align="center">

<img src="docs/assets/docs-hero.svg" alt="Banner principal de Open WSA Next: el logotipo animado actual a la izquierda y el título Open WSA Next escrito letra a letra junto al lema Android apps, native Windows windows" width="100%" />

# Open WSA Next

**Aplicaciones Android, ventanas nativas de Windows.**

Un subsistema **Android 15 QPR2 (API 35)** independiente y de código abierto para **Windows 11 x64** y una alternativa comunitaria a Windows Subsystem for Android (WSA) de Microsoft, ya descontinuado: cada aplicación Android se ejecuta en una ventana de escritorio real y redimensionable, junto a tus aplicaciones de Windows.

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
![Android](https://img.shields.io/badge/Android-15%20QPR2%20%28API%2035%29-3DDC84.svg)
![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)
![Platform](https://img.shields.io/badge/Windows-11%20x64%20%28WinUI%203%29-0078D4.svg)
![Host](https://img.shields.io/badge/Host-C%2B%2B20%20%C2%B7%20WinUI%203%20%C2%B7%20DirectComposition-7C3AED.svg)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)
[![Docs site](https://img.shields.io/badge/Docs-open--source--wsa.github.io-2dd4bf.svg)](https://open-source-wsa.github.io/Open-WSA-Next/)
![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)
![README languages](https://img.shields.io/badge/README-4%20languages-F59E0B.svg)

**Idiomas:** [English](README.md) · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · **Español**

**Explora la documentación »** [Empieza aquí](docs/START_HERE.md) · [Instalación](docs/INSTALLATION.md) · [Arquitectura](docs/ARCHITECTURE.md) · [Compilación](docs/BUILDING.md)
**¿Encontraste un error?** [Informa de un error](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · **¿Tienes una idea?** [Solicita una función](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)

</div>

> [!TIP]
> **¿Primera vez aquí? Empieza por la [guía en lenguaje sencillo](docs/START_HERE.md).** Explica qué es Open WSA Next, qué descarga elegir, cómo instalarlo, las tareas del día a día, la seguridad y todos los términos que quizá no conozcas, sin dar por hecho que eres desarrollador. Para ver el mapa completo de guías, consulta el [centro de documentación](docs/README.md).

---

<details>
<summary><strong>Tabla de contenidos</strong></summary>

- [Sobre el proyecto](#sobre-el-proyecto)
  - [¿Qué es Open WSA Next?](#qué-es-open-wsa-next)
  - [¿Por qué Open WSA Next?](#por-qué-open-wsa-next)
  - [¿Para quién es?](#para-quién-es)
  - [Aspectos destacados](#aspectos-destacados)
  - [Recorrido visual](#recorrido-visual)
  - [Creado con](#creado-con)
- [Primeros pasos](#primeros-pasos)
  - [Requisitos](#requisitos)
  - [Elige tu paquete](#elige-tu-paquete)
  - [Descarga y verificación](#descarga-y-verificación)
  - [Instalación en cuatro pasos](#instalación-en-cuatro-pasos)
  - [Primer arranque](#primer-arranque)
  - [Verifica la firma](#verifica-la-firma)
- [Uso](#uso)
  - [Tareas cotidianas](#tareas-cotidianas)
  - [Orientación rápida para desarrolladores](#orientación-rápida-para-desarrolladores)
  - [Puertos y puntos de conexión](#puertos-y-puntos-de-conexión)
  - [Muestra de código](#muestra-de-código)
- [Centro de documentación](#centro-de-documentación)
  - [HTML y CSS dentro de Markdown](#html-y-css-dentro-de-markdown)
- [Notas de compatibilidad](#notas-de-compatibilidad)
- [Hoja de ruta](#hoja-de-ruta)
- [Contribuir](#contribuir)
- [Seguridad](#seguridad)
- [Licencia](#licencia)
- [Contacto](#contacto)
- [Agradecimientos](#agradecimientos)

</details>

---

## Sobre el proyecto

### ¿Qué es Open WSA Next?

**Open WSA Next es una alternativa de código abierto a Windows Subsystem for Android (WSA) de Microsoft: te permite ejecutar aplicaciones Android en un PC con Windows 11 en ventanas de escritorio normales y redimensionables.**

Cada aplicación Android tiene su propia ventana de Windows, con barra de título, botón en la barra de tareas y compatibilidad con Alt+Tab. Arrástrala a cualquier tamaño, muévela entre monitores, copia y pega con tu teclado de Windows y sigue trabajando en tu escritorio de Windows al mismo tiempo.

Por debajo, una **máquina virtual Hyper-V** ligera ejecuta **Android 15 QPR2** sobre un núcleo **Linux 6.6 LTS**. Una pila anfitriona escrita desde cero en **C++20 / WinUI 3** controla las ventanas, los gráficos, el audio, los dispositivos, la política de red y la propia máquina virtual, y después integra Android en Windows para que se sienta como parte de tu escritorio y no como una pantalla de teléfono dentro de una ventana.

| Capa | Qué es | Dónde vive |
| :--- | :--- | :--- |
| **Anfitrión de Windows** | Cinco procesos cooperativos más bibliotecas compartidas: configuración, ventanas de escritorio, virtualización de dispositivos, ciclo de vida de la VM y recuperación | `src/` |
| **Frontera de la VM** | Un conjunto pequeño y fijo de canales: `virtio-gpu` + gfxstream, HvSocket, VirtioFS / 9p, HCN + WFP y TCP de bucle local para ADB y fastbootd | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#the-vm-boundary-channels) |
| **Invitado Android** | Android 15 QPR2 (API 35), `x86_64`, con HAL personalizadas, un gestor de ventanas Freeform, herramientas de inicio y política SELinux | `OpenWsaSystemUI/`, `guest/`, `android/`, `sepolicy/`, `kernel/` |

> [!NOTE]
> Open WSA Next es un proyecto comunitario independiente. **No está afiliado, respaldado ni patrocinado por Microsoft Corporation, Google LLC ni Intel Corporation.** Consulta la [Licencia](#licencia).

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### ¿Por qué Open WSA Next?

Microsoft dejó de dar soporte a su Windows Subsystem for Android (WSA) en marzo de 2025. Open WSA Next es una alternativa WSA independiente y de código abierto para Windows 11 x64: no incluye el anfitrión cerrado de Microsoft y apunta a Android 15 QPR2 en lugar de Android 13. Los repacks comunitarios de WSA (como WSABuilds y MagiskOnWSA) añaden servicios de Google o root a las imágenes de WSA de Microsoft; los emuladores Android de consumo (como BlueStacks, LDPlayer y Google Play Games on PC) suelen ser de código cerrado y estar centrados en juegos; y los entornos Android para Linux (como Waydroid y Anbox) necesitan un escritorio Linux. La siguiente tabla compara los enfoques con honestidad.

| | WSA oficial (Microsoft) | Repacks comunitarios de WSA | Emuladores Android | Entornos Android en Linux | **Open WSA Next** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pila anfitriona** | Anfitrión cerrado de Microsoft (soporte finalizado en marzo de 2025) | El anfitrión cerrado de Microsoft por debajo | Motor de emulador propietario | Contenedor Linux / anfitrión Wayland | **Anfitrión C++20 abierto y escrito desde cero bajo Apache-2.0** |
| **Base de Android** | Android 13 | Varía según el repack | Varía según el proveedor | Varía según la imagen | **Android 15 QPR2 (API 35) sobre Linux 6.6 LTS** |
| **Modelo de ventanas** | Ventanas por aplicación | Ventanas por aplicación | Una gran ventana de emulador (multiinstancia) | Ventanas Wayland separadas | **Ventanas por aplicación con redimensionado en vivo sin reconstrucción** |
| **Tu GPU** | Elección limitada | Elección limitada | GPU virtualizada | Paso directo de la GPU anfitriona | **Alto rendimiento, ahorro de energía o un adaptador concreto; alternativa ANGLE** |
| **Privacidad por defecto** | Telemetría y servicios de Microsoft | Depende del repack | A menudo con tiendas y anuncios incluidos | Red del anfitrión | **Aislamiento WFP del anfitrión y de la LAN por defecto; la LAN es opcional** |
| **Root y servicios de Google** | No seleccionables por el usuario | Preintegrados en el repack | Incluidos o instalados aparte | Root disponible | **Paquetes separados Stock, GMS, Magisk y GMS+Magisk** |
| **Recuperación y ROM** | Ninguna | Normalmente ninguna | Solo herramientas del proveedor | Flasheo de imágenes en Linux | **Cargador de arranque, recuperación AOSP, `fastbootd`, instantáneas de reversión y `openwsa-rom-v1` integrados** |
| **Mejor para** | Quienes se quedaron en Windows 11 | Quienes quieren el anfitrión de Microsoft | Juegos con anticheat | Usuarios de escritorio Linux | **Quienes quieren ventanas Android abiertas y nativas de Windows** |

**Qué lo hace diferente y qué significa para ti:**

| Qué lo hace diferente | Qué significa para ti |
| :--- | :--- |
| **Ventanas reales de Windows, redimensionado en vivo** | Las pantallas por aplicación se crean al tamaño máximo del monitor y se recortan a la ventana con DirectComposition. Arrastrar el borde de una ventana hace que Android vuelva a maquetar la aplicación en el sitio: sin reconectar pantallas, sin reiniciar la actividad y sin fotogramas negros. |
| **Una pila anfitriona abierta** | Los binarios de Windows, el código de integración con Android, el cargador de arranque, el entorno de recuperación y las herramientas de publicación se desarrollan en público bajo Apache-2.0. No se necesita ningún anfitrión propietario de Microsoft. |
| **Tu GPU, tu elección** | Elige alto rendimiento (dedicada), ahorro de energía (integrada) o un adaptador concreto. El renderizado usa una ruta de copia cero mediante identificadores NT de WDDM 2.0+ entre Direct3D 11, ANGLE y Vulkan, con OpenGL ES como alternativa si un controlador falla. |
| **Integración nativa con Windows** | Carpeta compartida, portapapeles, notificaciones, controles multimedia del sistema, volumen en la barra de tareas, biometría de Windows Hello, método de entrada TSF nativo y tema Material You que sigue a Windows. |
| **Privado por defecto** | El aislamiento estricto de Windows Filtering Platform impide que Android llegue a tu equipo o a tu red local salvo que actives explícitamente el acceso a la red local. Los servicios de Google y el root son paquetes opcionales. |
| **Recuperación y flasheo de ROM integrados** | Un cargador de arranque virtual, la recuperación AOSP y `fastbootd` forman parte del producto: flashea una imagen de arranque, instala un complemento de recuperación o escribe una ROM personalizada completa con instantáneas de reversión automáticas. |
| **Tu dispositivo, tus reglas** | Herramientas OTA y de ROM integradas (`openwsa-rom-v1`), conversión dinámica a VHDX, inspección de imágenes de arranque y un contrato de hardware virtual documentado para portar otros sistemas Android. |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### ¿Para quién es?

| Si eres… | Open WSA Next te da… |
| :--- | :--- |
| **Alguien que solo quiere aplicaciones Android en un PC** | Un instalador guiado para Windows, un selector de paquetes y aplicaciones que se comportan como programas normales de Windows. Empieza por [Empieza aquí](docs/START_HERE.md). |
| **Un usuario avanzado o aficionado** | Selección de GPU, controles de aislamiento de red, modos de ciclo de vida de la VM, ADB en `127.0.0.1:58526`, la carpeta compartida y recuperación integrada. |
| **Un creador de ROM** | Un contrato de hardware virtual documentado, paquetes `openwsa-rom-v1`, herramientas para imágenes de arranque y VHDX, y flasheo seguro con reversión. Consulta la [Guía de ROM personalizadas](docs/CUSTOM_ROM_GUIDE.md). |
| **Un desarrollador o colaborador** | Una arquitectura clara de anfitrión e invitado, un flujo de trabajo sencillo con MSBuild y NDK, y un lugar amable para enviar tu primera pull request. Empieza por [Arquitectura](docs/ARCHITECTURE.md) y [Contribuir](CONTRIBUTING.md). |
| **Un traductor o redactor** | Documentación primero en inglés, una [política de traducción](docs/i18n/README.md) por escrito, una [biblioteca de componentes de documentación](docs/DOCS_COMPONENTS.md) reutilizable y cuatro idiomas de README mantenidos. |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Aspectos destacados

| | Función | Qué hace |
| :---: | :--- | :--- |
| 🪟 | **Ventanas de escritorio por aplicación** | Cada aplicación se abre en su propia ventana con redimensionado libre, ajuste a bordes, Alt+Tab y entrada en la barra de tareas. |
| ↔️ | **Redimensionado en vivo sin reconstrucción** | La pantalla virtual se crea una sola vez al techo del monitor; redimensionar solo mueve el recorte de DirectComposition y Android Freeform vuelve a maquetar en el sitio a unos 40 Hz. |
| 🎮 | **Selección de GPU múltiple** | Alto rendimiento, ahorro de energía o un adaptador concreto, con una ruta de copia cero mediante identificadores NT de WDDM entre Vulkan, ANGLE y Direct3D 11. |
| 🧩 | **Instalador de APK integrado** | Haz doble clic en un APK, arrástralo a una ventana de Open WSA Next o instálalo desde OpenWsa Settings; las aplicaciones e iconos se sincronizan de vuelta a Windows. |
| 📁 | **Carpeta compartida VirtioFS** | Android ve tu carpeta de usuario de Windows en `/sdcard/Windows`; no se duplica ninguna imagen de disco. |
| ⌨️ | **Entrada de texto TSF nativa** | La escritura de Windows, la composición del IME y el manejo del teclado físico llegan a los campos de texto de Android. |
| 🔔 | **Integración con Windows** | Notificaciones, controles multimedia del sistema, volumen en la barra de tareas, sincronización del modo avión, acento y tema Material You, avisos de Windows Hello e indicadores de privacidad en vivo. |
| 🛡️ | **Privado por defecto** | El aislamiento estricto WFP bloquea el tráfico al anfitrión y a la LAN excepto DNS y el puente interno de SystemUI; el **acceso a la red local** es un interruptor explícito. |
| 🔵 | **Puentes de Bluetooth y Wi-Fi** | Puentes JSON-RPC del lado del anfitrión sobre HvSocket en vsock `22510` (Bluetooth) y `22511` (Wi-Fi, estrictamente de solo lectura). |
| 🔄 | **Tres modos de ciclo de vida de la VM** | *Según sea necesario* (arranca a demanda y se detiene cuando está inactiva), *Parcialmente en ejecución* (pausa de HCS con reanudación instantánea) y *Continuo*. |
| 🧰 | **Recuperación, ROM y herramientas avanzadas** | Menú de arranque estilo Pixel, recuperación AOSP, `fastbootd` en TCP `5554`, instantáneas de reversión automáticas, paquetes `openwsa-rom-v1` y conversión dinámica a VHDX. |
| 🌍 | **Ocho idiomas de interfaz + Seguir a Windows** | English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español — 243 cadenas de interfaz cada uno, con sincronización de la configuración regional de Android en el primer arranque. |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Recorrido visual

Los diagramas son **nativos de Markdown** (Mermaid), así que se renderizan directamente en este repositorio, se pueden buscar y no dependen de una imagen. La marca y la ilustración principal son SVG independientes en [`docs/assets/`](docs/assets/), divididos en partes reutilizables y diseñados con el [sistema de diseño](DESIGN.md).

```mermaid
flowchart LR
    subgraph HOST["Anfitrión Windows 11 x64"]
        UI["OpenWsaSettings.exe<br/>ajustes · widget · instalador"]
        CLIENT["WsaClient.exe<br/>ventanas · entrada · audio"]
        DEVICE["OpenWsaDeviceHost.exe<br/>pantallas virtuales · gfxstream"]
        SERVICE["OpenWsaService.exe<br/>VM HCS · VHDX · WFP/HCN"]
        RECOVERY["OpenWsaRecovery.exe<br/>cargador de arranque · recuperación · fastbootd"]
    end
    subgraph GUEST["VM Hyper-V · Android 15 QPR2 (API 35) · Linux 6.6 LTS"]
        FW["system_server · Zygote · OpenWsaSystemUI"]
        GFX["SurfaceFlinger · hwcomposer.windows.so"]
        STORE["VirtioFS · vsock · 9p"]
    end
    UI -->|"tubería con nombre"| DEVICE
    CLIENT -->|"tubería con nombre"| DEVICE
    CLIENT -->|"proxy HvSocket"| SERVICE
    SERVICE -->|"arranca y detiene"| GUEST
    DEVICE -->|"virtio-gpu + gfxstream"| GFX
    CLIENT -->|"TCP 58532 · vsock 22510 / 22511"| FW
    SERVICE -->|"VirtioFS · HvSocket"| STORE
```

*Alternativa en texto: `OpenWsaService.exe` arranca el invitado Android 15, `OpenWsaDeviceHost.exe` envía fotogramas mediante `virtio-gpu` y gfxstream, `WsaClient.exe` gestiona las ventanas de escritorio y los puentes del sistema, `OpenWsaSettings.exe` configura e instala, y `OpenWsaRecovery.exe` gestiona el menú de arranque, el flasheo y la reversión.*

| Diagrama | Qué explica | Dónde leerlo |
| :--- | :--- | :--- |
| **Arquitectura del sistema** | Cada binario del anfitrión, los componentes del invitado Android, la frontera de la VM y el canal activo de cada flujo. | [Arquitectura](docs/ARCHITECTURE.md) |
| **Secuencia de arranque** | Ocho etapas desde que se inicia Open WSA Next hasta la primera ventana de aplicación, con los archivos implicados en cada etapa. | [Arquitectura: secuencia de arranque](docs/ARCHITECTURE.md#boot-sequence) |
| **Tubería de visualización y redimensionado en vivo** | Cómo llega un fotograma a tu monitor, por qué redimensionar no reinicia la aplicación y las alternativas ANGLE y multi-GPU. | [GPU y pantalla](docs/GPU_AND_DISPLAY.md) |
| **Flujo de flasheo y recuperación** | Elección del paquete, verificación SHA-256, instantánea de reversión, escritura de particiones, verificación de arranque y bucle de reversión. | [Flasheo y recuperación](docs/FLASHING_AND_RECOVERY.md) |
| **Procesos del anfitrión, puertos y canales** | Los cinco procesos de Windows, los puertos y canales que poseen, y las partes del invitado con las que hablan. | [Arquitectura: procesos y roles](docs/ARCHITECTURE.md#processes-folders-and-roles) |
| **Mapa del repositorio** | Dónde va cada carpeta de código fuente, compilación, publicación y documentación. | [Arquitectura: mapa del repositorio](docs/ARCHITECTURE.md#repository-map) |
| **Marca e ilustración principal** | El logotipo animado, las partes estáticas de marca y las tres partes que componen `docs-hero.svg` (fondo, logotipo animado y mensaje con efecto de máquina de escribir). | [Sistema de diseño](DESIGN.md) y [`docs/assets/`](docs/assets/) |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Creado con

| Tecnología | Papel en Open WSA Next | Dónde la ves |
| :--- | :--- | :--- |
| **C++20** | Lenguaje de cada proceso y biblioteca compartida del anfitrión de Windows | `src/` |
| **WinUI 3 / Windows App SDK 2.7 / C++/WinRT** | Aplicación de configuración nativa, widget de escritorio y centro de control | `src/App`, `src/UI` |
| **Win32, Direct3D 11, DirectComposition** | Propiedad de ventanas, presentación de cadenas de intercambio y recorte por hardware para el redimensionado en vivo | `src/Client/DisplayHost.cpp` |
| **Hyper-V HCS, HCN, WFP (`fwpmu`)** | Ciclo de vida de la VM, redes virtuales y aislamiento del invitado a nivel de núcleo | `src/Service/` |
| **VirtioFS, 9p, virtio-gpu, virtio-vsock** | Carpeta compartida, memoria compartida, transmisión de gráficos y canales anfitrión↔invitado | `src/Service/VirtioFsEngine.cpp`, `src/DeviceHost/` |
| **gfxstream + ANGLE + Vulkan** | Ruta de renderizado del invitado con alternativa OpenGL ES sobre Direct3D 11 | `gfxstream_backend.dll`, `virtio-gpu` |
| **Android 15 QPR2 (API 35), AOSP** | El sistema invitado Android | `guest/`, `OpenWsaSystemUI/`, `sepolicy/` |
| **Linux 6.6 LTS** | Núcleo del invitado, configurado mediante un fragmento de Open WSA Next | `kernel/openwsa_x86_64.fragment` |
| **Cadena de herramientas Java 17 y Android NDK (Clang)** | APK de SystemUI, JAR del servidor del sistema, HAL nativas y herramientas de inicio | `OpenWsaSystemUI/`, `guest/hals/`, `guest/init/` |
| **PowerShell, Python 3, batch** | Instalador, matriz de publicación, empaquetado de ROM, OTA y herramientas de diagnóstico | `scripts/`, `tools/`, `build.ps1` |
| **Registro de archivos sueltos MSIX + Authenticode** | Identidad del paquete `OpenWsa.AndroidSubsystem` y binarios firmados del anfitrión | `packaging/AppxManifest.OpenWsa.xml` |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Primeros pasos

### Requisitos

| Componente | Mínimo | Recomendado |
| :--- | :--- | :--- |
| **Sistema operativo** | Windows 11 x64, compilación 22000 (22H2) o posterior | Windows 11 23H2, 24H2 o 26H2 x64 |
| **CPU** | x86_64 de 64 bits con Intel VT-x o AMD-V | 4+ núcleos / 8+ hilos con virtualización por hardware |
| **Virtualización** | Plataforma de máquina virtual o Hyper-V habilitados | Plataforma de máquina virtual y Hyper-V habilitados en el firmware y en Windows |
| **RAM** | 8 GB (asigna 2–4 GB a Open WSA Next) | 16 GB o más (asignación de 4–6 GB) |
| **GPU** | GPU Direct3D 11 / WDDM 2.0+ con controladores actuales | GPU dedicada NVIDIA/AMD o GPU integrada Intel moderna |
| **Almacenamiento** | 6 GB libres (SSD muy recomendado) | 15 GB o más en un SSD NVMe o SATA |

> [!WARNING]
> **Solo Windows 11 x64.** Las máquinas Windows 10, Windows de 32 bits y Windows ARM64 no son compatibles con la pila anfitriona actual. El soporte para anfitriones ARM64 es un punto de la hoja de ruta; las aplicaciones ARM de Android se ejecutan mediante traducción binaria dentro del invitado x86_64.

Comprueba si la virtualización está lista en PowerShell:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

Un resultado saludable muestra **"Virtualization Enabled In Firmware: Yes"** o **"A hypervisor has been detected"**. Si no aparece, habilita Intel VT-x / AMD-V en el firmware, activa **Plataforma de máquina virtual** y **Hyper-V** en las características de Windows y reinicia.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Elige tu paquete

La línea base actual es **v2.3.0** (publicada el 2026-11-29). La siguiente tabla es la matriz oficial de siete paquetes, con los tamaños de archivo registrados en las [notas de la versión v2.3.0](RELEASE_NOTES_v2.3.0.md).

| Paquete | Servicios de Google | Root (Magisk v31.1) | Tamaño aprox. | Ideal para |
| :--- | :---: | :---: | ---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | 1304.6 MB | Una instalación limpia estilo AOSP, sin servicios de Google ni root |
| `OpenWSA-v2.3.0-GMS-x64.zip` | Mínimos | — | 1304.7 MB | **La mayoría de la gente**: Play Store y Play Services sin root |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | Sí | 1304.8 MB | Usuarios avanzados que quieren root sin servicios de Google |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | Mínimos | Sí | 1304.9 MB | Usuarios avanzados que quieren servicios de Google y root |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | Ambas imágenes | 100.9 MB | `stock_boot.img`, `magisk_v31.1_patched_boot.img`, archivos VHDX y el núcleo Linux 6.6 para reparación manual |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Añade GMS | — | 529.2 MB | Añadir servicios de Google a una instalación Stock mediante la recuperación |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Quita GMS | — | 529.2 MB | Devolver una instalación GMS a un estado sin GMS mediante la recuperación |

- **GMS** = Google Mobile Services: Google Play Store, Google Play Services y Google Services Framework. Es un conjunto mínimo, no una experiencia completa de Google.
- **Magisk** es una solución de root opcional para usuarios avanzados. Las compilaciones con Magisk instalan **Magisk Manager v31.1** como aplicación de usuario normal en el primer arranque; Zygisk está desactivado por defecto. Si no necesitas root específicamente, elige una compilación sin Magisk.
- **Los complementos** se flashean desde la recuperación; no se instalan con `Run-Install.cmd`.
- **¿No estás seguro?** Lee [¿Qué descarga debo elegir?](docs/START_HERE.md#which-download-should-i-choose) o las [preguntas frecuentes](docs/FAQ.md#which-package-should-i-install).

> [!IMPORTANT]
> **Compilaciones Magisk:** nunca vuelvas a bloquear el cargador de arranque mientras haya instalada una imagen de arranque parcheada con Magisk. Restaura `stock_boot.img` primero si alguna vez quieres volver a bloquearlo. Consulta [Flasheo y recuperación](docs/FLASHING_AND_RECOVERY.md#bootloader-lock-state).

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Descarga y verificación

> [!NOTE]
> **Estado de la publicación:** los archivos de v2.3.0 se están preparando para subirlos a la página de [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) de este repositorio. Los nombres de paquete, tamaños y pasos de verificación que ves aquí describen la matriz oficial de la versión v2.3.0, para que puedas reconocer los archivos correctos en cuanto aparezcan. Los archivos anteriores de v2.3.0 también se describen en las [notas de la versión](RELEASE_NOTES_v2.3.0.md) y en el [registro de cambios](CHANGELOG.md).

1. Abre la página de [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) del repositorio.
2. Descarga el paquete que quieras **y** `SHA256SUMS.txt`.
3. Abre PowerShell en tu carpeta Descargas y compara los hashes:

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

El **hash calculado debe coincidir** con la entrada de `SHA256SUMS.txt` (sin distinguir mayúsculas). Si no coincide, borra el archivo y descárgalo de nuevo: nunca instales un archivo cuyo checksum falle.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Instalación en cuatro pasos

> [!IMPORTANT]
> Necesitas permisos de administrador en este PC. El instalador confía en el certificado de firma de código del proyecto, registra el paquete de la aplicación y prepara los discos de Android.

1. **Descarga** el paquete elegido y `SHA256SUMS.txt`, y verifica el checksum.
2. **Extrae el ZIP en una carpeta permanente**, por ejemplo `D:\OpenWSA`. No uses `C:\Program Files`, una carpeta temporal, una unidad de red ni una ruta que pienses renombrar más adelante.
3. **Ejecuta `Run-Install.cmd`** desde la carpeta extraída y acepta la petición de administrador.
4. **Espera al primer arranque** (de uno a tres minutos). Se abre Configuración de Android, las aplicaciones e iconos se sincronizan y ya puedes instalar APK.

<details>
<summary><strong>Mira dentro del instalador: qué hace realmente <code>Install.ps1</code></strong></summary>

El archivo de la versión incluye un instalador PowerShell en texto plano generado por [`scripts/build_release_matrix.py`](scripts/build_release_matrix.py). Nunca necesita conexión de red. Extracto: la cabecera y los pasos 1 y 3–4 del `Install.ps1` generado (se omiten las líneas cian de `Write-Host` del banner y el paso 2):

```powershell
#Requires -RunAsAdministrator
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Trust CN=OpenWsa code-signing certificate
$cer = Join-Path $root "OpenWsa.cer"
if (Test-Path $cer) {
    Write-Host "[1/4] Installing OpenWsa.cer into LocalMachine\Root & TrustedPeople..."
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\Root" | Out-Null
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\TrustedPeople" | Out-Null
    Write-Host "      Certificate trusted successfully." -ForegroundColor Green
} else {
    Write-Warning "OpenWsa.cer not found; skipping certificate import."
}

# 3. Register MSIX package from extracted folder & seed LocalCache VHDX files if missing
$manifest = Join-Path $root "AppxManifest.xml"
if (-not (Test-Path $manifest)) {
    throw "AppxManifest.xml not found in $root"
}
Write-Host "[3/4] Registering OpenWsa package & seeding LocalCache..."
Add-AppxPackage -Register $manifest -ForceApplicationShutdown
$pkg = Get-AppxPackage -Name "OpenWsa.AndroidSubsystem" -ErrorAction SilentlyContinue
if ($pkg) {
    $localCache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
    New-Item -ItemType Directory -Force -Path $localCache,(Join-Path $localCache "SharedTemp") | Out-Null
    foreach ($disk in @("userdata.vhdx", "metadata.vhdx")) {
        $srcDisk = Join-Path $root $disk
        $dstDisk = Join-Path $localCache $disk
        if ((Test-Path $srcDisk) -and -not (Test-Path $dstDisk)) {
            Copy-Item $srcDisk $dstDisk -Force
            Write-Host "      Seeded $disk -> LocalCache" -ForegroundColor Cyan
        }
    }
}
Write-Host "      Package registered successfully." -ForegroundColor Green

# 4. Launch OpenWsa Settings + auto-start Android Settings on first install so all Android apps & icons sync automatically!
Write-Host "[4/4] Launching OpenWsa Settings & initializing Android subsystem..."
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa-settings:"
Start-Sleep -Seconds 1
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa://com.android.settings"
```

El paso 2, que se ejecuta entre esos dos bloques, limpia las sobrescrituras COM ProxyStub por usuario que dejan las instalaciones antiguas o movidas y pone los valores de política de instalación de aplicaciones externas `AllowAllTrustedApps` y `AllowDevelopmentWithoutDevLicense` en `1`.

La explicación completa paso a paso, la verificación, las actualizaciones y la desinstalación limpia están en la [Guía de instalación](docs/INSTALLATION.md).

</details>

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Primer arranque

- El primer arranque tarda **de uno a tres minutos** mientras Android se inicializa. Los arranques posteriores son más rápidos.
- Se abre Configuración de Android para que las aplicaciones e iconos se sincronicen. Puedes cerrarla cuando aparezca el escritorio.
- En las compilaciones Magisk, **Magisk Manager v31.1** se instala como aplicación de usuario en este primer arranque. Ábrela, activa **Zygisk** solo si alguna aplicación lo necesita y reinicia Open WSA Next desde OpenWsa Settings.
- El **acceso a la red local** está desactivado por defecto. Actívalo solo para transmitir, para dispositivos inteligentes o para servidores de la LAN, y vuelve a desactivarlo después.

### Verifica la firma

Los binarios publicados están firmados con Authenticode (`CN=OpenWsa`) y sellados con marca de tiempo RFC3161. Después de instalar, comprueba cualquier binario del anfitrión:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Esperado: **Status** `Valid`, sujeto del firmante `CN=OpenWsa`, huella digital `BA9CDD33F937F4DC41C05C72512557AAD21499E6`. Los detalles completos del certificado y el proceso para informar de vulnerabilidades están en [SECURITY.md](SECURITY.md).

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Uso

### Tareas cotidianas

| Tarea | Cómo |
| :--- | :--- |
| **Instalar una aplicación Android** | Haz doble clic en un APK, arrástralo a una ventana de Open WSA Next o usa el instalador de APK integrado en OpenWsa Settings. |
| **Redimensionar o mover una ventana** | Arrastra los bordes o esquinas de la ventana o usa los controles normales de Windows. Las ventanas de las aplicaciones se redimensionan en vivo sin reiniciarse. |
| **Compartir archivos con Android** | Abre `/sdcard/Windows` en Android: se asigna directamente a tu carpeta de usuario de Windows. |
| **Cambiar idioma, GPU, memoria o ciclo de vida** | Abre **OpenWsa Settings** (anclada al inicio después de la instalación). La interfaz admite ocho idiomas más Seguir a Windows. |
| **Llegar a la red local** | **OpenWsa Settings → Avanzado → Puentes y uso compartido → Acceso a la red local**. Desactivado por defecto; vuelve a desactivarlo cuando termines. |
| **Conectar con ADB** | Activa ADB en OpenWsa Settings y ejecuta `adb connect 127.0.0.1:58526`. |
| **Abrir el menú de arranque** | Mantén **Shift** durante la pantalla de arranque en frío o ejecuta `OpenWsaRecovery.exe --mode recovery`. |
| **Actualizar** | Sustituye los archivos extraídos de la aplicación por la nueva compilación, conserva `LocalCache\userdata.vhdx` y `LocalCache\metadata.vhdx` y vuelve a ejecutar `Run-Install.cmd`. |
| **Desinstalar** | Sigue los pasos de desinstalación limpia en [Instalación](docs/INSTALLATION.md#clean-uninstall). |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Orientación rápida para desarrolladores

Open WSA Next son dos sistemas que hablan mediante un contrato deliberadamente pequeño. Lee primero estos cinco archivos y el resto del repositorio se vuelve fácil de recorrer:

| Lee esto | Por qué |
| :--- | :--- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | El contrato completo de componentes: cada proceso, cada canal, cada disco y cada puerto. |
| [`src/Common/DeviceHostIpcProtocol.h`](src/Common/DeviceHostIpcProtocol.h) | El protocolo de códigos de operación unidireccional entre el shell de escritorio y el host de dispositivos. |
| [`src/Service/VmConfigBuilder.cpp`](src/Service/VmConfigBuilder.cpp) | Cómo se ensambla la VM de Hyper-V: línea de comandos del núcleo, los ocho discos VHDX en orden de LUN, SDDL de HvSocket y recursos compartidos 9p. |
| [`src/Client/DisplayHost.cpp`](src/Client/DisplayHost.cpp) | La cadena de intercambio al techo del monitor y la ruta de redimensionado en vivo con `IDCompositionVisual::SetClip`. |
| [`src/Common/RomFlasher.h`](src/Common/RomFlasher.h) | El contrato de flasheo, reversión y paquetes `openwsa-rom-v1` en una sola cabecera. |

```powershell
# Build every host binary in Release|x64 (Visual Studio 2022 + Windows 11 SDK 10.0.26100.0)
.\build.ps1

# Build the COM proxy/stub DLL (WsaProxy.dll) separately
.\src\Proxy\build_proxy.ps1
```

La cadena de herramientas completa, la compilación del invitado, la configuración del núcleo, la autoprueba de localización y los pasos de firma están en [Compilación desde el código fuente](docs/BUILDING.md).

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Puertos y puntos de conexión

| Puerto | Protocolo | Dirección | Propósito |
| :--- | :--- | :--- | :--- |
| `58526` | TCP (bucle local `127.0.0.1` / `[::1]`) | Anfitrión → invitado `vsock:5555` y ADB de recuperación | ADB (`adb connect 127.0.0.1:58526`) e instalación por sideload en recuperación |
| `5554` | TCP (bucle local `127.0.0.1`) | Anfitrión → recuperación / `fastbootd` | Protocolo fastboot (`fastboot -s tcp:127.0.0.1:5554 …`) |
| `58532` | TCP (interno, permitido por WFP) | Anfitrión ↔ invitado | Puente del anfitrión con SystemUI de Open WSA Next (idioma, tema, volumen, SMTC, Hello, privacidad) |
| `22510` | vsock (Hyper-V HvSocket) | Invitado → anfitrión | Puente JSON-RPC de Bluetooth (`openwsa-bt-v1`) |
| `22511` | vsock (Hyper-V HvSocket) | Invitado → anfitrión | Puente JSON-RPC de Wi-Fi (`openwsa-wifi-v1`, solo lectura) |

Los puertos están enlazados a **bucle local o canales virtuales internos** por defecto. No los expongas a redes no confiables. Detalles: [Redes y puentes](docs/NETWORKING_AND_BRIDGES.md).

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

### Muestra de código

Cada guía de este repositorio explica sus conceptos junto al código real. Empieza por estas cuatro:

| Guía | Código real que leerás | Qué aprenderás |
| :--- | :--- | :--- |
| [Arquitectura](docs/ARCHITECTURE.md) | `DeviceHostIpcProtocol.h`, `VmConfigBuilder.cpp`, `openwsa_mount_shared.c`, `HcnNetworkManager.cpp`, `DisplayHost.cpp` | Cómo cooperan cinco procesos del anfitrión y el invitado Android: procesos → carpetas de código → canales → puertos, secuencia de arranque, diseño de discos y modelo de seguridad. |
| [Compilación desde el código fuente](docs/BUILDING.md) | `build.ps1`, `src/Proxy/build_proxy.ps1`, `guest/hals/build_composer3.sh`, `guest/init/build_guest_init.sh`, `OpenWsaI18n.h` | Cómo compilar los binarios del anfitrión, las HAL, el initrd y el núcleo, y cómo funciona la autoprueba de localización 243 × 8. |
| [PTPDA](docs/PTPDA.md) | Capas de arquitectura documental, secciones obligatorias, etiquetas de estado, reglas de diagramas y el contrato de documentación para desarrolladores | Cómo se estructura de forma coherente el Markdown de Open WSA Next en README, guías, políticas y notas de versión. |
| [Componentes de documentación](docs/DOCS_COMPONENTS.md) | HTML y CSS para cabeceras hero, filas de insignias, tarjetas de aviso, cuadrículas de funciones, tablas comparativas, bloques de código plegables, líneas de tiempo, tarjetas de estadísticas y notas que se adaptan a temas claros y oscuros | Cómo escribir documentación que parezca diseñada, y exactamente qué renderiza GitHub frente a lo que solo funciona donde tú controlas la hoja de estilos. |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Centro de documentación

| Soy… | Empieza aquí | Después lee |
| :--- | :--- | :--- |
| **Un usuario nuevo** | [Empieza aquí](docs/START_HERE.md) | [Instalación](docs/INSTALLATION.md) · [Preguntas frecuentes](docs/FAQ.md) · [Glosario](docs/GLOSSARY.md) |
| **Un usuario avanzado o creador de ROM** | [Flasheo y recuperación](docs/FLASHING_AND_RECOVERY.md) | [Guía de ROM personalizadas](docs/CUSTOM_ROM_GUIDE.md) · [GPU y pantalla](docs/GPU_AND_DISPLAY.md) · [Redes y puentes](docs/NETWORKING_AND_BRIDGES.md) |
| **Un desarrollador** | [Arquitectura](docs/ARCHITECTURE.md) | [Compilación desde el código fuente](docs/BUILDING.md) · [Inventario del código](SOURCE_INVENTORY.md) · [Contribuir](CONTRIBUTING.md) |
| **Un colaborador o traductor** | [Contribuir](CONTRIBUTING.md) | [Política de traducción](docs/i18n/README.md) · [Componentes de documentación](docs/DOCS_COMPONENTS.md) · [Código de conducta](CODE_OF_CONDUCT.md) |

- **Mapa completo de la documentación:** [docs/README.md](docs/README.md)
- **Resúmenes visuales:** [arquitectura](docs/ARCHITECTURE.md) · [secuencia de arranque](docs/ARCHITECTURE.md#boot-sequence) · [tubería de visualización](docs/GPU_AND_DISPLAY.md) · [flasheo y recuperación](docs/FLASHING_AND_RECOVERY.md) · [procesos del anfitrión](docs/ARCHITECTURE.md#processes-folders-and-roles) · [mapa del repositorio](docs/ARCHITECTURE.md#repository-map) · [sistema de diseño](DESIGN.md)
- **Sitio web de documentación solo Markdown:** generado desde `docs/` por GitHub Pages con Jekyll y un tema estándar — [docs/README.md](docs/README.md) o en línea en [open-source-wsa.github.io/Open-WSA-Next](https://open-source-wsa.github.io/Open-WSA-Next/)
- **Resumen para asistentes de IA y motores de respuestas:** [llms.txt](https://open-source-wsa.github.io/Open-WSA-Next/llms.txt) resume los datos, límites y comparativas de Open WSA Next y enlaza todas las guías.
- **Notas de la versión e historial:** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)
- **Legal e inventario:** [NOTICE](NOTICE) · [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) · [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md)

### HTML y CSS dentro de Markdown

La documentación de Open WSA Next se escribe en Markdown, pero no se queda en texto plano. GitHub renderiza un subconjunto seguro de HTML directamente dentro de los archivos `.md`, así que estas guías incrustan tarjetas HTML en vivo, bloques `<details>` plegables, atajos `<kbd>` y elementos `<picture>`, y además muestran el código HTML y CSS fuente en bloques de código cercados para que puedas copiarlo. Todas las guías siguen la [arquitectura de documentación PTPDA](docs/PTPDA.md). El kit completo para copiar y pegar está en la [biblioteca de componentes de documentación](docs/DOCS_COMPONENTS.md).

**HTML en vivo**: esta fila de estadísticas es HTML sin procesar que GitHub renderiza ahora mismo:

<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>

**El HTML que hay detrás**: copia, pega y edita:

```html
<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>
```

**CSS opcional para la misma tarjeta en tu propio renderizador**: GitHub elimina los bloques `<style>` de Markdown y el sitio de documentación usa solo su tema de Jekyll, así que este CSS se muestra como ejemplo para copiar:

```css
.stat-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.stat-card {
  padding: 18px 16px;
  text-align: center;
  background: linear-gradient(160deg, #101e35 0%, #0b1628 58%, #0a1322 100%);
  border: 1px solid rgba(148, 197, 255, 0.13);
  border-radius: 14px;
}

.stat-card strong {
  display: block;
  font-size: 1.6rem;
  background: linear-gradient(100deg, #6ee7b7 0%, #34d399 22%, #22d3ee 52%, #60a5fa 84%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stat-card span {
  color: #a5bbd6;
  font-size: 0.8rem;
}
```

> [!NOTE]
> GitHub conserva HTML semántico como `<table>`, `<details>`, `<kbd>`, `<picture>`, `<sub>`, `<sup>` e `<img>`, y elimina `<style>`, `<script>` y los atributos `style="…"` en línea. [DOCS_COMPONENTS.md](docs/DOCS_COMPONENTS.md) enumera exactamente qué sobrevive y qué no, con un ejemplo en vivo y el código fuente de cada componente.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Notas de compatibilidad

- **Invitado x64 con traducción ARM**: Android se ejecuta como `x86_64`; las aplicaciones `arm64-v8a` y `armeabi-v7a` se ejecutan mediante traducción binaria en los archivos publicados. Las aplicaciones con comprobaciones estrictas antiemulador, anticheat o de núcleo ARM pueden negarse a ejecutarse.
- **Cobertura de GPU**: el renderizado multi-GPU de copia cero está verificado en hardware Intel UHD + NVIDIA GeForce. AMD Radeon, Intel Arc y controladores WDDM más antiguos están menos probados. Si Vulkan causa fallos gráficos, configura **Avanzado → Puentes y uso compartido → Controlador Vulkan → Ninguno** para usar OpenGL ES mediante ANGLE y luego informa del problema con los registros.
- **RAM y WSL2**: en equipos de 8–12 GB, evita cargas pesadas de WSL2 mientras Android está en ejecución; ambos comparten la memoria de Hyper-V.
- **Play Integrity y DRM**: GMS mínimo ofrece Play Store y Play Services, pero Play Integrity respaldado por hardware y Widevine L1 no se pueden garantizar dentro de una máquina virtual.
- **Firma de código**: los binarios oficiales del anfitrión están firmados con Authenticode y sellados con marca de tiempo. Windows SmartScreen puede avisar en la primera descarga; el instalador confía en el certificado incluido. Consulta [SECURITY.md](SECURITY.md).
- **Ruta de instalación fija**: mover la carpeta extraída después de instalar puede romper el registro del paquete y los accesos directos. Vuelve a ejecutar `Run-Install.cmd` desde la nueva ubicación si la mueves.
- **Archivos iniciales de v2.3.0**: los primeros archivos necesitaban el Hotfix Patch 1 para `0x80070002` y `0xC0350005`. El instalador y el servicio actuales de v2.3.0 incluyen ambas correcciones; si tienes una extracción antigua, lee las [notas de la versión](RELEASE_NOTES_v2.3.0.md).

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Hoja de ruta

| Estado | Elemento | Notas |
| :--- | :--- | :--- |
| ✅ Disponible en v2.3.0 | Redimensionado en vivo sin reconstrucción, selección de GPU múltiple, interfaz en 8 idiomas, matriz de 7 paquetes, firma de código, cargador de arranque / recuperación / `fastbootd` integrados e instantáneas de reversión | Consulta el [registro de cambios](CHANGELOG.md) y las [notas de la versión](RELEASE_NOTES_v2.3.0.md). |
| 🧭 Planificado / investigación | Portar **LineageOS** (Android 17 y 18) al contrato de hardware virtual de Open WSA Next y publicar compilaciones mediante GitHub Actions | Seguido como esfuerzo de investigación y portabilidad; sin fecha de publicación. |
| 🧭 Planificado / investigación | Mejorar la compatibilidad con AMD Radeon e Intel Arc y probar configuraciones multimonitor con DPI mixto | Los problemas abiertos se listan en el [plan de compatibilidad de GPU](docs/GPU_COMPATIBILITY_PLAN.md). |
| 🧭 Planificado / investigación | Ampliar la compatibilidad con Bluetooth, cámara, mandos de juego y mapeo de teclas; completar la integración del invitado para los puentes de Bluetooth y Wi-Fi | Los puentes del anfitrión existen en v2.3.0; la HAL y el demonio del invitado son la etapa 1F del [plan de puentes](docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md). |
| 🧭 Planificado / investigación | Añadir CI automatizada y compilaciones de publicación reproducibles | Los pasos de compilación y publicación son actualmente scripts documentados. |
| 🧭 Planificado / investigación | Evaluar la compatibilidad con anfitriones **Windows ARM64** en una futura versión mayor | La pila anfitriona actual es solo para Windows 11 x64. |

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Contribuir

Las contribuciones son bienvenidas: código, documentación, traducciones, informes de pruebas y resultados de hardware.

1. Lee [CONTRIBUTING.md](CONTRIBUTING.md) y sigue el [Código de conducta](CODE_OF_CONDUCT.md).
2. Elige una [incidencia abierta](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) o abre una con la plantilla de informe de error o de solicitud de función.
3. Compila con [docs/BUILDING.md](docs/BUILDING.md), mantén `Release|x64` sin advertencias y describe cómo lo probaste en Open WSA Next real.
4. Abre una pull request usando la plantilla del repositorio.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Seguridad

**¿Encontraste un problema de seguridad?** Infórmalo en privado a través de los [avisos de seguridad de GitHub](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new). Nunca abras una incidencia pública para una vulnerabilidad. La política completa —certificado de firma, comandos de verificación, valores de aislamiento de red por defecto, alcance y expectativas de divulgación— está en [SECURITY.md](SECURITY.md).

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Licencia

El código fuente, los scripts y la documentación originales de este repositorio están bajo la **Licencia Apache 2.0**; consulta [LICENSE](LICENSE) y [NOTICE](NOTICE).

Los componentes de terceros conservan sus propias licencias. El núcleo Linux 6.6 LTS es **GPL-2.0-only**; Magisk v31.1 (solo en los paquetes Magisk y Boot-Tools) es **GPL-3.0-only**; AOSP, gfxstream y Vulkan-Loader son Apache-2.0; ANGLE es BSD-3-Clause; Windows App SDK / WinUI 3 es MIT. Los binarios propietarios opcionales de algunos archivos publicados (GMS mínimo / Google Play, Intel Houdini) siguen siendo propiedad de sus respectivos dueños y **no** están en este repositorio Git. Lee [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) para el desglose completo.

Open WSA Next es un proyecto comunitario independiente y **no está afiliado, respaldado ni patrocinado por Microsoft Corporation, Google LLC ni Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk y otras marcas pertenecen a sus respectivos dueños.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Contacto

**Mantenedor:** ITS Engineer ([@itsengineer](https://github.com/itsengineer))  
**Organización:** [Open-Source-WSA](https://github.com/Open-Source-WSA)  
**Repositorio:** [github.com/Open-Source-WSA/Open-WSA-Next](https://github.com/Open-Source-WSA/Open-WSA-Next)  
**Incidencias y solicitudes de funciones:** [GitHub Issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)  
**Informes de seguridad:** [avisos de seguridad de GitHub](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new) (privado)

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## Agradecimientos

- **Best-README-Template** de [othneildrew](https://github.com/othneildrew/Best-README-Template) (Unlicense): la arquitectura de secciones sobre la que se construye este README.
- **OpenWsa**: el proyecto original sobre el que se construye este repositorio; la atribución requerida se conserva en [NOTICE](NOTICE).
- **Los componentes de código abierto** que hacen posible el invitado: AOSP, la comunidad del núcleo Linux, gfxstream, ANGLE, Vulkan-Loader, Windows App SDK, Magisk y las muchas bibliotecas enumeradas en [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
- **Cada colaborador y probador** que informa de una GPU, una compilación de Windows o un error: los informes de hardware son la forma en que mejora la compatibilidad.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

---

<div align="center">

**[Volver arriba](#readme-top)** · [Centro de documentación](docs/README.md) · [Empieza aquí](docs/START_HERE.md) · [Informa de un error](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · [Sitio de documentación](https://open-source-wsa.github.io/Open-WSA-Next/)

<sub>Open WSA Next línea base v2.3.0 · Android 15 QPR2 (API 35) · Linux 6.6 LTS · Apache-2.0 · Mantenido por ITS Engineer</sub>

</div>
