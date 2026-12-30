import sanitizeHtml from "sanitize-html";

/**
 * Menyaring HTML dari editor sebelum disimpan (PRD bagian 10). Yang lolos hanya heading, paragraf,
 * list, tebal, miring, garis bawah, rata teks, dan link http, https, atau mailto.
 */
export const sanitizeContent = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: [
      ...["h2", "h3", "h4", "p", "br", "ul", "ol", "li"],
      ...["b", "strong", "i", "em", "u", "a"],
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      ...Object.fromEntries(
        ["h2", "h3", "h4", "p", "li"].map((tag) => [tag, ["style"]]),
      ),
    },
    allowedStyles: { "*": { "text-align": [/^(left|center|right)$/] } },
    allowedSchemes: ["http", "https", "mailto"],
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2",
      div: "p",
      a: sanitizeHtml.simpleTransform("a", {
        target: "_blank",
        rel: "noopener noreferrer",
      }),
    },
  }).trim();

/** Benar kalau HTML tidak berisi teks sama sekali. */
export const isEmptyHtml = (html: string) =>
  sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replaceAll("&nbsp;", " ")
    .trim() === "";
