# E-Bron: App Store və Google Play mətnləri

Mötərizədə: mağazanın limiti / mətnin uzunluğu (simvol).
Söz seçimi tətbiqin öz qaydasına uyğundur: "bərbər" deyil, "usta" və "salon"
(tətbiq kişi, qadın və unisex salonlar üçündür).

## App Store

**Subtitle** (30 / 27)

```
Usta və salona onlayn növbə
```

**Promotional Text** (170 / 124)

```
Yaxınlığındakı usta və gözəllik salonlarını xəritədə tap, boş vaxtı gör və bir toxunuşla növbə al. Zəng etmədən, gözləmədən.
```

## Google Play

**Short description** (80 / 70)

```
Usta və salonları xəritədə tap, boş vaxtı gör, bir toxunuşla növbə al.
```

---

## English (if you add an English listing)

**App Store Subtitle** (30 / 27)

```
Book salons and specialists
```

**App Store Promotional Text** (170 / 111)

```
Find salons and specialists near you on the map, see free time slots and book in one tap. No calls, no waiting.
```

**Google Play Short description** (80 / 71)

```
Find salons and specialists on the map and book a free slot in one tap.
```

---

## Şəkillər

| Qovluq | Ölçü | Harada yüklənir |
|---|---|---|
| `app-store/` | 1320 × 2868 (5 şəkil) | App Store Connect → iPhone 6.9" Display |
| `play-store/` | 1080 × 1920 (5 şəkil) | Play Console → Phone screenshots |
| `play-store/feature-graphic.png` | 1024 × 500 | Play Console → Feature graphic (məcburi) |

Hamısı alfa kanalı olmayan PNG-dir, hər iki mağaza bunu qəbul edir.

Ekranlar tətbiqin Flutter kodundan bərpa olunub: `src/screens.html`
(rənglər `app_theme.dart`, mətnlər `app_az.arb`, salon adları `seed_demo.py`).
Yenidən yaratmaq üçün:

```
python store-assets/scripts/render.py
```

Xəritə: © OpenStreetMap iştirakçıları. Salon şəkilləri tətbiqin öz bazasından
və Unsplash-dən (pulsuz lisenziya) götürülüb.
