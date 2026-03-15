import {decodeBrailleTrimmed} from '../decode.js';
import {colors} from '../colors.js';

// Pine -- for sessions 30-60m
// Classic triangular conifer with layered tiers, pointed top

const seedArt = `\
⠀⠀⢀⡀⠀⠀
⠀⠀⢸⡇⠀⠀
⠀⢀⣾⣷⡀⠀`;

const growingArt = `\
⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⣸⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣰⢿⣄⠀⠀⠀⠀⠀
⠀⠀⠀⠀⣰⣯⣸⣽⣆⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣰⢿⣄⠀⠀⠀⠀⠀
⠀⠀⠀⣠⣾⣯⣹⣽⣷⣄⠀⠀⠀
⠀⠀⣠⣿⣷⣿⣿⣿⣾⣿⣄⠀⠀
⠀⣰⣿⣿⣿⣿⣿⣿⣿⣿⣿⣆⠀
⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣸⣿⣇⠀⠀⠀⠀⠀`;

const fullArt = `\
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣴⢿⣦⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⣠⣾⣯⣹⣽⣷⣄⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣾⢿⣷⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⢀⣴⣿⣯⣻⣽⣿⣦⡀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⣠⣿⣿⣷⣿⣿⣿⣾⣿⣿⣄⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⢀⣴⣿⢿⡿⣿⣦⡀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⢀⣴⣿⣿⣯⣻⣟⣽⣿⣿⣦⡀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⣠⣿⣿⣿⣷⣿⣿⣿⣿⣾⣿⣿⣿⣄⠀⠀⠀⠀⠀
⠀⠀⠀⣰⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣆⠀⠀⠀⠀
⠀⠀⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⠀⠀⠀
⠀⣼⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣧⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⣿⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀`;

export const pine = {
	seed: {
		pixels: decodeBrailleTrimmed(seedArt),
		color: colors.darkGreen,
	},
	growing: {
		pixels: decodeBrailleTrimmed(growingArt),
		color: colors.darkGreen,
		trunkColor: colors.trunk,
		trunkStartRow: 32,
	},
	full: {
		pixels: decodeBrailleTrimmed(fullArt),
		color: colors.forest,
		trunkColor: colors.trunk,
		trunkStartRow: 52,
	},
};
