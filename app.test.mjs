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
