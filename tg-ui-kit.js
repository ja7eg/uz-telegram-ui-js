/**
 * uz-telegram-ui-kit — Zero-dependency JS helper for Telegram bots
 * Works in Node.js, Deno, Bun, and Cloudflare Workers.
 */

export function escapeHtml(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function btn(text, opts = {}) {
  const b = { text };
  if (opts.callback_data !== undefined) b.callback_data = opts.callback_data;
  else if (opts.url !== undefined) b.url = opts.url;
  else if (opts.copy_text !== undefined) b.copy_text = { text: opts.copy_text };
  else if (opts.switch_inline_query !== undefined) b.switch_inline_query = opts.switch_inline_query;
  return b;
}

export function keyboard(rows) {
  return { inline_keyboard: rows };
}

export function bentoMenu(mainLabel, mainCb, pairs = []) {
  const rows = [[btn(mainLabel, { callback_data: mainCb })]];
  for (let i = 0; i < pairs.length; i += 2) {
    rows.push(pairs.slice(i, i + 2).map(([label, cb]) => btn(label, { callback_data: cb })));
  }
  return keyboard(rows);
}

export function paginationRow(page, totalPages, prefix = 'page') {
  return [
    btn('‹ Oldingi', { callback_data: page > 1 ? `${prefix}:${page - 1}` : `${prefix}:noop` }),
    btn(`${page} / ${totalPages}`, { callback_data: `${prefix}:noop` }),
    btn('Keyingi ›', { callback_data: page < totalPages ? `${prefix}:${page + 1}` : `${prefix}:noop` }),
  ];
}

export function toggleLabel(name, enabled, onText = 'Yoqilgan', offText = 'O‘chiq') {
  return `${name}: ${enabled ? onText : offText}`;
}

export function formatCard({ title, highlight = '', lines = [], footer = '' }) {
  const parts = [`<b>${escapeHtml(title)}</b>`];
  if (highlight) parts.push(`<code>${escapeHtml(highlight)}</code>`);
  if (lines.length) parts.push(`\n<blockquote>${lines.map(escapeHtml).join('\n')}</blockquote>`);
  if (footer) parts.push(`\n<i>${escapeHtml(footer)}</i>`);
  return parts.join('\n');
}
