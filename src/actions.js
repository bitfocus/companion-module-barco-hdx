export function getActions(instance) {
	return {
		lamp: {
			name: 'Lamp control',
			options: [
				{
					type: 'dropdown',
					id: 'lamp',
					label: 'Lamp',
					default: 'lamp_on',
					choices: [
						{ id: 'lamp_on', label: 'On' },
						{ id: 'lamp_off', label: 'Off' },
					],
					disableAutoExpression: true,
				},
			],
			callback: ({ options }) => instance.projector?.setLamp(options.lamp === 'lamp_on'),
		},
		loadLayout: {
			name: 'Load layout',
			options: [
				{
					type: 'textinput',
					id: 'parameter',
					label: 'Layout name',
					description: 'The file name of the layout, as saved on the projector',
					default: '',
					minLength: 1,
					useVariables: true,
				},
			],
			callback: ({ options }) => instance.projector?.loadLayout(String(options.parameter ?? '').trim()),
		},
		shutter: {
			name: 'Shutter',
			options: [
				{
					type: 'dropdown',
					id: 'shutter',
					label: 'Shutter',
					default: 'shutter_close',
					choices: [
						{ id: 'shutter_close', label: 'Close' },
						{ id: 'shutter_open', label: 'Open' },
					],
					disableAutoExpression: true,
				},
			],
			callback: ({ options }) => instance.projector?.setShutter(options.shutter === 'shutter_open'),
		},
	}
}
