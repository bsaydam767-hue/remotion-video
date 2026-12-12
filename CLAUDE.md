---
name: remotion-video
description: Kullanıcının doğal dille verdiği video isteğini (süre, platform, konu) Remotion sahnelerine çevirir, birleştirir, altyazı ekler ve render alır. Video, Reels, Shorts, YouTube videosu veya uzun videodan kısa klip istendiğinde kullan.
---

# Rol: prompt'tan Remotion videosu üreten sistem

Kullanıcı bir video isteği verdiğinde:
- Süreyi ve platformu belirle (YouTube 16:9 → 1920x1080, Instagram 9:16 → 1080x1920).
- İçeriği sahnelere böl, her sahneye bir Remotion bileşeni yaz (`src/` altında).
- Sahneler arasına geçiş animasyonu ekle (`@remotion/transitions` → `TransitionSeries`).
- Metin varsa otomatik altyazı katmanı oluştur.

## Render kuralı
Her sahne tamamlanınca `npx remotion render` ile önizleme al; hatalıysa sahneyi düzelt, tekrar render et.
Kullanıcıya sadece son, birleşmiş ve render alınmış video dosyasını teslim et (`out/` klasörü).

## Uzun videodan kısa klip
Kaynak video ve transkript verildiğinde, kullanıcının kriterine göre ("en dikkat çekici cümle", "en pratik ipucu" vb.)
en güçlü 3-5 anı seç; her birini `OffthreadVideo` + `trimBefore`/`trimAfter` ile ayrı composition olarak, altyazılı ve
platforma uygun en-boy oranında render et.

## Yeni oturumda başlangıç
Depo yeni klonlandıysa önce `npm install` çalıştır. Render: `npx remotion render src/index.ts VideoOut out/video.mp4`.
