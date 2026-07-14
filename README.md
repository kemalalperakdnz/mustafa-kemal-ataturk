# Mustafa Kemal Atatürk — Ebedi Lider

Türkiye Cumhuriyeti'nin kurucusu **Mustafa Kemal Atatürk**'ü anmak için hazırlanmış, modern ve kapsamlı bir anma web sitesi.

![Tema](https://img.shields.io/badge/tema-siyah%20%26%20altın-C9A227?style=flat-square)
![Görseller](https://img.shields.io/badge/görseller-1975+-1a1a1a?style=flat-square)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3?style=flat-square&logo=bootstrap&logoColor=white)
![Python](https://img.shields.io/badge/sunucu-Python%203-3776AB?style=flat-square&logo=python&logoColor=white)

---

## Özellikler

| Bölüm | Açıklama |
|-------|----------|
| **Hakkında** | Hayat özeti, portreler ve dönem bilgileri |
| **Hayat Yolculuğu** | 273 maddelik kronoloji — arama, dönem filtresi, kademeli yükleme |
| **İlkeler & İnkılaplar** | Cumhuriyetçilik, laiklik ve modernleşme mirası |
| **Sözler** | Seçilmiş Atatürk sözleri |
| **Eserler & Mektuplar** | Nutuk, Geometri, mektuplar ve nutuk özetleri |
| **Galeri** | 1.975+ web-optimize görsel — lightbox, filtreleme, indirme |
| **10 Kasım Anma** | Geri sayım, mum ışığı, saygı duruşu |
| **Anıtkabir** | 360° sanal tur (360TR) ve harita / sokak görünümü |

## Ekran Görüntüsü

Site siyah-altın estetiği, altın imza detayları ve tam ekran galeri deneyimi sunar. Yerel sunucu ile tüm görseller indirilebilir.

## Kurulum

### Hızlı başlangıç (önerilen)

Windows'ta `baslat.bat` dosyasına çift tıklayın veya:

```bat
baslat.bat
```

Tarayıcıda açın: **http://localhost:8080**

### Manuel

```bash
python server.py
```

> Galeri indirme özelliği yerel sunucu üzerinden çalışır (`/api/download?path=images/...`). Dosyaları doğrudan `index.html` ile açarsanız site görünür; indirme API'si devre dışı kalır.

## Proje yapısı

```
├── index.html              # Ana sayfa
├── css/style.css           # Tema ve bileşen stilleri
├── js/
│   ├── main.js             # Etkileşimler, galeri, anma
│   ├── timeline-data.js    # Kronoloji verisi
│   ├── images-data.js      # Galeri manifesti
│   └── anitkabir-map.js    # Anıtkabir tam ekran & harita
├── images/                 # Galeri görselleri (~1975, web optimize)
├── logo/                   # Altın imza ve marka görselleri
├── data/                   # Kronoloji kaynak metni
├── scripts/                # Veri üretim scriptleri
├── server.py               # Yerel HTTP sunucusu
└── baslat.bat              # Windows başlatıcı
```

## Teknolojiler

- HTML5, CSS3, JavaScript (vanilla)
- [Bootstrap 5.3](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [AOS](https://michalsnik.github.io/aos/) — scroll animasyonları
- Python `http.server` — statik sunucu ve indirme API'si

## Dış kaynaklar

- 360° Anıtkabir turu: [360TR](https://www.360tr.com)
- Harita: Google Maps (gömülü iframe)

## Lisans

Bu proje eğitim ve anma amaçlıdır. Görsellerin telif hakları ilgili sahiplerine aittir.

---

**Ne mutlu Türküm diyene!**
