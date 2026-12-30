import { expect, test } from "bun:test";

import { isEmptyHtml, sanitizeContent } from "@/lib/sanitize";

test("format yang diizinkan tetap ada", () => {
  const html =
    '<h2>Judul</h2><p style="text-align:center">a <b>b</b> <i>c</i> <u>d</u></p><ul><li>e</li></ul>';
  expect(sanitizeContent(html)).toBe(html);
});

test.each([
  ["<script>alert(1)</script>"],
  ["<img src=x onerror=alert(1)>"],
  ["<svg onload=alert(1)></svg>"],
  ['<iframe src="https://jahat.test"></iframe>'],
  ['<p onclick="alert(1)">x</p>'],
  ['<a href="javascript:alert(1)">x</a>'],
  ['<a href="jAvA&#x09;script:alert(1)">x</a>'],
  ['<a href="data:text/html,<script>alert(1)</script>">x</a>'],
  ['<a href="//jahat.test">x</a>'],
  ['<p style="background:url(https://jahat.test)">x</p>'],
  ["<style>body{display:none}</style>"],
  ["<form action=https://jahat.test><input name=password></form>"],
  ["<math><mtext><style><img src=x onerror=alert(1)></style></mtext></math>"],
])("dibersihkan: %s", (html) => {
  expect(sanitizeContent(html)).not.toMatch(
    /script|onerror|onload|onclick|iframe|data:|jahat|<img|<svg|<style|<form|<input|url\(/i,
  );
});

test("link dibuka di tab baru dengan aman", () => {
  expect(sanitizeContent('<a href="https://a.id" rel="x">k</a>')).toBe(
    '<a href="https://a.id" rel="noopener noreferrer" target="_blank">k</a>',
  );
  expect(sanitizeContent('<a href="mailto:a@b.id">k</a>')).toContain(
    'href="mailto:a@b.id"',
  );
});

test("isi tanpa teks dianggap kosong", () => {
  for (const html of ["", "<p><br></p>", "<p>&nbsp; </p>"])
    expect(isEmptyHtml(html)).toBe(true);
  expect(isEmptyHtml("<p>a</p>")).toBe(false);
});
