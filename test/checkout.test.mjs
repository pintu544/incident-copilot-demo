import test from 'node:test'; import assert from 'node:assert';
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
const { buildCheckout } = require('../src/checkout.js');
test('builds checkout', () => { assert.equal(buildCheckout({customer:{email:' A@B.COM '},items:[{price:10,qty:2}]}).total, 20); });
