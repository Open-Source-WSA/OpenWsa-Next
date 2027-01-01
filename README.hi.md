<div align="center">

<img src="docs/assets/openwsa-logo.png" width="128" height="128" alt="OpenWsa Next logo" />

# OpenWsa Next

**Windows 11 के लिए ओपन-सोर्स Android 15 सबसिस्टम**  
OpenWsa प्रोजेक्ट का समुदाय द्वारा अनुरक्षित निरंतर संस्करण।

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Auto-8A2BE2.svg)](#)
[![Status](https://img.shields.io/badge/Status-Active-2ea44f.svg)](https://github.com/Open-Source-WSA/OpenWsa-Next/pulls)

**भाषाएँ:** [English](README.md) · **हिन्दी** · [简体中文](README.zh-CN.md) · [Español](README.es.md)

</div>

---

## अवलोकन

**OpenWsa Next** आपको Windows 11 पीसी पर Android ऐप्स को सामान्य, रीसाइज़ करने योग्य डेस्कटॉप विंडो में चलाने देता है — ठीक आपके Windows ऐप्स के बगल में।

तकनीकी रूप से यह **Windows 11 x64** के लिए एक स्वतंत्र, ओपन-सोर्स **Android 15 QPR2 (API 35)** सबसिस्टम है। यह हल्के Hyper-V आधारित वर्चुअल मशीन में Android चलाता है और Android ऐप्स को मूल Windows डेस्कटॉप विंडो के रूप में प्रस्तुत करता है।

**नए हैं?** [सरल भाषा गाइड](docs/START_HERE.md) पढ़ें — यह बताता है कि OpenWsa Next क्या है, कौन सा डाउनलोड चुनें, रोज़मर्रा के काम, सुरक्षा और आम शब्द, बिना यह माने कि आप डेवलपर हैं।

प्रोजेक्ट में शामिल हैं:

- शून्य से बना **C++20 / WinUI 3** होस्ट स्टैक
- सीधा **Hyper-V HCS** वर्चुअल मशीन प्रबंधन
- **Linux 6.6 LTS** गेस्ट कर्नेल
- Direct3D 11, ANGLE और Vulkan के माध्यम से ज़ीरो-कॉपी, मल्टी-GPU रेंडरिंग
- अंतर्निहित बूटलोडर, रिकवरी और `fastbootd`
- इनपुट, ऑडियो, डिस्प्ले, स्टोरेज, नोटिफिकेशन, बायोमेट्रिक्स और क्लिपबोर्ड के लिए गहरा Windows 11 एकीकरण

OpenWsa Next का विकास और रखरखाव **[ITS Engineer](https://github.com/itsengineer)** द्वारा **[Open-Source-WSA](https://github.com/Open-Source-WSA)** संगठन के अंतर्गत किया जाता है।

## मुख्य विशेषताएँ

- **सहज लाइव विंडो रीसाइज़िंग** — प्रत्येक ऐप का डिस्प्ले मॉनिटर की अधिकतम सीमा पर बनाया जाता है और DirectComposition से क्लिप किया जाता है, इसलिए रीसाइज़ करते समय डिस्प्ले हॉट-प्लग नहीं होते और Android गतिविधि पुनः आरंभ नहीं होती। रीसाइज़ करते समय Android Freeform लाइव रीफ़्लो करता है।
- **मल्टी-GPU चयन** — High Performance (dGPU), Power Saving (iGPU), या कोई विशिष्ट GPU चुनें। रेंडरिंग D3D11, ANGLE और Vulkan के बीच WDDM 2.0+ NT-handle ज़ीरो-कॉपी पथ का उपयोग करती है।
- **लचीला VM जीवनचक्र** — *As needed* (निष्क्रिय होने पर स्वतः बंद), *Partially running* (HCS pause और तुरंत resume), और *Continuous*.
- **बहुभाषी UI** — आठ भाषाएँ (English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español) और **Follow Windows**, साथ में पहले बूट पर Android लोकेल सिंक।
- **अंतर्निहित बूटलोडर, AOSP रिकवरी और `fastbootd`** — GUI, `fastboot`, या ADB sideload के माध्यम से `boot.img` फ़्लैश करें, बैकअप रिस्टोर करें, या Recovery-flashable ऐड-ऑन इंस्टॉल करें।
- **Windows एकीकरण**
  - डेस्कटॉप विजेट, App Box और फ़्लोटिंग एज लॉन्चर, APK ड्रैग-टू-इंस्टॉल सहित
  - VirtioFS साझा फ़ोल्डर (`/sdcard/Windows` ↔ Windows यूज़र फ़ोल्डर)
  - Windows Hello बायोमेट्रिक ब्रिज (फ़िंगरप्रिंट, फ़ेस, PIN)
  - System Media Transport Controls (SMTC), टास्कबार वॉल्यूम सिंक, एयरप्लेन-मोड सिंक, Material You एक्सेंट और थीम सिंक
  - लाइव प्राइवेसी इंडिकेटर और मूल Windows TSF इनपुट विधि (`OpenWsaImeService`)
  - डिफ़ॉल्ट रूप से सख्त Windows Filtering Platform (WFP) नेटवर्क आइसोलेशन, वैकल्पिक LAN पहुँच के साथ
- **अंतर्निहित OTA/ROM टूलिंग** — डायनेमिक VHDX रूपांतरण, बूट इमेज निरीक्षण/निर्माण, और `openwsa-rom-v1` कस्टम ROM पैकेजिंग।

## रिलीज़ पैकेज

वर्तमान आधार **v2.3.0** है। पैकेज रिपॉज़िटरी के [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) पृष्ठ पर प्रकाशित होते हैं।

| पैकेज | विवरण |
| :--- | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | GMS नहीं, स्टॉक बूट इमेज — सबसे साफ़ AOSP-शैली सेटअप |
| `OpenWSA-v2.3.0-GMS-x64.zip` | न्यूनतम GMS (Play Store, Play Services, GSF) और स्टॉक बूट इमेज |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | GMS नहीं, पहले से पैच्ड Magisk v31.1 बूट इमेज; पहले बूट पर Magisk Manager इंस्टॉल |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | न्यूनतम GMS और पहले से पैच्ड Magisk v31.1 |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | अलग `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX फ़ाइलें और Linux 6.6 कर्नेल |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Recovery से फ़्लैश करने योग्य ऐड-ऑन जो स्टॉक इंस्टॉल पर Minimal GMS जोड़ता है |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Recovery से फ़्लैश करने योग्य ऐड-ऑन जो GMS-रहित सेटअप बहाल करता है |

प्रत्येक डाउनलोड को संबंधित `SHA256SUMS.txt` से सत्यापित करें।

## सिस्टम आवश्यकताएँ

| घटक | न्यूनतम | अनुशंसित |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, बिल्ड 22000 (22H2) या बाद का | Windows 11 23H2, 24H2, या 26H2 x64 |
| **CPU** | Intel VT-x या AMD-V वाला 64-बिट x86_64 | हार्डवेयर वर्चुअलाइज़ेशन के साथ 4+ कोर / 8+ थ्रेड |
| **वर्चुअलाइज़ेशन** | Virtual Machine Platform / Hyper-V सक्षम | फ़र्मवेयर और Windows में Virtual Machine Platform व Hyper-V सक्षम |
| **RAM** | 8 GB (OpenWsa Next को 2–4 GB दें) | 16 GB या अधिक (4–6 GB आवंटन) |
| **GPU** | Direct3D 11 / WDDM 2.0+ GPU | नवीनतम ड्राइवर के साथ डेडिकेटेड NVIDIA/AMD GPU या आधुनिक Intel इंटीग्रेटेड GPU |
| **स्टोरेज** | 6 GB खाली (SSD अत्यधिक अनुशंसित) | NVMe या SATA SSD पर 15 GB या अधिक |

> **प्लेटफ़ॉर्म समर्थन:** होस्ट वर्तमान में केवल **Windows 11 x64** पर चलता है। ARM64 Windows होस्ट, 32-बिट Windows होस्ट और Windows 10 वर्तमान होस्ट स्टैक द्वारा समर्थित नहीं हैं।

## त्वरित शुरुआत

1. [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) से अपना पसंदीदा पैकेज डाउनलोड करें और उसका SHA-256 चेकसम सत्यापित करें।
2. आर्काइव को एक **स्थायी फ़ोल्डर** (उदाहरण `D:\OpenWSA`) में निकालें। इंस्टॉल के बाद इसे न हटाएँ और न नाम बदलें।
3. **`Run-Install.cmd`** चलाएँ और एडमिनिस्ट्रेटर अनुमति स्वीकारें। इंस्टॉलर बंडल किए गए साइनिंग सर्टिफ़िकेट को विश्वसनीय बनाता है, sideloading सक्षम करता है, पैकेज रजिस्टर करता है, लिखने योग्य VHDX फ़ाइलें तैयार करता है, और पहली बार सेटअप के लिए OpenWsa Next तथा Android Settings लॉन्च करता है।
4. पहली बार चलाने के सुझाव, अपडेट और साफ़ अनइंस्टॉल के लिए [इंस्टॉलेशन गाइड](docs/INSTALLATION.md) देखें।

> **Magisk बिल्ड:** Magisk-पैच्ड बूट इमेज इंस्टॉल होने पर बूटलोडर को फिर से लॉक न करें। Zygisk डिफ़ॉल्ट रूप से बंद है; इसे Magisk → Settings → Zygisk में सक्षम करें और सबसिस्टम पुनः आरंभ करें।

## संगतता नोट्स

- **केवल x64 होस्ट** — ARM ऐप्स (`arm64-v8a` और `armeabi-v7a`) रिलीज़ बंडलों में बाइनरी ट्रांसलेशन के माध्यम से चलते हैं। सख्त anti-emulator, anti-cheat, या ARM-kernel जाँच वाले ऐप्स काम नहीं कर सकते।
- **GPU कवरेज** — मल्टी-GPU ज़ीरो-कॉपी रेंडरिंग Intel UHD + NVIDIA GeForce हार्डवेयर पर सत्यापित है। AMD Radeon, Intel Arc और पुराने WDDM ड्राइवर कम परीक्षित हैं; यदि Vulkan रेंडरिंग में गड़बड़ी हो, तो OpenGL ES पर जाने के लिए **Advanced → Bridging & sharing → Vulkan driver → None** चुनें और लॉग के साथ समस्या रिपोर्ट करें।
- **RAM और WSL2** — 8–12 GB मशीनों पर Android चलाते समय भारी WSL2 वर्कलोड न चलाएँ; दोनों Hyper-V मेमोरी साझा करते हैं।
- **Play Integrity और DRM** — Minimal GMS Play Store और Play Services देता है, पर VM में हार्डवेयर-आधारित Play Integrity और Widevine L1 की गारंटी नहीं है।
- **कोड साइनिंग** — होस्ट बाइनरी प्रोजेक्ट सर्टिफ़िकेट से हस्ताक्षरित और टाइमस्टैम्प वाली होती हैं। पहले डाउनलोड पर Windows SmartScreen चेतावनी दे सकता है; इंस्टॉलर बंडल किए गए सर्टिफ़िकेट को विश्वसनीय बनाता है।
- **स्थिर इंस्टॉल पथ** — इंस्टॉल के बाद निकाला गया फ़ोल्डर हटाने/नाम बदलने से पैकेज रजिस्ट्रेशन और शॉर्टकट टूट सकते हैं। स्थान बदलने पर नए स्थान से `Run-Install.cmd` फिर चलाएँ।

## दस्तावेज़ीकरण

| दस्तावेज़ | विषय |
| :--- | :--- |
| [यहाँ से शुरू करें](docs/START_HERE.md) | सरल भाषा गाइड: यह क्या है, कौन सा डाउनलोड चुनें, रोज़मर्रा के काम, सुरक्षा, शब्दावली |
| [दस्तावेज़ सूचकांक](docs/README.md) | सभी गाइड का मानचित्र और भाषा नीति |
| [इंस्टॉलेशन](docs/INSTALLATION.md) | आवश्यकताएँ, सेटअप, अपडेट और अनइंस्टॉल |
| [आर्किटेक्चर](docs/ARCHITECTURE.md) | होस्ट और गेस्ट घटक, VM स्टैक और डेटा प्रवाह |
| [सोर्स से बिल्ड](docs/BUILDING.md) | होस्ट, गेस्ट, कर्नेल, साइनिंग और रिलीज़ बिल्ड |
| [फ़्लैशिंग और रिकवरी](docs/FLASHING_AND_RECOVERY.md) | बूटलोडर, रिकवरी, `fastbootd` और रोलबैक |
| [कस्टम ROM गाइड](docs/CUSTOM_ROM_GUIDE.md) | `openwsa-rom-v1` पैकेज फ़ॉर्मेट और टूलिंग |
| [GPU और डिस्प्ले](docs/GPU_AND_DISPLAY.md) | रेंडरिंग पाइपलाइन, मल्टी-GPU और समस्या निवारण |
| [नेटवर्किंग और ब्रिज](docs/NETWORKING_AND_BRIDGES.md) | WFP आइसोलेशन, साझा फ़ोल्डर, Bluetooth और Wi-Fi ब्रिज |
| [FAQ और समस्या निवारण](docs/FAQ.md) | सामान्य समस्याएँ और समाधान |

## रोडमैप

- **LineageOS** (Android 17 और 18) को OpenWsa वर्चुअल-हार्डवेयर कॉन्ट्रैक्ट पर पोर्ट करना और GitHub Actions के माध्यम से बिल्ड प्रकाशित करना।
- AMD Radeon और Intel Arc संगतता सुधारना, तथा मल्टी-मॉनिटर मिक्स्ड-DPI सेटअप परीक्षण करना।
- Bluetooth, कैमरा, गेमपैड और की-मैपिंग समर्थन बढ़ाना।
- स्वचालित CI और रिलीज़ बिल्ड जोड़ना।
- भविष्य के प्रमुख रिलीज़ में **ARM64 Windows** होस्ट समर्थन का मूल्यांकन करना।

## योगदान और सुरक्षा

योगदान स्वागत योग्य हैं। पुल रिक्वेस्ट खोलने से पहले [CONTRIBUTING.md](CONTRIBUTING.md) पढ़ें और [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) का पालन करें। सुरक्षा समस्याओं के लिए [SECURITY.md](SECURITY.md) में दिए गए निजी रिपोर्टिंग प्रक्रिया का उपयोग करें।

## अनुरक्षक

**ITS Engineer** ([@itsengineer](https://github.com/itsengineer))  
संगठन: [Open-Source-WSA](https://github.com/Open-Source-WSA)

## अस्वीकरण और लाइसेंस

OpenWsa Next एक स्वतंत्र ओपन-सोर्स प्रोजेक्ट है और **Microsoft Corporation, Google LLC, या Intel Corporation से संबद्ध, समर्थित या प्रायोजित नहीं है**। Windows, Android, Google Play, Linux, Intel, Magisk और अन्य चिह्न उनके संबंधित स्वामियों की संपत्ति हैं।

इस रिपॉज़िटरी का मूल सोर्स कोड **Apache License 2.0** के अंतर्गत लाइसेंस प्राप्त है (देखें [LICENSE](LICENSE))। तृतीय-पक्ष घटक, जिनमें Linux 6.6 LTS कर्नेल (GPL-2.0-only), Magisk (GPL-3.0-only, Magisk रिलीज़ बंडलों में), और रिलीज़ आर्काइव में वैकल्पिक प्रोप्राइटरी बाइनरी शामिल हैं, अपने स्वयं के लाइसेंसों द्वारा शासित रहते हैं। देखें [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) और [NOTICE](NOTICE)।
