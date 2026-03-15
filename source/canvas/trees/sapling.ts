import {decodeBrailleTrimmed} from '../decode.js';
import {colors} from '../colors.js';

// Sapling -- for sessions 15-30m
// Thin trunk, small round canopy, young and delicate

const seedArt = `\
⠀⠀⢀⡀⠀⠀
⠀⠀⢸⡇⠀⠀
⠀⢀⣾⣷⡀⠀`;

const growingArt = `\
⠀⠀⠀⠀⢀⣀⡀⠀⠀⠀⠀
⠀⠀⠀⣰⠟⠛⢻⡄⠀⠀⠀
⠀⠀⢰⡏⠀⠀⠈⣷⠀⠀⠀
⠀⠀⠘⣧⡀⠀⣠⠟⠀⠀⠀
⠀⠀⠀⠈⠛⠛⠁⠀⠀⠀⠀
⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀
⠀⠀⠀⠀⣠⣷⣄⠀⠀⠀⠀`;

// trunkStartRow for growing: canopy is 5 braille rows = 20px, trimmed top ~2px
// trunk starts at the bare stem section

const fullArt = `\
⠀⠀⠀⠀⠀⠀⢀⣀⣀⡀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⣠⠞⠋⠀⠈⠙⢦⡀⠀⠀⠀⠀
⠀⠀⠀⣰⠃⠀⠀⠀⠀⠀⠀⢳⡀⠀⠀⠀
⠀⠀⢰⡏⠀⠀⣀⣀⠀⠀⠀⠈⣷⠀⠀⠀
⠀⠀⣿⠀⠀⣾⠟⢻⡆⠀⠀⠀⣿⡀⠀⠀
⠀⠀⢹⡄⠀⠈⠀⠈⠀⠀⠀⢠⡿⠀⠀⠀
⠀⠀⠀⠻⣄⠀⠀⠀⠀⠀⣠⠟⠁⠀⠀⠀
⠀⠀⠀⠀⠈⠛⠶⠶⠶⠛⠁⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⣸⣿⣇⠀⠀⠀⠀⠀⠀⠀`;

export const sapling = {
	seed: {
		pixels: decodeBrailleTrimmed(seedArt),
		color: colors.lightGreen,
	},
	growing: {
		pixels: decodeBrailleTrimmed(growingArt),
		color: colors.lightGreen,
		trunkColor: colors.trunk,
		trunkStartRow: 20,
	},
	full: {
		pixels: decodeBrailleTrimmed(fullArt),
		color: colors.lightGreen,
		trunkColor: colors.trunk,
		trunkStartRow: 32,
	},
};
