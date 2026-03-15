import {decodeBrailleTrimmed} from '../decode.js';
import {colors} from '../colors.js';

// Grass/shrub -- for sessions < 15m
// Low bushy shape, wispy blades reaching upward

const seedArt = `\
⠀⠀⠀⢌⠀⠀
⠀⠀⣠⣿⡄⠀`;

const growingArt = `\
⠀⠀⠀⠀⡀⢀⠀⠀⠀⠀
⠀⠀⢀⠀⡇⢸⢀⠀⠀⠀
⠀⠀⢸⡀⣇⣸⢸⡀⠀⠀
⠀⢠⡾⣷⣿⣿⢾⣷⡄⠀
⣰⣿⣿⣿⣿⣿⣿⣿⣿⡆`;

const fullArt = `\
⠀⠀⠀⠀⠀⡀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⢀⠀⠀⡇⢀⠀⢸⠀⢀⠀⠀⡀⠀⠀
⠀⠀⢸⠀⠀⣇⢸⠀⢸⠀⢸⡀⠀⡇⠀⠀
⠀⡀⢸⡄⢠⣿⢸⡆⣸⡀⢸⡇⢠⡇⡀⠀
⠀⡇⣾⡇⢸⣿⣿⣷⣿⣇⣾⣇⢸⣷⡇⠀
⣶⣷⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣤`;

export const grass = {
	seed: {
		pixels: decodeBrailleTrimmed(seedArt),
		color: colors.lightGreen,
	},
	growing: {
		pixels: decodeBrailleTrimmed(growingArt),
		color: colors.lightGreen,
	},
	full: {
		pixels: decodeBrailleTrimmed(fullArt),
		color: colors.grass,
	},
};
