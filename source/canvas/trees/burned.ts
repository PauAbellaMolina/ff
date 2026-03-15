import {decodeBrailleTrimmed} from '../decode.js';
import {colors} from '../colors.js';

// Burned stump -- for abandoned sessions
// Charred broken trunk with wispy smoke

const stumpArt = `\
⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣰⠃⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢀⡴⣃⡀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠸⣧⣼⣁⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⣸⣿⣿⣿⣆⠀⠀⠀⠀⠀⠀
⠀⠀⣰⣿⣿⣿⣿⣿⠀⠀⠀⠀⠀⠀
⠀⢀⣿⣿⣿⣿⣿⣿⣧⠀⠀⠀⠀⠀
⠀⣼⣿⣿⣿⣿⣿⣿⣿⡆⠀⠀⠀⠀
⣸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣤⣀⠀⠀`;

const smoke1Art = `\
⠀⠀⠀⠀⡀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠈⠀⠀⠀
⠀⠀⠈⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⡀⠀⠀⠀⠀`;

const smoke2Art = `\
⠀⠀⠀⠀⠀⠀⠈⠀⠀⠀
⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀
⠀⠀⠀⠀⡀⠀⠀⠀⠀⠀`;

const smoke3Art = `\
⠀⠀⠀⠀⠀⡀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠈⠀⠀
⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀`;

export const burned = {
	stump: {
		pixels: decodeBrailleTrimmed(stumpArt),
		color: colors.charred,
	},
	smoke: [
		{
			pixels: decodeBrailleTrimmed(smoke1Art),
			color: colors.smoke,
		},
		{
			pixels: decodeBrailleTrimmed(smoke2Art),
			color: colors.smoke,
		},
		{
			pixels: decodeBrailleTrimmed(smoke3Art),
			color: colors.smoke,
		},
	],
};
