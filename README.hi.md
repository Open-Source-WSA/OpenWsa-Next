<div align="center">

<img src="docs/assets/openwsa-logo.png" width="112" height="112" alt="OpenWsa Next logo" />

# OpenWsa Next

**Android ऐप्स, मूल Windows विंडो में।**

**Windows 11 x64** के लिए एक स्वतंत्र, ओपन-सोर्स **Android 15 QPR2 (API 35)** सबसिस्टम — Android ऐप्स को रीसाइज़ करने योग्य डेस्कटॉप विंडो में, आपके Windows ऐप्स के ठीक बगल में चलाएँ।

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)](#)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)

**भाषाएँ:** [English](README.md) · **हिन्दी** · [简体中文](README.zh-CN.md) · [Español](README.es.md)

<img src="docs/assets/docs-hero.svg" alt="OpenWsa Next — Android 15 QPR2, Linux 6.6 LTS और C++20 / WinUI 3 होस्ट पर आधारित, मूल और रीसाइज़ करने योग्य Windows डेस्कटॉप विंडो में चलते Android ऐप्स" width="100%" />

</div>

> [!TIP]
> **नए हैं? [सरल भाषा गाइड](docs/START_HERE.md) से शुरू करें।** यह बताती है कि OpenWsa Next क्या है, कौन सा डाउनलोड चुनें, इंस्टॉल कैसे करें, रोज़मर्रा के काम, सुरक्षा और हर कठिन शब्द — बिना डेवलपर होने की ज़रूरत के।

---

## OpenWsa Next क्या है?

**OpenWsa Next आपको Windows 11 पीसी पर Android ऐप्स सामान्य, रीसाइज़ करने योग्य डेस्कटॉप विंडो में चलाने देता है।**

हर Android ऐप को अपनी Windows विंडो मिलती है — टाइटल बार, टास्कबार बटन और Alt+Tab सपोर्ट के साथ। आप उसे किसी भी आकार तक खींच सकते हैं, मॉनिटरों के बीच ले जा सकते हैं, Windows कीबोर्ड से कॉपी-पेस्ट कर सकते हैं और साथ ही अपने Windows डेस्कटॉप पर काम करते रह सकते हैं।

अंदर एक हल्की **Hyper-V वर्चुअल मशीन** **Linux 6.6 LTS** कर्नेल पर **Android 15 QPR2** चलाती है। शून्य से बना **C++20 / WinUI 3** होस्ट स्टैक विंडो, ग्राफ़िक्स, ऑडियो, डिवाइस, नेटवर्क नीति और खुद VM को संभालता है, और फिर Android को Windows से ऐसे जोड़ता है कि वह विंडो के अंदर के फ़ोन स्क्रीन जैसा नहीं, बल्कि आपके डेस्कटॉप का हिस्सा लगता है।

> [!NOTE]
> OpenWsa Next एक स्वतंत्र समुदाय परियोजना है। यह **Microsoft Corporation, Google LLC, या Intel Corporation से संबद्ध, समर्थित या प्रायोजित नहीं है**। देखें [लाइसेंस और अस्वीकरण](README.md#license-and-disclaimer)।

## OpenWsa Next ही क्यों?

| क्या अलग है | आपके लिए इसका मतलब |
| :--- | :--- |
| **असली Windows विंडो, लाइव रीसाइज़िंग** | हर ऐप का डिस्प्ले मॉनिटर की अधिकतम सीमा पर बनता है और DirectComposition से विंडो तक क्लिप होता है। विंडो का किनारा खींचने पर Android ऐप को उसी जगह फिर से लेआउट करता है — कोई डिस्प्ले हॉट-प्लग नहीं, ऐप रीस्टार्ट नहीं, काली स्क्रीन नहीं। |
| **खुला होस्ट स्टैक** | Windows के बाइनरी, Android इंटीग्रेशन कोड, बूटलोडर, रिकवरी वातावरण और रिलीज़ टूलिंग सब Apache-2.0 के तहत सार्वजनिक रूप से विकसित होते हैं। किसी प्रोप्राइटरी Microsoft होस्ट की ज़रूरत नहीं। |
| **आपका GPU, आपकी पसंद** | हाई परफ़ॉर्मेंस (डिस्क्रीट), पावर सेविंग (इंटीग्रेटेड) या कोई ख़ास एडाप्टर चुनें। रेंडरिंग Direct3D 11, ANGLE और Vulkan के बीच WDDM 2.0+ NT हैंडल के ज़रिए ज़ीरो-कॉपी रास्ता लेती है, और ड्राइवर बिगड़ने पर OpenGL ES का फ़ॉलबैक है। |
| **Windows-नेटिव इंटीग्रेशन** | साझा फ़ोल्डर, क्लिपबोर्ड, नोटिफिकेशन, सिस्टम मीडिया कंट्रोल, टास्कबार वॉल्यूम, Windows Hello बायोमेट्रिक्स, मूल TSF इनपुट विधि और Windows का पालन करने वाली Material You थीम। |
| **डिफ़ॉल्ट रूप से निजी** | सख़्त Windows Filtering Platform आइसोलेशन Android को आपके होस्ट या लोकल नेटवर्क तक पहुँचने से रोकता है, जब तक आप Local network access चालू न करें। Google सेवाएँ और रूट वैकल्पिक पैकेज हैं। |
| **रिकवरी और ROM फ़्लैशिंग अंतर्निहित** | वर्चुअल बूटलोडर, AOSP रिकवरी और `fastbootd` प्रोडक्ट का हिस्सा हैं — बूट इमेज फ़्लैश करें, रिकवरी ऐड-ऑन इंस्टॉल करें, या पूरा कस्टम ROM लिखें, स्वचालित रोलबैक स्नैपशॉट के साथ। |
| **आपका डिवाइस, आपके नियम** | अंतर्निहित OTA और ROM टूलिंग (`openwsa-rom-v1`), डायनेमिक VHDX रूपांतरण, बूट-इमेज निरीक्षण, और दूसरे Android सिस्टम पोर्ट करने के लिए दस्तावेज़ीकृत वर्चुअल-हार्डवेयर कॉन्ट्रैक्ट। |

## मुख्य विशेषताएँ

### Windows जैसा महसूस होने वाला डेस्कटॉप
- **हर ऐप अपनी विंडो में** — फ़्रीफ़ॉर्म रीसाइज़िंग, स्नैपिंग, Alt+Tab और हर विंडो के लिए अलग टास्कबार एंट्री।
- **ज़ीरो-रिबिल्ड लाइव रीसाइज़** — विंडो का आकार बदलते समय डिस्प्ले वहीं रहता है; Android Freeform लगातार लेआउट बदलता है।
- **डेस्कटॉप विजेट, App Box और फ़्लोटिंग एज लॉन्चर**, APK ड्रैग-एंड-ड्रॉप इंस्टॉल के साथ।
- **अंतर्निहित APK इंस्टॉलर** — APK पर डबल-क्लिक करें, उसे विंडो पर खींचें, या OpenWsa Settings से इंस्टॉल करें।
- **VirtioFS साझा फ़ोल्डर** — Android को आपका Windows यूज़र फ़ोल्डर `/sdcard/Windows` पर दिखता है; कोई अतिरिक्त डिस्क इमेज नहीं।
- **मूल Windows TSF टेक्स्ट इनपुट**, IME कम्पोज़िशन और हार्डवेयर कीबोर्ड सपोर्ट।

### आपके हार्डवेयर का उपयोग करने वाला ग्राफ़िक्स
- **मल्टी-GPU चयन**: High performance, Power saving, या कोई ख़ास एडाप्टर।
- **Direct3D 11 + ANGLE + Vulkan** रेंडरिंग, `virtio-gpu` के ऊपर **gfxstream** के साथ।
- **मॉनिटर-सीलिंग स्वैप चेन** DirectComposition और `IDCompositionVisual::SetClip` से प्रस्तुत — सहज लाइव रीसाइज़िंग का आधार।
- Vulkan के ठीक से काम न करने पर ANGLE के ज़रिए **OpenGL ES फ़ॉलबैक**।
- **मल्टी-मॉनिटर सपोर्ट**, मिक्स्ड-DPI सेटअप सहित (हार्डवेयर पर निर्भर — रिपोर्ट का स्वागत है)।

### Windows इंटीग्रेशन
- फ़िंगरप्रिंट, फ़ेस और PIN के लिए **Windows Hello बायोमेट्रिक ब्रिज**।
- **नोटिफिकेशन और System Media Transport Controls (SMTC)**, टास्कबार वॉल्यूम सिंक, एयरप्लेन-मोड सिंक, और Material You एक्सेंट व थीम सिंक।
- **लाइव प्राइवेसी इंडिकेटर**, क्लिपबोर्ड शेयरिंग, कैमरा और ऑडियो ब्रिजिंग, और vsock (`22510` और `22511`) पर होस्ट Bluetooth व Wi-Fi ब्रिज।
- **डिफ़ॉल्ट रूप से सख़्त WFP नेटवर्क आइसोलेशन**, वैकल्पिक **Local network access** स्विच के साथ।

### जीवनचक्र और नियंत्रण
- **तीन VM जीवनचक्र मोड**: *As needed* (निष्क्रिय होने पर बंद), *Partially running* (HCS pause और तुरंत resume), और *Continuous*।
- **आठ UI भाषाएँ और Follow Windows**: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español — पहले बूट पर Android लोकेल सिंक के साथ।
- **OpenWsa Settings** — Apps, Widgets, System, Advanced और About टैब, और वैश्विक खोज।

### रिकवरी, ROM और पावर टूल्स
- **वर्चुअल बूटलोडर** — Pixel-शैली का बूट मेनू और लॉक/अनलॉक स्थिति।
- **AOSP रिकवरी** — लोकल अपडेट, ADB sideload, रोलबैक और स्टॉक बहाली।
- **`fastbootd`** — पोर्ट `5554` पर TCP से पार्टीशन फ़्लैशिंग।
- हर पार्टीशन लिखने से पहले **स्वचालित रोलबैक स्नैपशॉट**।
- **`openwsa-rom-v1`** कस्टम ROM पैकेज, डायनेमिक VHDX रूपांतरण, बूट-इमेज निरीक्षण व निर्माण, और साफ़ Bootloader Control Block इमेज।
- **सात-पैकेज रिलीज़ मैट्रिक्स**: Stock, GMS, Magisk, GMS + Magisk, Boot-Tools और दो Recovery ऐड-ऑन।

## यह किसके लिए है?

| आप हैं… | OpenWsa Next आपको देता है… |
| :--- | :--- |
| **कोई ऐसा व्यक्ति जिसे बस PC पर Android ऐप्स चाहिए** | निर्देशित Windows इंस्टॉलर, पैकेज चुनने की मदद, और सामान्य Windows प्रोग्राम जैसे व्यवहार करते ऐप्स। [यहाँ से शुरू करें](docs/START_HERE.md)। |
| **पावर यूज़र या टिंकरर** | GPU चयन, नेटवर्क आइसोलेशन नियंत्रण, VM जीवनचक्र मोड, `127.0.0.1:58526` पर ADB, साझा फ़ोल्डर और अंतर्निहित रिकवरी। |
| **ROM बिल्डर** | दस्तावेज़ीकृत वर्चुअल-हार्डवेयर कॉन्ट्रैक्ट, `openwsa-rom-v1` पैकेज, बूट-इमेज और VHDX टूलिंग, और रोलबैक-सुरक्षित फ़्लैशिंग। देखें [कस्टम ROM गाइड](docs/CUSTOM_ROM_GUIDE.md)। |
| **डेवलपर या योगदानकर्ता** | स्पष्ट होस्ट/गेस्ट आर्किटेक्चर, सीधा MSBuild और NDK वर्कफ़्लो, और पहला पुल रिक्वेस्ट भेजने के लिए मैत्रीपूर्ण जगह। शुरुआत करें [आर्किटेक्चर](docs/ARCHITECTURE.md) और [योगदान](CONTRIBUTING.md) से। |

## त्वरित शुरुआत

1. **आवश्यकताएँ जाँचें।** आपको Windows 11 x64 (बिल्ड 22000 या बाद का) और सक्षम वर्चुअलाइज़ेशन चाहिए। देखें [सिस्टम आवश्यकताएँ](README.md#system-requirements)।
2. [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) से **पैकेज डाउनलोड करें** और उसे `SHA256SUMS.txt` से सत्यापित करें।
3. एक **स्थायी फ़ोल्डर** (जैसे `D:\OpenWSA`) में **एक्सट्रैक्ट करें**, फिर **`Run-Install.cmd`** चलाएँ और एडमिनिस्ट्रेटर अनुमति स्वीकारें।
4. **पहले बूट की प्रतीक्षा करें** (एक से तीन मिनट)। Android Settings खुलता है, ऐप्स और आइकन सिंक होते हैं, और आप APK इंस्टॉल करने के लिए तैयार हैं।

> [!IMPORTANT]
> **Magisk बिल्ड:** Magisk-पैच्ड बूट इमेज इंस्टॉल होने पर बूटलोडर को कभी फिर से लॉक न करें। Zygisk डिफ़ॉल्ट रूप से बंद है; ज़रूरत हो तो Magisk → Settings → Zygisk में चालू करें और OpenWsa Next पुनः आरंभ करें।

चेकसम सत्यापन कमांड, पहली बार के सुझाव, अपडेट और साफ़ अनइंस्टॉल के लिए [इंस्टॉलेशन गाइड](docs/INSTALLATION.md) पढ़ें।

## अपना पैकेज चुनें

वर्तमान आधार **v2.3.0** है। हर पैकेज [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) पृष्ठ पर `SHA256SUMS.txt` के साथ प्रकाशित होता है।

| पैकेज | Google सेवाएँ | रूट (Magisk v31.1) | किसके लिए सबसे अच्छा |
| :--- | :---: | :---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | बिना Google सेवाओं और बिना रूट का साफ़ AOSP-शैली सेटअप |
| `OpenWSA-v2.3.0-GMS-x64.zip` | न्यूनतम | — | **अधिकांश लोगों के लिए** — बिना रूट Play Store और Play Services |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | हाँ | उन्नत उपयोगकर्ता जिन्हें बिना Google सेवाओं के रूट चाहिए |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | न्यूनतम | हाँ | उन्नत उपयोगकर्ता जिन्हें Google सेवाएँ और रूट दोनों चाहिए |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | दोनों इमेज | मैनुअल मरम्मत के लिए `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX फ़ाइलें और Linux 6.6 कर्नेल |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | GMS जोड़ता है | — | Recovery से Stock इंस्टॉल में Google सेवाएँ जोड़ें |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | GMS हटाता है | — | Recovery से GMS इंस्टॉल को बिना-GMS सेटअप में बदलें |

- **GMS** = Google Mobile Services: Google Play Store, Google Play Services और Google Services Framework। यह न्यूनतम सेट है, पूरा Google अनुभव नहीं।
- **Magisk** उन्नत उपयोगकर्ताओं के लिए वैकल्पिक रूट समाधान है। अगर आपको ख़ास तौर पर रूट नहीं चाहिए, तो बिना Magisk वाला बिल्ड चुनें।
- **तय नहीं कर पा रहे?** [कौन सा डाउनलोड चुनें?](docs/START_HERE.md#which-download-should-i-choose) या [FAQ](docs/FAQ.md#which-package-should-i-install) पढ़ें।

## सिस्टम आवश्यकताएँ

| घटक | न्यूनतम | अनुशंसित |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, बिल्ड 22000 (22H2) या बाद का | Windows 11 23H2, 24H2, या 26H2 x64 |
| **CPU** | Intel VT-x या AMD-V वाला 64-बिट x86_64 | हार्डवेयर वर्चुअलाइज़ेशन के साथ 4+ कोर / 8+ थ्रेड |
| **वर्चुअलाइज़ेशन** | Virtual Machine Platform या Hyper-V सक्षम | फ़र्मवेयर और Windows में Virtual Machine Platform व Hyper-V सक्षम |
| **RAM** | 8 GB (OpenWsa Next को 2–4 GB दें) | 16 GB या अधिक (4–6 GB आवंटन) |
| **GPU** | Direct3D 11 / WDDM 2.0+ GPU, नवीनतम ड्राइवर के साथ | डेडिकेटेड NVIDIA/AMD GPU या आधुनिक Intel इंटीग्रेटेड GPU |
| **स्टोरेज** | 6 GB खाली (SSD अत्यधिक अनुशंसित) | NVMe या SATA SSD पर 15 GB या अधिक |

> [!WARNING]
> **केवल Windows 11 x64।** Windows 10, 32-बिट Windows और ARM64 Windows होस्ट वर्तमान होस्ट स्टैक द्वारा समर्थित नहीं हैं। ARM64 होस्ट समर्थन रोडमैप का हिस्सा है; ARM Android ऐप्स x86_64 गेस्ट के अंदर बाइनरी ट्रांसलेशन से चलते हैं।

PowerShell में जाँचें कि वर्चुअलाइज़ेशन तैयार है या नहीं:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

## दस्तावेज़ हब

| मैं हूँ… | यहाँ से शुरू करें | फिर पढ़ें |
| :--- | :--- | :--- |
| **नया उपयोगकर्ता** | [यहाँ से शुरू करें](docs/START_HERE.md) | [इंस्टॉलेशन](docs/INSTALLATION.md) · [FAQ](docs/FAQ.md) · [शब्दावली](docs/GLOSSARY.md) |
| **पावर यूज़र या ROM बिल्डर** | [फ़्लैशिंग और रिकवरी](docs/FLASHING_AND_RECOVERY.md) | [कस्टम ROM गाइड](docs/CUSTOM_ROM_GUIDE.md) · [GPU और डिस्प्ले](docs/GPU_AND_DISPLAY.md) · [नेटवर्किंग और ब्रिज](docs/NETWORKING_AND_BRIDGES.md) |
| **डेवलपर** | [आर्किटेक्चर](docs/ARCHITECTURE.md) | [सोर्स से बिल्ड](docs/BUILDING.md) · [सोर्स इन्वेंटरी](SOURCE_INVENTORY.md) · [योगदान](CONTRIBUTING.md) |
| **योगदानकर्ता या अनुवादक** | [योगदान](CONTRIBUTING.md) | [अनुवाद नीति](docs/i18n/README.md) · [आचार संहिता](CODE_OF_CONDUCT.md) |

- **पूरा दस्तावेज़ मानचित्र:** [docs/README.md](docs/README.md)
- **दृश्य अवलोकन:** [सिस्टम आर्किटेक्चर](docs/assets/architecture.svg) · [बूट क्रम](docs/assets/boot-flow.svg) · [डिस्प्ले पाइपलाइन](docs/assets/display-pipeline.svg) · [फ़्लैशिंग और रिकवरी](docs/assets/recovery-flow.svg)
- **इंटरैक्टिव दस्तावेज़ पोर्टल:** [docs/index.html](docs/index.html) (इस फ़ोल्डर से GitHub Pages द्वारा होस्ट)
- **रिलीज़ नोट्स और इतिहास:** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)

## संगतता नोट्स

- **x64 गेस्ट, ARM ट्रांसलेशन के साथ** — Android `x86_64` के रूप में चलता है; `arm64-v8a` और `armeabi-v7a` ऐप्स रिलीज़ बंडलों में बाइनरी ट्रांसलेशन से चलते हैं। सख़्त anti-emulator, anti-cheat या ARM-kernel जाँच वाले ऐप्स मना कर सकते हैं।
- **GPU कवरेज** — मल्टी-GPU ज़ीरो-कॉपी रेंडरिंग Intel UHD + NVIDIA GeForce हार्डवेयर पर सत्यापित है। AMD Radeon, Intel Arc और पुराने WDDM ड्राइवर कम परीक्षित हैं। अगर Vulkan से गड़बड़ी हो, तो **Advanced → Bridging & sharing → Vulkan driver → None** चुनकर ANGLE के ज़रिए OpenGL ES इस्तेमाल करें और लॉग के साथ समस्या रिपोर्ट करें।
- **RAM और WSL2** — 8–12 GB मशीनों पर Android चलते समय भारी WSL2 वर्कलोड न चलाएँ; दोनों हाइपर-V मेमोरी साझा करते हैं।
- **Play Integrity और DRM** — Minimal GMS Play Store और Play Services देता है, पर वर्चुअल मशीन में हार्डवेयर-आधारित Play Integrity और Widevine L1 की गारंटी नहीं दी जा सकती।
- **कोड साइनिंग** — आधिकारिक होस्ट बाइनरी Authenticode-हस्ताक्षरित और टाइमस्टैम्प वाली हैं। पहले डाउनलोड पर Windows SmartScreen चेतावनी दे सकता है; इंस्टॉलर बंडल किए गए सर्टिफ़िकेट को विश्वसनीय बनाता है। देखें [SECURITY.md](SECURITY.md)।
- **स्थिर इंस्टॉल पथ** — इंस्टॉल के बाद एक्सट्रैक्ट किया फ़ोल्डर हटाने से पैकेज रजिस्ट्रेशन और शॉर्टकट टूट सकते हैं। स्थान बदलने पर नए स्थान से `Run-Install.cmd` फिर चलाएँ।

## रोडमैप

- **LineageOS** (Android 17 और 18) को OpenWsa वर्चुअल-हार्डवेयर कॉन्ट्रैक्ट पर पोर्ट करना और GitHub Actions से बिल्ड प्रकाशित करना।
- AMD Radeon और Intel Arc संगतता सुधारना, और मल्टी-मॉनिटर मिक्स्ड-DPI सेटअप परीक्षण करना।
- Bluetooth, कैमरा, गेमपैड और की-मैपिंग सपोर्ट बढ़ाना, और गेस्ट-साइड Bluetooth व Wi-Fi ब्रिज इंटीग्रेशन पूरा करना।
- स्वचालित CI और पुनरुत्पादनीय रिलीज़ बिल्ड जोड़ना।
- भविष्य के प्रमुख रिलीज़ में **ARM64 Windows** होस्ट समर्थन का मूल्यांकन करना।

## समुदाय, सुरक्षा और योगदान

- **योगदान का स्वागत है** — कोड, दस्तावेज़, अनुवाद, परीक्षण रिपोर्ट और हार्डवेयर परिणाम। पहले [CONTRIBUTING.md](CONTRIBUTING.md) पढ़ें और [आचार संहिता](CODE_OF_CONDUCT.md) का पालन करें।
- **बग मिला?** [issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) खोलें और अपना Windows बिल्ड, GPU, पैकेज वेरिएंट, दोहराने के चरण और लॉग दें।
- **सुरक्षा समस्या?** इसे [GitHub Security Advisories](https://github.com/Open-Source-WSA/OpenWsa-Next/security/advisories/new) के ज़रिए निजी तौर पर रिपोर्ट करें। कमज़ोरी के लिए कभी सार्वजनिक issue न खोलें। देखें [SECURITY.md](SECURITY.md)।
- **अनुवाद** — दस्तावेज़ पहले अंग्रेज़ी में लिखे जाते हैं; README अनुवाद रिपॉज़िटरी रूट में रहते हैं। देखें [अनुवाद नीति](docs/i18n/README.md)।

## अनुरक्षक

**ITS Engineer** ([@itsengineer](https://github.com/itsengineer))  
संगठन: [Open-Source-WSA](https://github.com/Open-Source-WSA)

## लाइसेंस और अस्वीकरण

OpenWsa Next एक स्वतंत्र ओपन-सोर्स परियोजना है और **Microsoft Corporation, Google LLC, या Intel Corporation से संबद्ध, समर्थित या प्रायोजित नहीं है**। Windows, Android, Google Play, Linux, Intel, Magisk और अन्य चिह्न उनके संबंधित स्वामियों की संपत्ति हैं।

इस रिपॉज़िटरी का मूल सोर्स कोड **Apache License 2.0** के तहत लाइसेंस प्राप्त है (देखें [LICENSE](LICENSE) और [NOTICE](NOTICE))। तृतीय-पक्ष घटक — जिनमें Linux 6.6 LTS कर्नेल (GPL-2.0-only), Magisk (GPL-3.0-only, Magisk रिलीज़ बंडलों में) और रिलीज़ आर्काइव में वैकल्पिक प्रोप्राइटरी बाइनरी शामिल हैं — अपने स्वयं के लाइसेंसों द्वारा शासित रहते हैं। देखें [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)।
