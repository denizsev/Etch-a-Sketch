'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load } = require('./load');

test('grid size stays between 1 and 100', () => {
  const { clampSize } = load();
  assert.strictEqual(clampSize(0), 1);
  assert.strictEqual(clampSize(-5), 1);
  assert.strictEqual(clampSize(101), 100);
  assert.strictEqual(clampSize(64), 64);
});

test('grid size accepts slider strings and rounds them', () => {
  const { clampSize } = load();
  assert.strictEqual(clampSize('32'), 32);
  assert.strictEqual(clampSize(15.6), 16);
});

test('invalid grid size falls back to 16', () => {
  assert.strictEqual(load().clampSize('abc'), 16);
});

test('random colour is an HSL value with a hue below 360', () => {
  const app = load();
  app.math.random = () => 0.999999;
  assert.strictEqual(app.randomColor(), 'hsl(359, 80%, 55%)');
});

test('the page opens with a 16 x 16 grid and a drawn demo stroke', () => {
  const app = load();
  const squares = app.el('container').children;
  assert.strictEqual(squares.length, 256);
  assert.strictEqual(squares[4 * 16 + 2].style.backgroundColor, '#222');
});

test('creating a grid replaces the old squares and updates the label', () => {
  const app = load();
  app.createGrid(5);
  assert.strictEqual(app.el('container').children.length, 25);
  assert.strictEqual(app.el('container').style['--size'], 5);
  assert.strictEqual(app.el('sizeLabel').textContent, '5 \u00d7 5');
});

test('black mode paints a square dark', () => {
  const app = load();
  const square = app.element();
  app.paint(square);
  assert.strictEqual(square.style.backgroundColor, '#222');
});

test('rainbow mode paints a random hue', () => {
  const app = load();
  app.setMode('rainbow');
  app.math.random = () => 0.5;
  const square = app.element();
  app.paint(square);
  assert.strictEqual(square.style.backgroundColor, 'hsl(180, 80%, 55%)');
});

test('shade mode darkens by 10% per pass and stops at full black', () => {
  const app = load();
  app.setMode('shade');
  const square = app.element();
  app.paint(square);
  assert.strictEqual(square.style.backgroundColor, 'rgba(0, 0, 0, 0.1)');
  for (let i = 0; i < 15; i++) app.paint(square);
  assert.strictEqual(square.style.backgroundColor, 'rgba(0, 0, 0, 1)');
});

test('the clear button rebuilds the grid at the slider size', () => {
  const app = load();
  app.el('size').value = '3';
  app.el('clear').emit('click');
  assert.strictEqual(app.el('container').children.length, 9);
});
