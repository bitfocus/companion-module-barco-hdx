import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildFrame } from '../src/projector.js'

test('adds the checksum and escapes reserved bytes', () => {
	assert.equal(buildFrame([0x22, 0x42, 0x00]).toString('hex'), 'fe0022420064ff')
	assert.equal(buildFrame([0x7f, 0x01]).toString('hex'), 'fe007f018000ff')
	assert.equal(buildFrame([0xfe, 0x01]).toString('hex'), 'fe00807e01807fff')
	assert.equal(buildFrame([0xff, 0xff]).toString('hex'), 'fe00807f807f807eff')
})
