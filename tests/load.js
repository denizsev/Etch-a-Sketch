'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Minimal stand-in for the DOM so the browser script runs unchanged in Node.
function element(extra = {}) {
  const classes = new Set();
  const listeners = {};
  const el = {
    children: [], dataset: {}, textContent: '', innerHTML: '', value: '', disabled: false,
    style: { setProperty(name, value) { this[name] = value; } },
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      contains: (c) => classes.has(c),
    },
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    emit(type, event = {}) { (listeners[type] || []).forEach((fn) => fn(event)); },
    appendChild(child) { this.children.push(...(child.isFragment ? child.children : [child])); return child; },
    replaceChildren(...next) { this.children = next; },
    querySelectorAll() { return this.children; },
    querySelector() { return null; },
    setAttribute() {},
    getAttribute() { return null; },
    ...extra,
  };
  return el;
}

function load() {
  const byId = {};
  let mode = 'black';
  const math = Object.create(Math);
  const context = {
    Math: math,
    setTimeout: () => 0,
    window: { matchMedia: () => ({ matches: true }) },
    document: {
      getElementById: (id) => (byId[id] ||= element()),
      querySelector: () => ({ value: mode }),
      createElement: () => element(),
      createDocumentFragment: () => element({ isFragment: true }),
    },
  };
  vm.createContext(context);
  const source = fs.readFileSync(path.join(__dirname, '..', 'myScript.js'), 'utf8');
  vm.runInContext(source + '\n;globalThis.app = { clampSize, randomColor, createGrid, paint };', context);
  return {
    ...context.app,
    element,
    math,
    el: (id) => context.document.getElementById(id),
    setMode: (next) => { mode = next; },
  };
}

module.exports = { load };
