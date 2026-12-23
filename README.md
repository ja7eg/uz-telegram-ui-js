# JavaScript Telegram Bot UI helper | Node.js uchun o‘zbekcha InlineKeyboard va HTML kartochkalar

Node.js va ES module muhitlari uchun uchinchi tomon paketi talab qilmaydigan Telegram inline keyboard builder va HTML xabar formatlovchi JavaScript funksiyalari.

[JavaScript manba](tg-ui-kit.js) · [Download ZIP](https://github.com/ja7eg/uz-telegram-ui-js/archive/refs/heads/main.zip)

## Funksiyalar

- `btn`, `keyboard`: Bot API reply_markup uchun oddiy obyekt.
- `bentoMenu`: hero tugma va ikki ustunli qatorlar.
- `paginationRow`, `toggleLabel`: o‘zbekcha navigatsiya/sozlama.
- `formatCard`, `escapeHtml`: HTML xabar va dinamik matn escaping.

## Quick start

Fayl ES module eksportlaridan foydalanadi. Uni ESM loyihasiga joylang (yoki mahalliy nusxani .mjs qilib ishlating).

```js
import { bentoMenu, formatCard } from './tg-ui-kit.js';
const reply_markup = bentoMenu('Asosiy vosita', 'tool:main', [
  ['Katalog', 'menu:cat'], ['Sozlamalar', 'menu:set']
]);
const text = formatCard({ title: 'Natija', highlight: 'Namuna', lines: ['Tafsilot'] });
```

## FAQ

**Node.js Telegram bot uchun inline keyboard generator yoki HTML card helper kerakmi?** Ushbu JS moduli mos tuzilmalarni yaratadi; Telegraf/grammY yoki to‘g‘ridan-to‘g‘ri Bot API yuborish logikasi alohida.

**Cloudflare Workers’da ishlaydimi?** Manba tashqi dependency ishlatmaydi va ESM funksiyalaridan iborat. Node.js'da 6/6 lokal test o‘tdi; Cloudflare Workers/Deno/Bun deploylari mustaqil tekshirilmagan.

## Related projects / Boshqa qismlar

- [Combined Telegram UI Kit](https://github.com/ja7eg/uz-telegram-ui-kit)
- [Inline keyboard JSON](https://github.com/ja7eg/uz-telegram-inline-keyboard-json)
- [HTML message templates](https://github.com/ja7eg/uz-telegram-html-templates)
- [Python helper](https://github.com/ja7eg/uz-telegram-ui-python)
- [JavaScript helper](https://github.com/ja7eg/uz-telegram-ui-js)

[Official Telegram Bot API](https://core.telegram.org/bots/api) · [Telegram bot design guidelines](https://core.telegram.org/bots/guidelines)
