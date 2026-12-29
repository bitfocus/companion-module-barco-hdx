import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { Projector } from './projector.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class BarcoHdxInstance extends InstanceBase {
	/** @type {Projector | undefined} */
	projector

	async init(config) {
		this.setActionDefinitions(getActions(this))
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.projector = new Projector(
			{ host: config.host },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.projector?.destroy()
		this.projector = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
