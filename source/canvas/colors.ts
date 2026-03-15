import chalk from 'chalk';
import type {ColorFn} from './BrailleCanvas.js';

// Black and white aesthetic — no color, let the terminal handle it
const identity: ColorFn = (s: string) => s;
const dim: ColorFn = (s: string) => chalk.dim(s);

export const colors = {
	// All tree/canopy colors — passthrough
	darkGreen: identity,
	lightGreen: identity,
	emerald: identity,
	sage: identity,
	forest: identity,

	// Trunk — same as canopy, no distinction needed in monochrome
	trunk: identity,
	darkBrown: identity,
	lightBrown: identity,

	// Pinks
	pink: identity,
	hotPink: identity,
	blossom: identity,

	// Fire / burn — dim for contrast
	fire: identity,
	ember: identity,
	ash: dim,
	smoke: dim,
	charred: dim,

	// Earth
	ground: dim,
	grass: identity,
	earth: dim,

	// Sky
	sky: identity,
	star: identity,

	// Other
	white: identity,
	yellow: identity,
	red: identity,
	dim,
	cyan: identity,
};
