import assert from 'node:assert/strict';
import test from 'node:test';
import { imageForLens } from './app.mjs';
test('a converging lens makes a real inverted image at twice the focal length', () => {
  assert.deepEqual(imageForLens(40, 20, 5), { kind: 'real', distance: 40, magnification: -1, height: -5 });
});
test('virtual and infinite cases retain their orientation and sign', () => {
  assert.deepEqual(imageForLens(10, 20, 5), { kind: 'virtual', distance: -20, magnification: 2, height: 10 });
  assert.equal(imageForLens(20, -20, 5).distance, -10);
  assert.equal(imageForLens(20, 20, 5).kind, 'at infinity');
  assert.throws(() => imageForLens(0, 20, 5), RangeError);
});

test('large finite distances and signed focal lengths avoid product overflow', () => {
  assert.deepEqual(imageForLens(4e160, 2e160, 5), { kind: 'real', distance: 4e160, magnification: -1, height: -5 });
  assert.equal(imageForLens(1e308, -1e308, 5).distance, -5e307);
});
test('height changes the image height without changing position or magnification', () => {
  const old = imageForLens(10, 20, 5);
  const next = imageForLens(10, 20, 8);
  assert.equal(next.distance, old.distance);
  assert.equal(next.magnification, old.magnification);
  assert.equal(next.height, 16);
});
