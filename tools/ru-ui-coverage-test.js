const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../wled00/data/ru-ui.js'), 'utf8');
function translator(lang) {
  const context = {window: {}, localStorage: {getItem: () => lang}, document: {readyState: 'loading', addEventListener() {}}};
  vm.runInNewContext(source, context);
  return context.window.wledTranslate;
}
test('settings labels and safety warnings are translated in Russian only', () => {
  const ru = translator('ru'), en = translator('en');
  for (const [english, russian] of [
    ['UDP Port:', 'Порт UDP:'],
    ['Use Gamma correction for color:', 'Гамма-коррекция цвета:'],
    ['Current local time is', 'Местное время:'],
    ['⚠ Unencrypted transmission. An attacker on the same network can intercept form data!', '⚠ Данные передаются без шифрования. Злоумышленник в той же сети может перехватить данные формы!'],
    ['Enable ESP-NOW:', 'Включить ESP-NOW:'],
    ['Effect speed', 'Скорость эффекта'],
    ['Freeze', 'Заморозить'],
    ['File editor', 'Редактор файлов'],
    ['Show button labels', 'Показывать подписи кнопок'],
    ['Other network...', 'Другая сеть…']
  ]) { assert.equal(ru(english), russian); assert.equal(en(english), english); }
});
test('Russian mode translates dynamic text and attributes without changing English mode', () => {
  function run(lang) {
    let observer;
    const el = {nodeType: 1, tagName: 'DIV', closest: () => false, attrs: {title: 'Effect speed'}, getAttribute(k) {return this.attrs[k] || null}, setAttribute(k,v) {this.attrs[k]=v}, querySelectorAll: () => []};
    const text = {nodeType: 3, nodeValue: 'UDP Port:', parentElement: el};
    const document = {readyState:'complete', documentElement: el, body: el, getElementById: () => null, createTreeWalker: () => {let done=false; return {nextNode: () => done ? null : (done=true,text)}}};
    const context = {window:{}, document, localStorage:{getItem:()=>lang}, NodeFilter:{SHOW_TEXT:4}, MutationObserver: class {constructor(cb) {observer=cb} observe() {}}};
    vm.runInNewContext(source, context);
    if (observer) {text.nodeValue='Freeze'; el.attrs.title='File editor'; observer([{type:'characterData',target:text},{type:'attributes',target:el}]);}
    return {text:text.nodeValue, title:el.attrs.title};
  }
  assert.deepEqual(run('ru'), {text:'Заморозить', title:'Редактор файлов'});
  assert.deepEqual(run('en'), {text:'UDP Port:', title:'Effect speed'});
});
