export interface ChannelDefinition {
	name: string;
	label: string;
	file: string;
	defaultVolume: number;
	category: string;
}

export const SOUND_CHANNELS: ChannelDefinition[] = [
	{
		name: 'rain-light',
		label: 'Light Rain',
		file: 'rain-light.mp3',
		defaultVolume: 0.5,
		category: 'nature',
	},
	{
		name: 'rain-heavy',
		label: 'Heavy Rain',
		file: 'rain-heavy.mp3',
		defaultVolume: 0.4,
		category: 'nature',
	},
	{
		name: 'coffee-shop',
		label: 'Coffee Shop',
		file: 'coffee-shop.mp3',
		defaultVolume: 0.4,
		category: 'ambient',
	},
	{
		name: 'keyboard',
		label: 'Keyboard',
		file: 'keyboard.mp3',
		defaultVolume: 0.3,
		category: 'ambient',
	},
	{
		name: 'fireplace',
		label: 'Fireplace',
		file: 'fireplace.mp3',
		defaultVolume: 0.5,
		category: 'nature',
	},
	{
		name: 'white-noise',
		label: 'White Noise',
		file: 'white-noise.mp3',
		defaultVolume: 0.3,
		category: 'noise',
	},
	{
		name: 'brown-noise',
		label: 'Brown Noise',
		file: 'brown-noise.mp3',
		defaultVolume: 0.3,
		category: 'noise',
	},
	{
		name: 'lofi',
		label: 'Lo-fi Beats',
		file: 'lofi-1.mp3',
		defaultVolume: 0.4,
		category: 'music',
	},
	{
		name: 'wind',
		label: 'Wind',
		file: 'wind.mp3',
		defaultVolume: 0.4,
		category: 'nature',
	},
	{
		name: 'library',
		label: 'Library',
		file: 'library.mp3',
		defaultVolume: 0.3,
		category: 'ambient',
	},
];

export function findChannel(nameOrAlias: string): ChannelDefinition | undefined {
	const lower = nameOrAlias.toLowerCase();
	return SOUND_CHANNELS.find(
		(ch) =>
			ch.name === lower ||
			ch.label.toLowerCase() === lower ||
			ch.name.startsWith(lower),
	);
}
