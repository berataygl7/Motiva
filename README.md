# Araç Rehberi — Cursor Paketi

Roadmap: 12 faz, her faz ayrı dosya, her faz içinde küçük görevler (G1, G2…).

## Kurulum
1. ZIP'i proje köküne aç (`.cursor/` gizli klasör; dahil et).
2. Cursor → Settings → Rules: `.cursor/rules` görünmeli. `AGENTS.md` kökte kalmalı.

## Kullanım
- Yeni sohbet → `/sonraki-gorev` → `/gorev-uygula @docs/roadmap/faz-XX-....md G2`
- Her görev ayrı sohbet. Roadmap'i prompta yapıştırma; dosyayı `@` ile ekle.
- İlk adım: `docs/prompts/ilk-prompt.md` (mevcut repoyu analiz eder, değiştirmez).

## Yapı
```text
AGENTS.md                     kısa kalıcı kurallar
.cursor/rules/*.mdc           00 her zaman açık; diğerleri dosya türüne göre
.cursor/commands/             /gorev-uygula, /sonraki-gorev
docs/roadmap/00-INDEX.md      dizin + T01–T15 eşleme
docs/roadmap/faz-XX-*.md      12 faz dosyası
docs/spec/                    alan bilgisi (görev yalnızca ihtiyacını okur)
docs/spec/13-teknoloji.md     teknoloji ve sürüm hedefleri
DUZELTMELER_VE_ONERILER.md    düzeltmeler + eklenebilecek öneriler
```
