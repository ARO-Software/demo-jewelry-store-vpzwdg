# مجوهرات العروسة · Al-Aroosa Jewellery — Demo Site

- **Business:** مجوهرات العروسة (Al-Aroosa — "The Bride" Jewellery)
- **Category:** jewellery (bridal-focused)
- **pitch_type:** site
- **Build date:** 2026-07-11
- **Demo URL:** https://aro-software.github.io/demo-jewelry-store-vpzwdg/
- **Locale:** Arabic-first, full RTL (`<html lang="ar" dir="rtl">`)

## About this build
Static single-page demo built as a paid web-agency pitch by **ARO Solutions**.
Bridal-luxury art direction leaning into the name *العروسة (The Bride)* — a warm
gold and wine-plum palette with a rose/blush accent, calligraphic Arabic display
type (**Aref Ruqaa**) paired with a clean body face (**El Messiri**).

### Sections
Hero (typographic logotype «مجوهرات العروسة») · نبذة (about) · المجموعات
(collections: bridal sets, engagement rings, gold sets, necklaces, bracelets,
gifts) · المعرض (gallery) · الزيارة (hours + Google Maps embed + directions) ·
تواصل (contact with prominent WhatsApp CTA + tel).

### Tech
- Vanilla HTML / CSS / JS. No frameworks, no build step, no trackers.
- Mobile-first (tested 375px, tap targets ≥ 44px, `clamp()` fluid type).
- Motion: hero entrance, IntersectionObserver scroll-reveals, sticky condensing
  header, smooth-scroll nav, gentle gallery zoom/parallax — transform/opacity only,
  60fps. Fully respects `prefers-reduced-motion`.
- Fonts via Google Fonts CDN. Images are local (`assets/photo-1..5.jpg`), never hotlinked.

### Business data
- Phone / WhatsApp: +962 7 9670 0218 · https://wa.me/962796700218
- Address: شارع ياجوز ٩٢، عمّان، الأردن (Yajouz Rd. 92, Amman)
- Hours: Sat–Thu 10:30 AM–9:00 PM · Fri closed

## Files
- `index.html` — markup
- `styles.css` — styling (mobile-first, RTL)
- `script.js` — interactions
- `assets/` — 5 real photos

---
Demo by ARO Solutions · https://www.aro.solutions
