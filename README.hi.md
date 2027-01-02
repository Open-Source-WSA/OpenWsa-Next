<a id="readme-top"></a>

<div align="center">

<img src="docs/assets/docs-hero.svg" alt="Open WSA Next हीरो बैनर: बाईं ओर मौजूदा एनिमेटेड लोगो, और टैगलाइन Android apps, native Windows windows के साथ टाइप होता शीर्षक Open WSA Next" width="100%" />

# Open WSA Next

**Android ऐप्स, मूल Windows विंडो में।**

**Windows 11 x64** के लिए एक स्वतंत्र, ओपन-सोर्स **Android 15 QPR2 (API 35)** सबसिस्टम — और Microsoft के बंद हो चुके Windows Subsystem for Android (WSA) का समुदाय-निर्मित विकल्प — हर Android ऐप एक असली, रीसाइज़ होने वाली डेस्कटॉप विंडो में, आपके Windows ऐप्स के ठीक बगल में चलता है।

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
![Android](https://img.shields.io/badge/Android-15%20QPR2%20%28API%2035%29-3DDC84.svg)
![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)
![Platform](https://img.shields.io/badge/Windows-11%20x64%20%28WinUI%203%29-0078D4.svg)
![Host](https://img.shields.io/badge/Host-C%2B%2B20%20%C2%B7%20WinUI%203%20%C2%B7%20DirectComposition-7C3AED.svg)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)
[![Docs site](https://img.shields.io/badge/Docs-open--source--wsa.github.io-2dd4bf.svg)](https://open-source-wsa.github.io/Open-WSA-Next/)
![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)
![README languages](https://img.shields.io/badge/README-4%20languages-F59E0B.svg)

**भाषाएँ:** [English](README.md) · **हिन्दी** · [简体中文](README.zh-CN.md) · [Español](README.es.md)

**दस्तावेज़ देखें »** [शुरुआत करें](docs/START_HERE.md) · [इंस्टॉलेशन](docs/INSTALLATION.md) · [आर्किटेक्चर](docs/ARCHITECTURE.md) · [बिल्डिंग](docs/BUILDING.md)
**बग मिला?** [बग रिपोर्ट करें](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · **कोई विचार है?** [फ़ीचर का अनुरोध करें](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)

</div>

> [!TIP]
> **नए हैं? [सरल भाषा गाइड](docs/START_HERE.md) से शुरू करें।** यह बताती है कि Open WSA Next क्या है, कौन सा डाउनलोड चुनें, इंस्टॉल कैसे करें, रोज़मर्रा के काम, सुरक्षा और हर कठिन शब्द — बिना डेवलपर होने की ज़रूरत के। हर गाइड का पूरा नक्शा [दस्तावेज़ हब](docs/README.md) में है।

---

<details>
<summary><strong>विषय-सूची</strong></summary>

- [परियोजना के बारे में](#परियोजना-के-बारे-में)
  - [Open WSA Next क्या है?](#open-wsa-next-क्या-है)
  - [Open WSA Next ही क्यों?](#open-wsa-next-ही-क्यों)
  - [यह किसके लिए है?](#यह-किसके-लिए-है)
  - [मुख्य विशेषताएँ](#मुख्य-विशेषताएँ)
  - [विज़ुअल टूर](#विज़ुअल-टूर)
  - [निर्माण में प्रयुक्त तकनीक](#निर्माण-में-प्रयुक्त-तकनीक)
- [शुरुआत करें](#शुरुआत-करें)
  - [आवश्यकताएँ](#आवश्यकताएँ)
  - [अपना पैकेज चुनें](#अपना-पैकेज-चुनें)
  - [डाउनलोड करें और सत्यापित करें](#डाउनलोड-करें-और-सत्यापित-करें)
  - [चार चरणों में इंस्टॉल करें](#चार-चरणों-में-इंस्टॉल-करें)
  - [पहला बूट](#पहला-बूट)
  - [हस्ताक्षर सत्यापित करें](#हस्ताक्षर-सत्यापित-करें)
- [उपयोग](#उपयोग)
  - [रोज़मर्रा के काम](#रोज़मर्रा-के-काम)
  - [डेवलपर के लिए त्वरित परिचय](#डेवलपर-के-लिए-त्वरित-परिचय)
  - [पोर्ट और एंडपॉइंट](#पोर्ट-और-एंडपॉइंट)
  - [कोड शोकेस](#कोड-शोकेस)
- [दस्तावेज़ हब](#दस्तावेज़-हब)
  - [Markdown में HTML और CSS](#markdown-में-html-और-css)
- [संगतता नोट्स](#संगतता-नोट्स)
- [रोडमैप](#रोडमैप)
- [योगदान](#योगदान)
- [सुरक्षा](#सुरक्षा)
- [लाइसेंस](#लाइसेंस)
- [संपर्क](#संपर्क)
- [आभार](#आभार)

</details>

---

## परियोजना के बारे में

### Open WSA Next क्या है?

**Open WSA Next, Microsoft के Windows Subsystem for Android (WSA) का एक ओपन-सोर्स विकल्प है: यह आपको Windows 11 पीसी पर Android ऐप्स सामान्य, रीसाइज़ करने योग्य डेस्कटॉप विंडो में चलाने देता है।**

हर Android ऐप को अपनी Windows विंडो मिलती है — टाइटल बार, टास्कबार बटन और Alt+Tab सपोर्ट के साथ। आप उसे किसी भी आकार तक खींच सकते हैं, मॉनिटरों के बीच ले जा सकते हैं, Windows कीबोर्ड से कॉपी-पेस्ट कर सकते हैं और साथ ही अपने Windows डेस्कटॉप पर काम करते रह सकते हैं।

अंदर एक हल्की **Hyper-V वर्चुअल मशीन** **Linux 6.6 LTS** कर्नेल पर **Android 15 QPR2** चलाती है। शून्य से बना **C++20 / WinUI 3** होस्ट स्टैक विंडो, ग्राफ़िक्स, ऑडियो, डिवाइस, नेटवर्क नीति और खुद VM को संभालता है — और फिर Android को Windows से ऐसे जोड़ता है कि वह विंडो के अंदर के फ़ोन स्क्रीन जैसा नहीं, बल्कि आपके डेस्कटॉप का हिस्सा लगता है।

| परत | यह क्या है | यह कहाँ रहती है |
| :--- | :--- | :--- |
| **Windows होस्ट** | पाँच सहयोगी प्रोसेस और साझा लाइब्रेरी: सेटिंग्स, डेस्कटॉप विंडो, डिवाइस वर्चुअलाइज़ेशन, VM लाइफ़साइकिल और रिकवरी | `src/` |
| **VM सीमा** | छोटे, तय चैनलों का समूह: `virtio-gpu` + gfxstream, HvSocket, VirtioFS / 9p, HCN + WFP, ADB और fastbootd के लिए लूपबैक TCP | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#the-vm-boundary-channels) |
| **Android गेस्ट** | Android 15 QPR2 (API 35), `x86_64`, कस्टम HAL, Freeform शेल विंडो मैनेजर, init टूल और SELinux नीति के साथ | `OpenWsaSystemUI/`, `guest/`, `android/`, `sepolicy/`, `kernel/` |

> [!NOTE]
> Open WSA Next एक स्वतंत्र समुदाय परियोजना है। यह **Microsoft Corporation, Google LLC, या Intel Corporation से संबद्ध, समर्थित या प्रायोजित नहीं है**। देखें [लाइसेंस](#लाइसेंस)।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### Open WSA Next ही क्यों?

Microsoft ने मार्च 2025 में अपने Windows Subsystem for Android (WSA) का समर्थन बंद कर दिया। Open WSA Next, Windows 11 x64 के लिए एक स्वतंत्र, ओपन-सोर्स WSA विकल्प है: इसमें Microsoft का क्लोज़्ड-सोर्स होस्ट शामिल नहीं है, और इसका लक्ष्य Android 13 के बजाय Android 15 QPR2 है। समुदाय WSA रीपैक (जैसे WSABuilds और MagiskOnWSA) Microsoft की WSA इमेज में Google सेवाएँ या रूट जोड़ते हैं, उपभोक्ता Android एमुलेटर (जैसे BlueStacks, LDPlayer और Google Play Games on PC) आमतौर पर क्लोज़्ड-सोर्स और गेम-केंद्रित होते हैं, और Linux Android रनटाइम (जैसे Waydroid और Anbox) के लिए Linux डेस्कटॉप चाहिए। नीचे दी गई तालिका दायरे की ईमानदार तुलना करती है।

| | आधिकारिक WSA (Microsoft) | समुदाय WSA रीपैक | Android एमुलेटर | Linux Android रनटाइम | **Open WSA Next** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **होस्ट स्टैक** | क्लोज़्ड-सोर्स Microsoft होस्ट (मार्च 2025 में सपोर्ट समाप्त) | नीचे Microsoft का क्लोज़्ड-सोर्स होस्ट | मालिकाना एमुलेटर इंजन | Linux कंटेनर / Wayland होस्ट | **Apache-2.0 के तहत शून्य से बना खुला C++20 होस्ट** |
| **Android आधार** | Android 13 | रीपैक के अनुसार बदलता है | विक्रेता के अनुसार बदलता है | इमेज के अनुसार बदलता है | **Linux 6.6 LTS पर Android 15 QPR2 (API 35)** |
| **विंडो मॉडल** | प्रति-ऐप विंडो | प्रति-ऐप विंडो | एक बड़ी एमुलेटर विंडो (कई इंस्टेंस) | अलग Wayland विंडो | **प्रति-ऐप विंडो, ज़ीरो-रिबिल्ड लाइव रीसाइज़** |
| **आपका GPU** | सीमित विकल्प | सीमित विकल्प | वर्चुअलाइज़्ड GPU | होस्ट GPU पासथ्रू | **हाई परफ़ॉर्मेंस, पावर सेविंग या ख़ास एडाप्टर; ANGLE फ़ॉलबैक** |
| **प्राइवेसी डिफ़ॉल्ट** | Microsoft टेलीमेट्री और सेवाएँ | रीपैक पर निर्भर | अक्सर स्टोर और विज्ञापन साथ आते हैं | होस्ट नेटवर्क | **डिफ़ॉल्ट रूप से WFP आइसोलेशन; LAN वैकल्पिक** |
| **रूट और Google सेवाएँ** | उपयोगकर्ता चुन नहीं सकता | रीपैक में पहले से तय | साथ बंडल या साइडलोड | रूट उपलब्ध | **अलग Stock, GMS, Magisk और GMS+Magisk पैकेज** |
| **रिकवरी और ROM** | नहीं | आमतौर पर नहीं | केवल विक्रेता टूल | Linux पर इमेज फ़्लैशिंग | **अंतर्निहित बूटलोडर, AOSP Recovery, `fastbootd`, रोलबैक स्नैपशॉट, `openwsa-rom-v1`** |
| **किसके लिए सबसे अच्छा** | Windows 11 पर टिके उपयोगकर्ता | Microsoft होस्ट चाहने वाले | एंटी-चीट वाले गेम | Linux डेस्कटॉप उपयोगकर्ता | **खुले, Windows-नेटिव Android विंडो चाहने वाले लोग** |

**क्या अलग है, और आपके लिए इसका क्या मतलब है:**

| क्या अलग है | आपके लिए इसका मतलब |
| :--- | :--- |
| **असली Windows विंडो, लाइव रीसाइज़िंग** | हर ऐप का डिस्प्ले मॉनिटर की अधिकतम सीमा पर बनता है और DirectComposition से विंडो तक क्लिप होता है। विंडो का किनारा खींचने पर Android ऐप को उसी जगह फिर से लेआउट करता है — कोई डिस्प्ले हॉट-प्लग नहीं, ऐप रीस्टार्ट नहीं, काली स्क्रीन नहीं। |
| **खुला होस्ट स्टैक** | Windows के बाइनरी, Android इंटीग्रेशन कोड, बूटलोडर, रिकवरी वातावरण और रिलीज़ टूलिंग सब Apache-2.0 के तहत सार्वजनिक रूप से विकसित होते हैं। किसी प्रोप्राइटरी Microsoft होस्ट की ज़रूरत नहीं। |
| **आपका GPU, आपकी पसंद** | हाई परफ़ॉर्मेंस (डिस्क्रीट), पावर सेविंग (इंटीग्रेटेड) या कोई ख़ास एडाप्टर चुनें। रेंडरिंग Direct3D 11, ANGLE और Vulkan के बीच WDDM 2.0+ NT हैंडल के ज़रिए ज़ीरो-कॉपी रास्ता लेती है, और ड्राइवर बिगड़ने पर OpenGL ES का फ़ॉलबैक है। |
| **Windows-नेटिव इंटीग्रेशन** | साझा फ़ोल्डर, क्लिपबोर्ड, नोटिफिकेशन, सिस्टम मीडिया कंट्रोल, टास्कबार वॉल्यूम, Windows Hello बायोमेट्रिक्स, मूल TSF इनपुट विधि और Windows का पालन करने वाली Material You थीम। |
| **डिफ़ॉल्ट रूप से निजी** | सख़्त Windows Filtering Platform आइसोलेशन Android को आपके होस्ट या लोकल नेटवर्क तक पहुँचने से रोकता है, जब तक आप Local network access चालू न करें। Google सेवाएँ और रूट वैकल्पिक पैकेज हैं। |
| **रिकवरी और ROM फ़्लैशिंग अंतर्निहित** | वर्चुअल बूटलोडर, AOSP रिकवरी और `fastbootd` प्रोडक्ट का हिस्सा हैं — बूट इमेज फ़्लैश करें, रिकवरी ऐड-ऑन इंस्टॉल करें, या पूरा कस्टम ROM लिखें, स्वचालित रोलबैक स्नैपशॉट के साथ। |
| **आपका डिवाइस, आपके नियम** | अंतर्निहित OTA और ROM टूलिंग (`openwsa-rom-v1`), डायनेमिक VHDX रूपांतरण, बूट-इमेज निरीक्षण, और दूसरे Android सिस्टम पोर्ट करने के लिए दस्तावेज़ीकृत वर्चुअल-हार्डवेयर कॉन्ट्रैक्ट। |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### यह किसके लिए है?

| आप हैं… | Open WSA Next आपको देता है… |
| :--- | :--- |
| **कोई ऐसा व्यक्ति जिसे बस पीसी पर Android ऐप्स चाहिए** | निर्देशित Windows इंस्टॉलर, पैकेज चयनकर्ता, और सामान्य Windows प्रोग्रामों जैसा व्यवहार करने वाले ऐप्स। [शुरुआत करें](docs/START_HERE.md) से शुरू करें। |
| **पावर यूज़र या टिंकरर** | GPU चयन, नेटवर्क आइसोलेशन नियंत्रण, VM लाइफ़साइकिल मोड, `127.0.0.1:58526` पर ADB, साझा फ़ोल्डर, और अंतर्निहित रिकवरी। |
| **ROM बिल्डर** | दस्तावेज़ीकृत वर्चुअल-हार्डवेयर कॉन्ट्रैक्ट, `openwsa-rom-v1` पैकेज, बूट-इमेज और VHDX टूलिंग, और रोलबैक-सुरक्षित फ़्लैशिंग। [कस्टम ROM गाइड](docs/CUSTOM_ROM_GUIDE.md) देखें। |
| **डेवलपर या योगदानकर्ता** | स्पष्ट होस्ट/गेस्ट आर्किटेक्चर, सरल MSBuild और NDK वर्कफ़्लो, और पहला पुल रिक्वेस्ट भेजने के लिए अनुकूल जगह। [आर्किटेक्चर](docs/ARCHITECTURE.md) और [योगदान](CONTRIBUTING.md) से शुरू करें। |
| **अनुवादक या लेखक** | अंग्रेज़ी-प्रथम दस्तावेज़, लिखित [अनुवाद नीति](docs/i18n/README.md), पुन: प्रयोज्य [दस्तावेज़ कंपोनेंट लाइब्रेरी](docs/DOCS_COMPONENTS.md), और चार अनुरक्षित README भाषाएँ। |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### मुख्य विशेषताएँ

| | विशेषता | यह क्या करती है |
| :---: | :--- | :--- |
| 🪟 | **प्रति-ऐप डेस्कटॉप विंडो** | हर ऐप अपनी विंडो में खुलता है — फ़्रीफ़ॉर्म रीसाइज़िंग, स्नैपिंग, Alt+Tab और टास्कबार एंट्री के साथ। |
| ↔️ | **ज़ीरो-रिबिल्ड लाइव रीसाइज़** | वर्चुअल डिस्प्ले एक बार मॉनिटर की अधिकतम सीमा पर बनता है; रीसाइज़ केवल DirectComposition क्लिप हिलाता है, और Android Freeform लगभग 40 Hz पर जगह पर ही लेआउट बदलता है। |
| 🎮 | **मल्टी-GPU चयन** | हाई परफ़ॉर्मेंस, पावर सेविंग या ख़ास एडाप्टर — Vulkan, ANGLE और Direct3D 11 के बीच WDDM NT-हैंडल ज़ीरो-कॉपी रास्ते के साथ। |
| 🧩 | **अंतर्निहित APK इंस्टॉलर** | APK पर डबल-क्लिक करें, उसे OpenWsa विंडो पर खींचें, या OpenWsa Settings से इंस्टॉल करें; ऐप्स और आइकन Windows पर सिंक हो जाते हैं। |
| 📁 | **VirtioFS साझा फ़ोल्डर** | Android को आपका Windows यूज़र फ़ोल्डर `/sdcard/Windows` पर दिखता है; कोई अतिरिक्त डिस्क इमेज नहीं। |
| ⌨️ | **मूल TSF टेक्स्ट इनपुट** | Windows टाइपिंग, IME कम्पोज़िशन और हार्डवेयर कीबोर्ड हैंडलिंग सीधे Android टेक्स्ट फ़ील्ड तक पहुँचती है। |
| 🔔 | **Windows इंटीग्रेशन** | नोटिफिकेशन, System Media Transport Controls, टास्कबार वॉल्यूम, एयरप्लेन-मोड सिंक, Material You एक्सेंट और थीम सिंक, Windows Hello प्रॉम्प्ट, और लाइव प्राइवेसी इंडिकेटर। |
| 🛡️ | **डिफ़ॉल्ट रूप से निजी** | सख़्त WFP आइसोलेशन DNS और आंतरिक SystemUI ब्रिज को छोड़कर होस्ट और LAN ट्रैफ़िक रोकता है; **Local network access** एक स्पष्ट स्विच है। |
| 🔵 | **Bluetooth और Wi-Fi ब्रिज** | HvSocket पर vsock `22510` (Bluetooth) और `22511` (Wi-Fi, पूरी तरह रीड-ओनली) पर JSON-RPC होस्ट ब्रिज। |
| 🔄 | **तीन VM लाइफ़साइकिल मोड** | *As needed* (ज़रूरत पर शुरू, खाली होने पर बंद), *Partially running* (HCS पॉज़, तुरंत रिज़्यूम), और *Continuous*। |
| 🧰 | **रिकवरी, ROM और पावर टूल** | Pixel-शैली बूट मेनू, AOSP Recovery, TCP `5554` पर `fastbootd`, स्वचालित रोलबैक स्नैपशॉट, `openwsa-rom-v1` पैकेज, और डायनेमिक VHDX रूपांतरण। |
| 🌍 | **आठ UI भाषाएँ + Follow Windows** | English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español — हर भाषा में 243 UI स्ट्रिंग, और पहले बूट पर Android लोकेल सिंक। |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### विज़ुअल टूर

आरेख **Markdown-मूल के** (Mermaid) हैं, इसलिए वे सीधे इस रिपॉज़िटरी में रेंडर होते हैं, खोजे जा सकते हैं, और किसी छवि पर निर्भर नहीं करते। ब्रांड मार्क और हीरो आर्टवर्क अलग-अलग SVG हैं जो [`docs/assets/`](docs/assets/) में रखे हैं, पुन: प्रयोग योग्य हिस्सों में विभाजित हैं, और [डिज़ाइन सिस्टम](DESIGN.md) का पालन करते हैं।

```mermaid
flowchart LR
    subgraph HOST["Windows 11 x64 होस्ट"]
        UI["OpenWsaSettings.exe<br/>सेटिंग्स · विजेट · इंस्टॉलर"]
        CLIENT["WsaClient.exe<br/>विंडो · इनपुट · ऑडियो"]
        DEVICE["OpenWsaDeviceHost.exe<br/>वर्चुअल डिस्प्ले · gfxstream"]
        SERVICE["OpenWsaService.exe<br/>HCS VM · VHDX · WFP/HCN"]
        RECOVERY["OpenWsaRecovery.exe<br/>बूटलोडर · रिकवरी · fastbootd"]
    end
    subgraph GUEST["Hyper-V VM · Android 15 QPR2 (API 35) · Linux 6.6 LTS"]
        FW["system_server · Zygote · OpenWsaSystemUI"]
        GFX["SurfaceFlinger · hwcomposer.windows.so"]
        STORE["VirtioFS · vsock · 9p"]
    end
    UI -->|"नेम्ड पाइप"| DEVICE
    CLIENT -->|"नेम्ड पाइप"| DEVICE
    CLIENT -->|"HvSocket प्रॉक्सी"| SERVICE
    SERVICE -->|"बूट और स्टॉप"| GUEST
    DEVICE -->|"virtio-gpu + gfxstream"| GFX
    CLIENT -->|"TCP 58532 · vsock 22510 / 22511"| FW
    SERVICE -->|"VirtioFS · HvSocket"| STORE
```

*पाठ्य विकल्प: `OpenWsaService.exe` Android 15 गेस्ट को बूट करता है, `OpenWsaDeviceHost.exe` `virtio-gpu` और gfxstream के ज़रिए फ़्रेम भेजता है, `WsaClient.exe` डेस्कटॉप विंडो और सिस्टम ब्रिज संभालता है, `OpenWsaSettings.exe` कॉन्फ़िगर और इंस्टॉल करता है, और `OpenWsaRecovery.exe` बूट मेनू, फ़्लैशिंग और रोलबैक संभालता है।*

| आरेख | यह क्या समझाता है | कहाँ पढ़ें |
| :--- | :--- | :--- |
| **सिस्टम आर्किटेक्चर** | हर होस्ट बाइनरी, Android गेस्ट कंपोनेंट, VM सीमा, और हर प्रवाह का लाइव चैनल। | [आर्किटेक्चर](docs/ARCHITECTURE.md) |
| **बूट अनुक्रम** | Open WSA Next शुरू करने से पहली ऐप विंडो तक आठ चरण, हर चरण की फ़ाइलों के साथ। | [आर्किटेक्चर: बूट अनुक्रम](docs/ARCHITECTURE.md#boot-sequence) |
| **डिस्प्ले पाइपलाइन और लाइव रीसाइज़** | फ़्रेम आपके मॉनिटर तक कैसे पहुँचता है, रीसाइज़ पर ऐप रीस्टार्ट क्यों नहीं होता, और ANGLE व मल्टी-GPU फ़ॉलबैक। | [GPU और डिस्प्ले](docs/GPU_AND_DISPLAY.md) |
| **फ़्लैशिंग और रिकवरी प्रवाह** | पैकेज चयन, SHA-256 सत्यापन, रोलबैक स्नैपशॉट, पार्टीशन लेखन, बूट सत्यापन, और रोलबैक लूप। | [फ़्लैशिंग और रिकवरी](docs/FLASHING_AND_RECOVERY.md) |
| **होस्ट प्रोसेस, पोर्ट और चैनल** | पाँच Windows प्रोसेस, उनके पोर्ट और चैनल, और जिन गेस्ट हिस्सों से वे बात करते हैं। | [आर्किटेक्चर: प्रोसेस और भूमिकाएँ](docs/ARCHITECTURE.md#processes-folders-and-roles) |
| **रिपॉज़िटरी मैप** | हर स्रोत, बिल्ड, रिलीज़ और दस्तावेज़ फ़ोल्डर कहाँ जाता है। | [आर्किटेक्चर: रिपॉज़िटरी मैप](docs/ARCHITECTURE.md#repository-map) |
| **ब्रांड और हीरो आर्टवर्क** | एनिमेटेड लोगो, स्टैटिक ब्रांड हिस्से, और `docs-hero.svg` बनाने वाले तीन हीरो हिस्से (बैकड्रॉप, एनिमेटेड लोगो और टाइपिंग संदेश)। | [डिज़ाइन सिस्टम](DESIGN.md) और [`docs/assets/`](docs/assets/) |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### निर्माण में प्रयुक्त तकनीक

| तकनीक | Open WSA Next में भूमिका | आप इसे कहाँ देखते हैं |
| :--- | :--- | :--- |
| **C++20** | हर Windows होस्ट प्रोसेस और साझा लाइब्रेरी की भाषा | `src/` |
| **WinUI 3 / Windows App SDK 2.7 / C++/WinRT** | मूल सेटिंग्स ऐप, Desktop Widget, Control Center | `src/App`, `src/UI` |
| **Win32, Direct3D 11, DirectComposition** | विंडो स्वामित्व, स्वैप-चेन प्रस्तुति, लाइव रीसाइज़ के लिए हार्डवेयर क्लिपिंग | `src/Client/DisplayHost.cpp` |
| **Hyper-V HCS, HCN, WFP (`fwpmu`)** | VM लाइफ़साइकिल, वर्चुअल नेटवर्किंग, कर्नेल-स्तरीय गेस्ट आइसोलेशन | `src/Service/` |
| **VirtioFS, 9p, virtio-gpu, virtio-vsock** | साझा फ़ोल्डर, साझा मेमोरी, ग्राफ़िक्स स्ट्रीमिंग, होस्ट↔गेस्ट चैनल | `src/Service/VirtioFsEngine.cpp`, `src/DeviceHost/` |
| **gfxstream + ANGLE + Vulkan** | Direct3D 11 पर OpenGL ES फ़ॉलबैक के साथ गेस्ट रेंडरिंग पथ | `gfxstream_backend.dll`, `virtio-gpu` |
| **Android 15 QPR2 (API 35), AOSP** | Android गेस्ट सिस्टम | `guest/`, `OpenWsaSystemUI/`, `sepolicy/` |
| **Linux 6.6 LTS** | गेस्ट कर्नेल, OpenWsa फ़्रैगमेंट से कॉन्फ़िगर | `kernel/openwsa_x86_64.fragment` |
| **Java 17 टूलचेन, Android NDK (Clang)** | SystemUI APK, system-server JAR, नेटिव HAL और init टूल | `OpenWsaSystemUI/`, `guest/hals/`, `guest/init/` |
| **PowerShell, Python 3, batch** | इंस्टॉलर, रिलीज़ मैट्रिक्स, ROM पैकेजिंग, OTA और डायग्नोस्टिक टूलिंग | `scripts/`, `tools/`, `build.ps1` |
| **MSIX लूज़-फ़ाइल रजिस्ट्रेशन + Authenticode** | पैकेज पहचान `OpenWsa.AndroidSubsystem` और हस्ताक्षरित होस्ट बाइनरी | `packaging/AppxManifest.OpenWsa.xml` |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## शुरुआत करें

### आवश्यकताएँ

| घटक | न्यूनतम | अनुशंसित |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, बिल्ड 22000 (22H2) या बाद का | Windows 11 23H2, 24H2, या 26H2 x64 |
| **CPU** | Intel VT-x या AMD-V वाला 64-बिट x86_64 | हार्डवेयर वर्चुअलाइज़ेशन के साथ 4+ कोर / 8+ थ्रेड |
| **वर्चुअलाइज़ेशन** | Virtual Machine Platform या Hyper-V सक्षम | फ़र्मवेयर और Windows दोनों में Virtual Machine Platform और Hyper-V सक्षम |
| **RAM** | 8 GB (Open WSA Next को 2–4 GB दें) | 16 GB या अधिक (4–6 GB आवंटन) |
| **GPU** | मौजूदा ड्राइवर वाला Direct3D 11 / WDDM 2.0+ GPU | डेडिकेटेड NVIDIA/AMD GPU या आधुनिक Intel इंटीग्रेटेड GPU |
| **स्टोरेज** | 6 GB खाली (SSD की सिफ़ारिश) | NVMe या SATA SSD पर 15 GB या अधिक |

> [!WARNING]
> **केवल Windows 11 x64।** Windows 10, 32-बिट Windows और ARM64 Windows होस्ट वर्तमान होस्ट स्टैक द्वारा समर्थित नहीं हैं। ARM64 होस्ट सपोर्ट रोडमैप आइटम है; ARM Android ऐप्स x86_64 गेस्ट के अंदर बाइनरी ट्रांसलेशन से चलते हैं।

PowerShell में जाँचें कि वर्चुअलाइज़ेशन तैयार है या नहीं:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

स्वस्थ परिणाम में **"Virtualization Enabled In Firmware: Yes"** या **"A hypervisor has been detected"** दिखता है। अगर नहीं, तो फ़र्मवेयर में Intel VT-x / AMD-V चालू करें, Windows Features में **Virtual Machine Platform** और **Hyper-V** चालू करें, और रीस्टार्ट करें।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### अपना पैकेज चुनें

वर्तमान बेसलाइन **v2.3.0** है (प्रकाशित 2026-11-29)। नीचे दी गई तालिका आधिकारिक सात-पैकेज रिलीज़ मैट्रिक्स है, [v2.3.0 रिलीज़ नोट्स](RELEASE_NOTES_v2.3.0.md) में दर्ज आर्काइव आकारों के साथ।

| पैकेज | Google सेवाएँ | रूट (Magisk v31.1) | अनुमानित आकार | किसके लिए सबसे अच्छा |
| :--- | :---: | :---: | ---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | 1304.6 MB | Google सेवाओं और रूट के बिना साफ़ AOSP-शैली सेटअप |
| `OpenWSA-v2.3.0-GMS-x64.zip` | न्यूनतम | — | 1304.7 MB | **अधिकांश लोग** — रूट के बिना Play Store और Play Services |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | हाँ | 1304.8 MB | उन्नत उपयोगकर्ता जिन्हें Google सेवाओं के बिना रूट चाहिए |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | न्यूनतम | हाँ | 1304.9 MB | उन्नत उपयोगकर्ता जिन्हें Google सेवाएँ और रूट दोनों चाहिए |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | दोनों इमेज | 100.9 MB | मैनुअल मरम्मत के लिए `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX फ़ाइलें और Linux 6.6 कर्नेल |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | GMS जोड़ता है | — | 529.2 MB | Recovery के ज़रिए Stock इंस्टॉल में Google सेवाएँ जोड़ें |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | GMS हटाता है | — | 529.2 MB | Recovery के ज़रिए GMS इंस्टॉल को बिना-GMS सेटअप में लौटाएँ |

- **GMS** = Google Mobile Services: Google Play Store, Google Play Services, और Google Services Framework। यह न्यूनतम सेट है, पूरा Google अनुभव नहीं।
- **Magisk** उन्नत उपयोगकर्ताओं के लिए वैकल्पिक रूट समाधान है। Magisk बिल्ड पहले बूट पर **Magisk Manager v31.1** को सामान्य यूज़र ऐप के रूप में इंस्टॉल करते हैं; Zygisk डिफ़ॉल्ट रूप से बंद है। अगर रूट की ख़ास ज़रूरत नहीं है, तो Magisk रहित बिल्ड चुनें।
- **ऐड-ऑन** Recovery से फ़्लैश होते हैं — ये `Run-Install.cmd` से इंस्टॉल नहीं होते।
- **तय नहीं कर पा रहे?** [कौन सा डाउनलोड चुनें?](docs/START_HERE.md#which-download-should-i-choose) या [FAQ](docs/FAQ.md#which-package-should-i-install) पढ़ें।

> [!IMPORTANT]
> **Magisk बिल्ड:** Magisk-पैच्ड बूट इमेज इंस्टॉल होने पर बूटलोडर कभी दोबारा लॉक न करें। दोबारा लॉक करना हो तो पहले `stock_boot.img` बहाल करें। देखें [फ़्लैशिंग और रिकवरी](docs/FLASHING_AND_RECOVERY.md#bootloader-lock-state)।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### डाउनलोड करें और सत्यापित करें

> [!NOTE]
> **रिलीज़ स्थिति:** v2.3.0 आर्काइव इस रिपॉज़िटरी के [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) पेज पर अपलोड होने की तैयारी में हैं। यहाँ दिए पैकेज नाम, आकार और सत्यापन चरण आधिकारिक v2.3.0 रिलीज़ मैट्रिक्स का वर्णन करते हैं, ताकि फ़ाइलें आते ही आप सही फ़ाइल पहचान सकें। पुराने v2.3.0 आर्काइव का विवरण [रिलीज़ नोट्स](RELEASE_NOTES_v2.3.0.md) और [चेंजलॉग](CHANGELOG.md) में भी है।

1. रिपॉज़िटरी का [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) पेज खोलें।
2. अपना पसंदीदा पैकेज **और** `SHA256SUMS.txt` डाउनलोड करें।
3. Downloads फ़ोल्डर में PowerShell खोलें और हैश की तुलना करें:

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

**गणना किया गया हैश `SHA256SUMS.txt` की प्रविष्टि से मेल खाना चाहिए** (केस-असंवेदनशील)। मेल न खाए तो फ़ाइल हटाएँ और दोबारा डाउनलोड करें — जिस आर्काइव का चेकसम विफल हो, उसे कभी इंस्टॉल न करें।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### चार चरणों में इंस्टॉल करें

> [!IMPORTANT]
> इस पीसी पर आपको प्रशासक अनुमति चाहिए। इंस्टॉलर प्रोजेक्ट का कोड-साइनिंग प्रमाणपत्र भरोसेमंद बनाता है, ऐप पैकेज रजिस्टर करता है, और Android डिस्क तैयार करता है।

1. अपना चुना हुआ पैकेज और `SHA256SUMS.txt` **डाउनलोड करें**, फिर चेकसम सत्यापित करें।
2. **ZIP को स्थायी फ़ोल्डर** जैसे `D:\OpenWSA` में एक्सट्रैक्ट करें। `C:\Program Files`, अस्थायी फ़ोल्डर, नेटवर्क ड्राइव, या बाद में नाम बदलने वाले पाथ का उपयोग न करें।
3. एक्सट्रैक्ट किए फ़ोल्डर से **`Run-Install.cmd` चलाएँ** और प्रशासक प्रॉम्प्ट स्वीकार करें।
4. **पहले बूट की प्रतीक्षा करें** (एक से तीन मिनट)। Android Settings खुलता है, ऐप्स और आइकन सिंक होते हैं, और आप APK इंस्टॉल करने के लिए तैयार हैं।

<details>
<summary><strong>इंस्टॉलर के अंदर की झलक — <code>Install.ps1</code> असल में क्या करता है</strong></summary>

रिलीज़ आर्काइव में [`scripts/build_release_matrix.py`](scripts/build_release_matrix.py) द्वारा बनाया गया सादा-टेक्स्ट PowerShell इंस्टॉलर होता है। इसे किसी नेटवर्क कनेक्शन की ज़रूरत नहीं। अंश — बनाए गए `Install.ps1` का हेडर और चरण 1 व 3–4 (सियान बैनर `Write-Host` पंक्तियाँ और चरण 2 छोड़े गए हैं):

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

इनके बीच चलने वाला चरण 2 पुराने या स्थानांतरित इंस्टॉल से बचे पर-उपयोगकर्ता COM ProxyStub ओवरराइड साफ़ करता है और साइडलोडिंग नीति मान `AllowAllTrustedApps` तथा `AllowDevelopmentWithoutDevLicense` को `1` पर सेट करता है।

पूरा चरण-दर-चरण विवरण, सत्यापन, अपडेट और साफ़ अनइंस्टॉल [इंस्टॉलेशन गाइड](docs/INSTALLATION.md) में है।

</details>

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### पहला बूट

- Android के आरंभ होने तक **पहला बूट एक से तीन मिनट** लेता है। बाद के बूट तेज़ होते हैं।
- Android Settings खुलता है ताकि ऐप्स और आइकन सिंक हों। डेस्कटॉप आने के बाद आप उसे बंद कर सकते हैं।
- Magisk बिल्ड पर इस पहले बूट में **Magisk Manager v31.1** यूज़र ऐप के रूप में इंस्टॉल होता है। उसे खोलें, **Zygisk** केवल तब चालू करें जब कोई ऐप माँगे, और OpenWsa Settings से Open WSA Next रीस्टार्ट करें।
- **Local network access** डिफ़ॉल्ट रूप से बंद है। कास्टिंग, स्मार्ट डिवाइस या LAN सर्वर के लिए ही चालू करें, और काम के बाद फिर बंद कर दें।

### हस्ताक्षर सत्यापित करें

रिलीज़ बाइनरी Authenticode-हस्ताक्षरित (`CN=OpenWsa`) और RFC3161-टाइमस्टैम्प वाली हैं। इंस्टॉल के बाद कोई भी होस्ट बाइनरी जाँचें:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

अपेक्षित: **Status** `Valid`, साइनर विषय `CN=OpenWsa`, थंबप्रिंट `BA9CDD33F937F4DC41C05C72512557AAD21499E6`। पूरा प्रमाणपत्र विवरण और कमज़ोरी रिपोर्टिंग प्रक्रिया [SECURITY.md](SECURITY.md) में है।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## उपयोग

### रोज़मर्रा के काम

| काम | कैसे करें |
| :--- | :--- |
| **Android ऐप इंस्टॉल करें** | APK पर डबल-क्लिक करें, उसे OpenWsa विंडो पर खींचें, या OpenWsa Settings के अंतर्निहित APK इंस्टॉलर का उपयोग करें। |
| **विंडो रीसाइज़ या मूव करें** | विंडो के किनारे या कोने खींचें, या सामान्य Windows नियंत्रण इस्तेमाल करें। ऐप विंडो बिना रीस्टार्ट हुए लाइव रीसाइज़ होती हैं। |
| **Android से फ़ाइलें साझा करें** | Android में `/sdcard/Windows` खोलें — यह सीधे आपके Windows यूज़र फ़ोल्डर से जुड़ा है। |
| **भाषा, GPU, मेमोरी या लाइफ़साइकिल बदलें** | **OpenWsa Settings** खोलें (इंस्टॉल के बाद Start में पिन होता है)। इंटरफ़ेस आठ भाषाएँ और Follow Windows समर्थित करता है। |
| **लोकल नेटवर्क तक पहुँचें** | **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**। डिफ़ॉल्ट रूप से बंद; काम ख़त्म होने पर फिर बंद करें। |
| **ADB से कनेक्ट करें** | OpenWsa Settings में ADB चालू करें, फिर `adb connect 127.0.0.1:58526` चलाएँ। |
| **बूट मेनू खोलें** | कोल्ड-बूट स्प्लैश के दौरान **Shift** दबाए रखें, या `OpenWsaRecovery.exe --mode recovery` चलाएँ। |
| **अपडेट करें** | एक्सट्रैक्ट किए ऐप फ़ाइलों को नए बिल्ड से बदलें, `LocalCache\userdata.vhdx` और `LocalCache\metadata.vhdx` रखें, फिर `Run-Install.cmd` दोबारा चलाएँ। |
| **अनइंस्टॉल करें** | [इंस्टॉलेशन](docs/INSTALLATION.md#clean-uninstall) के साफ़ अनइंस्टॉल चरण अपनाएँ। |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### डेवलपर के लिए त्वरित परिचय

Open WSA Next दो सिस्टम हैं जो जानबूझकर छोटे कॉन्ट्रैक्ट पर बात करते हैं। पहले ये पाँच फ़ाइलें पढ़ें, फिर बाकी रिपॉज़िटरी समझना आसान हो जाता है:

| यह पढ़ें | क्यों |
| :--- | :--- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | पूरा कंपोनेंट कॉन्ट्रैक्ट: हर प्रोसेस, हर चैनल, हर डिस्क, हर पोर्ट। |
| [`src/Common/DeviceHostIpcProtocol.h`](src/Common/DeviceHostIpcProtocol.h) | डेस्कटॉप शेल और डिवाइस होस्ट के बीच वन-वे ऑपकोड प्रोटोकॉल। |
| [`src/Service/VmConfigBuilder.cpp`](src/Service/VmConfigBuilder.cpp) | Hyper-V VM कैसे बनती है: कर्नेल cmdline, LUN क्रम में आठ VHDX डिस्क, HvSocket SDDL, 9p शेयर। |
| [`src/Client/DisplayHost.cpp`](src/Client/DisplayHost.cpp) | मॉनिटर-सीलिंग स्वैप चेन और `IDCompositionVisual::SetClip` लाइव-रीसाइज़ पथ। |
| [`src/Common/RomFlasher.h`](src/Common/RomFlasher.h) | एक हेडर में फ़्लैशिंग, रोलबैक और `openwsa-rom-v1` पैकेज कॉन्ट्रैक्ट। |

```powershell
# Build every host binary in Release|x64 (Visual Studio 2022 + Windows 11 SDK 10.0.26100.0)
.\build.ps1

# Build the COM proxy/stub DLL (WsaProxy.dll) separately
.\src\Proxy\build_proxy.ps1
```

पूरा टूलचेन, गेस्ट बिल्ड, कर्नेल कॉन्फ़िगरेशन, लोकलाइज़ेशन सेल्फ़-टेस्ट और साइनिंग चरण [स्रोत से बिल्डिंग](docs/BUILDING.md) में हैं।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### पोर्ट और एंडपॉइंट

| पोर्ट | प्रोटोकॉल | दिशा | उद्देश्य |
| :--- | :--- | :--- | :--- |
| `58526` | TCP (लूपबैक `127.0.0.1` / `[::1]`) | होस्ट → गेस्ट `vsock:5555` और रिकवरी ADB | ADB (`adb connect 127.0.0.1:58526`) और Recovery साइडलोड |
| `5554` | TCP (लूपबैक `127.0.0.1`) | होस्ट → Recovery / `fastbootd` | Fastboot प्रोटोकॉल (`fastboot -s tcp:127.0.0.1:5554 …`) |
| `58532` | TCP (आंतरिक, WFP-अनुमत) | होस्ट ↔ गेस्ट | OpenWsa SystemUI होस्ट ब्रिज (लोकेल, थीम, वॉल्यूम, SMTC, Hello, प्राइवेसी) |
| `22510` | vsock (Hyper-V HvSocket) | गेस्ट → होस्ट | Bluetooth ब्रिज JSON-RPC (`openwsa-bt-v1`) |
| `22511` | vsock (Hyper-V HvSocket) | गेस्ट → होस्ट | Wi-Fi ब्रिज JSON-RPC (`openwsa-wifi-v1`, रीड-ओनली) |

पोर्ट डिफ़ॉल्ट रूप से **लूपबैक या आंतरिक वर्चुअल चैनलों** से बंधे हैं। इन्हें असुरक्षित नेटवर्क पर उजागर न करें। विवरण: [नेटवर्किंग और ब्रिज](docs/NETWORKING_AND_BRIDGES.md)।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### कोड शोकेस

इस रिपॉज़िटरी की हर गाइड अपनी अवधारणाएँ असली कोड के साथ समझाती है। इन चार से शुरू करें:

| गाइड | असली कोड जो आप पढ़ेंगे | आप क्या सीखेंगे |
| :--- | :--- | :--- |
| [आर्किटेक्चर](docs/ARCHITECTURE.md) | `DeviceHostIpcProtocol.h`, `VmConfigBuilder.cpp`, `openwsa_mount_shared.c`, `HcnNetworkManager.cpp`, `DisplayHost.cpp` | पाँच होस्ट प्रोसेस और Android गेस्ट कैसे सहयोग करते हैं: प्रोसेस → स्रोत फ़ोल्डर → चैनल → पोर्ट, बूट अनुक्रम, डिस्क लेआउट, सुरक्षा मॉडल। |
| [स्रोत से बिल्डिंग](docs/BUILDING.md) | `build.ps1`, `src/Proxy/build_proxy.ps1`, `guest/hals/build_composer3.sh`, `guest/init/build_guest_init.sh`, `OpenWsaI18n.h` | होस्ट बाइनरी, HAL, initrd और कर्नेल कैसे बनाएँ, और 243 × 8 लोकलाइज़ेशन सेल्फ़-टेस्ट कैसे काम करता है। |
| [PTPDA](docs/PTPDA.md) | दस्तावेज़ आर्किटेक्चर की परतें, आवश्यक सेक्शन, स्थिति लेबल, डायग्राम नियम और डेवलपर दस्तावेज़ अनुबंध | README, गाइड, नीतियों और रिलीज़ नोट्स में Open WSA Next का Markdown एकरूपता से कैसे संरचित होता है। |
| [दस्तावेज़ कंपोनेंट](docs/DOCS_COMPONENTS.md) | हीरो हेडर, बैज पंक्ति, कॉलआउट कार्ड, फ़ीचर ग्रिड, तुलना तालिका, कोलैप्सिबल कोड ब्लॉक, टाइमलाइन, स्टैट कार्ड और लाइट/डार्क-सजग नोट के लिए HTML और CSS | डिज़ाइनदार दिखने वाला दस्तावेज़ कैसे लिखें — और GitHub क्या रेंडर करता है जबकि क्या केवल वहीं काम करता है जहाँ स्टाइलशीट आप नियंत्रित करते हैं। |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## दस्तावेज़ हब

| मैं हूँ… | यहाँ से शुरू करें | फिर पढ़ें |
| :--- | :--- | :--- |
| **नया उपयोगकर्ता** | [शुरुआत करें](docs/START_HERE.md) | [इंस्टॉलेशन](docs/INSTALLATION.md) · [FAQ](docs/FAQ.md) · [शब्दावली](docs/GLOSSARY.md) |
| **पावर यूज़र या ROM बिल्डर** | [फ़्लैशिंग और रिकवरी](docs/FLASHING_AND_RECOVERY.md) | [कस्टम ROM गाइड](docs/CUSTOM_ROM_GUIDE.md) · [GPU और डिस्प्ले](docs/GPU_AND_DISPLAY.md) · [नेटवर्किंग और ब्रिज](docs/NETWORKING_AND_BRIDGES.md) |
| **डेवलपर** | [आर्किटेक्चर](docs/ARCHITECTURE.md) | [स्रोत से बिल्डिंग](docs/BUILDING.md) · [स्रोत सूची](SOURCE_INVENTORY.md) · [योगदान](CONTRIBUTING.md) |
| **योगदानकर्ता या अनुवादक** | [योगदान](CONTRIBUTING.md) | [अनुवाद नीति](docs/i18n/README.md) · [दस्तावेज़ कंपोनेंट](docs/DOCS_COMPONENTS.md) · [आचार संहिता](CODE_OF_CONDUCT.md) |

- **पूरा दस्तावेज़ नक्शा:** [docs/README.md](docs/README.md)
- **विज़ुअल अवलोकन:** [आर्किटेक्चर](docs/ARCHITECTURE.md) · [बूट अनुक्रम](docs/ARCHITECTURE.md#boot-sequence) · [डिस्प्ले पाइपलाइन](docs/GPU_AND_DISPLAY.md) · [फ़्लैशिंग और रिकवरी](docs/FLASHING_AND_RECOVERY.md) · [होस्ट प्रोसेस](docs/ARCHITECTURE.md#processes-folders-and-roles) · [रिपॉज़िटरी मैप](docs/ARCHITECTURE.md#repository-map) · [डिज़ाइन सिस्टम](DESIGN.md)
- **Markdown-आधारित दस्तावेज़ वेबसाइट:** GitHub Pages द्वारा `docs/` से Jekyll और मानक थीम के साथ बनाई गई — [docs/README.md](docs/README.md) या ऑनलाइन [open-source-wsa.github.io/Open-WSA-Next](https://open-source-wsa.github.io/Open-WSA-Next/)
- **AI सहायक और उत्तर-इंजन अवलोकन:** [llms.txt](https://open-source-wsa.github.io/Open-WSA-Next/llms.txt) Open WSA Next के तथ्यों, सीमाओं और तुलनाओं का सारांश देता है और हर गाइड को लिंक करता है।
- **रिलीज़ नोट्स और इतिहास:** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)
- **कानूनी और सूची:** [NOTICE](NOTICE) · [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) · [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md)

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

### Markdown में HTML और CSS

Open WSA Next का दस्तावेज़ीकरण Markdown में लिखा जाता है, लेकिन वह सादे टेक्स्ट तक सीमित नहीं रहता। GitHub `.md` फ़ाइलों के अंदर HTML के एक सुरक्षित उपसमुच्चय को सीधे रेंडर करता है, इसलिए ये गाइड लाइव HTML कार्ड, कोलैप्सिबल `<details>` ब्लॉक, `<kbd>` शॉर्टकट और `<picture>` एलिमेंट एम्बेड करते हैं — और HTML तथा CSS स्रोत को fenced कोड ब्लॉक में भी दिखाते हैं ताकि आप उसे कॉपी कर सकें। सभी गाइड [PTPDA दस्तावेज़ आर्किटेक्चर](docs/PTPDA.md) का पालन करती हैं। पूरा कॉपी-पेस्ट किट [दस्तावेज़ीकरण कंपोनेंट लाइब्रेरी](docs/DOCS_COMPONENTS.md) में है।

**लाइव HTML** — यह स्टैट पंक्ति GitHub द्वारा अभी रेंडर किया गया कच्चा HTML है:

<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>

**इसके पीछे का HTML** — कॉपी करें, पेस्ट करें, बदलें:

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

**अपने रेंडरर में उसी कार्ड के लिए वैकल्पिक CSS** — GitHub Markdown से `<style>` ब्लॉक हटा देता है और दस्तावेज़ वेबसाइट केवल अपनी Jekyll थीम का उपयोग करती है, इसलिए यह CSS कॉपी करने के उदाहरण के रूप में दिखाया गया है:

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
> GitHub `<table>`, `<details>`, `<kbd>`, `<picture>`, `<sub>`, `<sup>` और `<img>` जैसे सिमेंटिक HTML को रखता है — और `<style>`, `<script>` तथा इनलाइन `style="…"` एट्रिब्यूट हटा देता है। [DOCS_COMPONENTS.md](docs/DOCS_COMPONENTS.md) में हर कंपोनेंट के लाइव उदाहरण और स्रोत के साथ बताया गया है कि क्या बचता है और क्या नहीं।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## संगतता नोट्स

- **ARM ट्रांसलेशन वाला x64 गेस्ट** — Android `x86_64` के रूप में चलता है; रिलीज़ बंडल में `arm64-v8a` और `armeabi-v7a` ऐप्स बाइनरी ट्रांसलेशन से चलते हैं। सख़्त एंटी-एमुलेटर, एंटी-चीट या ARM-कर्नेल जाँच वाले ऐप्स चलने से इनकार कर सकते हैं।
- **GPU कवरेज** — मल्टी-GPU ज़ीरो-कॉपी रेंडरिंग Intel UHD + NVIDIA GeForce हार्डवेयर पर सत्यापित है। AMD Radeon, Intel Arc और पुराने WDDM ड्राइवर कम परखे गए हैं। Vulkan से गड़बड़ी हो तो **Advanced → Bridging & sharing → Vulkan driver → None** सेट करके ANGLE के ज़रिए OpenGL ES इस्तेमाल करें, और लॉग के साथ समस्या रिपोर्ट करें।
- **RAM और WSL2** — 8–12 GB मशीनों पर Android चलते समय भारी WSL2 काम न चलाएँ; दोनों Hyper-V मेमोरी साझा करते हैं।
- **Play Integrity और DRM** — Minimal GMS Play Store और Play Services देता है, लेकिन वर्चुअल मशीन में हार्डवेयर-आधारित Play Integrity और Widevine L1 की गारंटी नहीं दी जा सकती।
- **कोड साइनिंग** — आधिकारिक होस्ट बाइनरी Authenticode-हस्ताक्षरित और टाइमस्टैम्प वाली हैं। पहले डाउनलोड पर Windows SmartScreen चेतावनी दे सकता है; इंस्टॉलर बंडल किए प्रमाणपत्र पर भरोसा करता है। देखें [SECURITY.md](SECURITY.md)।
- **स्थायी इंस्टॉल पाथ** — इंस्टॉल के बाद एक्सट्रैक्ट किया फ़ोल्डर हिलाने से पैकेज रजिस्ट्रेशन और शॉर्टकट टूट सकते हैं। हिलाने पर नए स्थान से `Run-Install.cmd` दोबारा चलाएँ।
- **शुरुआती v2.3.0 आर्काइव** — शुरुआती आर्काइव में `0x80070002` और `0xC0350005` के लिए Hotfix Patch 1 की ज़रूरत थी। मौजूदा v2.3.0 इंस्टॉलर और सर्विस में दोनों सुधार शामिल हैं; पुराना एक्सट्रैक्ट है तो [रिलीज़ नोट्स](RELEASE_NOTES_v2.3.0.md) पढ़ें।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## रोडमैप

| स्थिति | आइटम | नोट्स |
| :--- | :--- | :--- |
| ✅ v2.3.0 में उपलब्ध | ज़ीरो-रिबिल्ड लाइव रीसाइज़, मल्टी-GPU चयन, 8-भाषा UI, 7-पैकेज रिलीज़ मैट्रिक्स, कोड साइनिंग, अंतर्निहित बूटलोडर / Recovery / `fastbootd`, रोलबैक स्नैपशॉट | देखें [चेंजलॉग](CHANGELOG.md) और [रिलीज़ नोट्स](RELEASE_NOTES_v2.3.0.md)। |
| 🧭 नियोजित / शोध | **LineageOS** (Android 17 और 18) को OpenWsa वर्चुअल-हार्डवेयर कॉन्ट्रैक्ट पर पोर्ट करना और GitHub Actions से बिल्ड प्रकाशित करना | शोध और पोर्टिंग प्रयास के रूप में दर्ज; कोई रिलीज़ तिथि नहीं। |
| 🧭 नियोजित / शोध | AMD Radeon और Intel Arc संगतता सुधारना, और मल्टी-मॉनिटर मिक्स्ड-DPI सेटअप परखना | खुले मुद्दे [GPU संगतता योजना](docs/GPU_COMPATIBILITY_PLAN.md) में हैं। |
| 🧭 नियोजित / शोध | Bluetooth, कैमरा, गेमपैड और की-मैपिंग सपोर्ट बढ़ाना; गेस्ट-साइड Bluetooth और Wi-Fi ब्रिज इंटीग्रेशन पूरा करना | होस्ट ब्रिज v2.3.0 में हैं; गेस्ट HAL/डेमन [ब्रिज योजना](docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) में Stage 1F है। |
| 🧭 नियोजित / शोध | स्वचालित CI और प्रतिलिपि-योग्य रिलीज़ बिल्ड जोड़ना | बिल्ड और रिलीज़ चरण अभी दस्तावेज़ीकृत स्क्रिप्ट हैं। |
| 🧭 नियोजित / शोध | भविष्य के प्रमुख रिलीज़ में **ARM64 Windows** होस्ट सपोर्ट का मूल्यांकन | वर्तमान होस्ट स्टैक केवल Windows 11 x64 है। |

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## योगदान

योगदान स्वागत योग्य है — कोड, दस्तावेज़, अनुवाद, परीक्षण रिपोर्ट और हार्डवेयर परिणाम।

1. [CONTRIBUTING.md](CONTRIBUTING.md) पढ़ें और [आचार संहिता](CODE_OF_CONDUCT.md) का पालन करें।
2. कोई [खुला मुद्दा](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) चुनें या बग रिपोर्ट / फ़ीचर अनुरोध टेम्पलेट से नया खोलें।
3. [docs/BUILDING.md](docs/BUILDING.md) से बिल्ड करें, `Release|x64` को चेतावनी-मुक्त रखें, और बताएँ कि आपने लाइव Open WSA Next पर कैसे परखा।
4. रिपॉज़िटरी टेम्पलेट से पुल रिक्वेस्ट खोलें।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## सुरक्षा

**सुरक्षा समस्या मिली?** इसे [GitHub Security Advisories](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new) के ज़रिए निजी तौर पर रिपोर्ट करें। कमज़ोरी के लिए कभी सार्वजनिक मुद्दा न खोलें। पूरी नीति — साइनिंग प्रमाणपत्र, सत्यापन कमांड, नेटवर्क आइसोलेशन डिफ़ॉल्ट, दायरा और प्रकटीकरण अपेक्षाएँ — [SECURITY.md](SECURITY.md) में है।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## लाइसेंस

इस रिपॉज़िटरी का मूल स्रोत कोड, स्क्रिप्ट और दस्तावेज़ **Apache License 2.0** के तहत लाइसेंस्ड हैं — देखें [LICENSE](LICENSE) और [NOTICE](NOTICE)।

तृतीय-पक्ष घटक अपने-अपने लाइसेंस रखते हैं। Linux 6.6 LTS कर्नेल **GPL-2.0-only** है; Magisk v31.1 (केवल Magisk और Boot-Tools बंडल) **GPL-3.0-only** है; AOSP, gfxstream और Vulkan-Loader Apache-2.0 हैं; ANGLE BSD-3-Clause है; Windows App SDK / WinUI 3 MIT है। कुछ रिलीज़ आर्काइव में वैकल्पिक प्रोप्राइटरी बाइनरी (Minimal GMS / Google Play, Intel Houdini) उनके संबंधित स्वामियों की संपत्ति हैं और इस Git रिपॉज़िटरी में **नहीं** हैं। पूरा विवरण [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) में पढ़ें।

Open WSA Next एक स्वतंत्र ओपन-सोर्स परियोजना है और **Microsoft Corporation, Google LLC, या Intel Corporation से संबद्ध, समर्थित या प्रायोजित नहीं है**। Windows, Android, Google Play, Linux, Intel, Magisk और अन्य चिह्न उनके संबंधित स्वामियों के हैं।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## संपर्क

**अनुरक्षक:** ITS Engineer ([@itsengineer](https://github.com/itsengineer))  
**संगठन:** [Open-Source-WSA](https://github.com/Open-Source-WSA)  
**रिपॉज़िटरी:** [github.com/Open-Source-WSA/Open-WSA-Next](https://github.com/Open-Source-WSA/Open-WSA-Next)  
**मुद्दे और फ़ीचर अनुरोध:** [GitHub Issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)  
**सुरक्षा रिपोर्ट:** [GitHub Security Advisories](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new) (निजी)

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

## आभार

- **Best-README-Template** — [othneildrew](https://github.com/othneildrew/Best-README-Template) (Unlicense): इस README का सेक्शन ढाँचा इसी पर आधारित है।
- **OpenWsa** — मूल परियोजना जिस पर यह रिपॉज़िटरी आगे बढ़ी; आवश्यक श्रेय [NOTICE](NOTICE) में सुरक्षित है।
- **ओपन-सोर्स घटक** जिन्होंने गेस्ट संभव बनाया: AOSP, Linux कर्नेल समुदाय, gfxstream, ANGLE, Vulkan-Loader, Windows App SDK, Magisk, और [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) में सूचीबद्ध कई लाइब्रेरी।
- **हर योगदानकर्ता और परीक्षक** जो GPU, Windows बिल्ड या बग रिपोर्ट करते हैं — हार्डवेयर रिपोर्टें ही संगतता सुधारती हैं।

<p align="right">(<a href="#readme-top">वापस ऊपर</a>)</p>

---

<div align="center">

**[ऊपर जाएँ](#readme-top)** · [दस्तावेज़ हब](docs/README.md) · [शुरुआत करें](docs/START_HERE.md) · [बग रिपोर्ट करें](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · [दस्तावेज़ साइट](https://open-source-wsa.github.io/Open-WSA-Next/)

<sub>Open WSA Next v2.3.0 बेसलाइन · Android 15 QPR2 (API 35) · Linux 6.6 LTS · Apache-2.0 · अनुरक्षक: ITS Engineer</sub>

</div>
