import { InstanceStatus, TCPHelper } from '@companion-module/base'

const PORT = 43680
const START = 0xfe
const STOP = 0xff
const ESCAPE = 0x80

// Makes the projector report whether the command worked
const ANSWER = [0x00, 0x03, 0x02]

const COMMANDS = {
	lampOn: [...ANSWER, 0x76, 0x1a, 0x01],
	lampOff: [...ANSWER, 0x76, 0x1a, 0x00],
	shutterOpen: [0x22, 0x42, 0x00],
	shutterClose: [0x23, 0x42, 0x00],
}

/** Bytes with a special meaning are sent as 0x80 followed by the byte minus 0x80 */
const escape = (byte) => (byte === ESCAPE || byte >= START ? [ESCAPE, byte - ESCAPE] : [byte])

export function buildFrame(command) {
	const address = 0
	const checksum = command.reduce((sum, byte) => sum + byte, address) % 256
	return Buffer.from([START, ...[address, ...command, checksum].flatMap(escape), STOP])
}

export class Projector {
	#tcp
	#events
	#received = []

	/**
	 * @param {{ host: string }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the projector')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, PORT)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
		this.#tcp.on('connect', () => (this.#received = []))
		this.#tcp.on('data', (data) => this.#receive(data))
	}

	destroy() {
		this.#tcp?.destroy()
	}

	setLamp(on) {
		this.#send(on ? COMMANDS.lampOn : COMMANDS.lampOff)
	}

	setShutter(open) {
		this.#send(open ? COMMANDS.shutterOpen : COMMANDS.shutterClose)
	}

	loadLayout(name) {
		if (!name) {
			this.#events.onLog('warn', 'No layout name given')
			return
		}
		this.#send([...ANSWER, 0x20, 0x90, ...Buffer.from(name, 'latin1'), 0x00])
	}

	#send(command) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', 'Not connected, so the command was not sent')
			return
		}
		this.#tcp
			.sendAsync(buildFrame(command))
			.catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}

	#receive(data) {
		for (const byte of data) {
			if (byte === START) this.#received = []
			else if (byte === STOP) this.#handleAnswer(this.#received)
			else this.#received.push(byte)
		}
	}

	#handleAnswer([, type, code, result]) {
		if (type !== 0x00) return
		if (code === 0x15) this.#events.onLog('warn', 'The projector did not accept the command')
		if (code === 0x03 && result === 0x00) this.#events.onLog('warn', 'The projector could not carry out the command')
	}
}
