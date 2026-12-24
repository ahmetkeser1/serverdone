# Serverdone tasarım kiti

Eski prototipten yalnızca tasarım dilinin temelleri alındı; ekran yok.

- `src/styles/tokens.css` — renk, gölge, köşe ve yazı tipi tokenları (açık ve koyu tema). Tailwind v4 `@theme inline` eşlemesi içinde.
- `src/styles/fonts.css` + `public/fonts/` — Inter, Google Sans Flex, Google Sans Code (yerel dosyalar).
- `src/assets/logo_mark.svg`, `logo_word.svg`, `public/favicon.svg` — logo.
- `src/components/Art.tsx` — `Logo`, `IsoServer` (izometrik sunucu çizimi), `IsoCube`.
- `src/components/ui/index.tsx` — Button, Input, Field, Card, Badge, Dialog, Switch, ChoiceCard, Segmented, CopyRow…
- `src/lib/utils.ts` — `cn`, `money`, `slug`, `wait`, `copy`.

Kurallar: 8 px boşluk sistemi; kartlar 8 px, düğme ve alanlar 6 px köşe; turuncu (accent) yalnızca vurgu için; ana renk mavi (#1D5BE8).
