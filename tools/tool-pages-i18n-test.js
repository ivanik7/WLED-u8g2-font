const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

for (const file of ['welcome.htm', 'pixelforge/pixelforge.htm']) {
	test(`${file} respects the saved Russian or English language`, () => {
		const html = fs.readFileSync(`wled00/data/${file}`, 'utf8');
		const script = html.match(/<script data-tool-i18n>([\s\S]*?)<\/script>/);
		assert.ok(script, 'page has an embedded localization script');
		for (const lang of ['ru', 'en']) {
			const element = { textContent: 'Hello', dataset: { ru: 'Привет' } };
			const document = { documentElement: { lang: 'en' }, querySelectorAll: selector => selector === '[data-ru]' ? [element] : [] };
			vm.runInNewContext(script[1], { document, localStorage: { getItem: key => key === 'wled.ui.language' ? lang : null } });
			assert.equal(document.documentElement.lang, lang);
			assert.equal(element.textContent, lang === 'ru' ? 'Привет' : 'Hello');
		}
	});
}
