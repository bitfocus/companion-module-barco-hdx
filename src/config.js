export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the projector',
			width: 8,
			default: '192.168.0.100',
			minLength: 1,
		},
	]
}
