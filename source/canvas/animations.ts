import type {TreeType} from '../data/types.js';
import {
	getTreeSprite,
	getBurnedStump,
	getSmokeFrame,
	interpolateGrowth,
	type SpriteData,
} from './sprites.js';

export function getGrowthSprite(
	treeType: TreeType,
	percent: number,
): SpriteData {
	const stage = interpolateGrowth(percent);
	return getTreeSprite(treeType, stage);
}

export function getBurnedWithSmoke(
	frame: number,
): {stump: SpriteData; smoke: SpriteData} {
	return {
		stump: getBurnedStump(),
		smoke: getSmokeFrame(frame),
	};
}

// EQ visualizer bars for the sound mixer
export function getEQBars(
	frame: number,
	channelCount: number,
	maxHeight: number,
): number[] {
	const bars: number[] = [];
	for (let i = 0; i < channelCount; i++) {
		// Pseudo-random oscillation per channel
		const phase = i * 1.7 + frame * 0.3;
		const height = Math.floor(
			(Math.sin(phase) * 0.3 + Math.sin(phase * 2.3) * 0.2 + 0.5) *
				maxHeight,
		);
		bars.push(Math.max(1, Math.min(maxHeight, height)));
	}

	return bars;
}

// Falling leaves/particles for ambient forest animation
export interface Particle {
	x: number;
	y: number;
}

export function getParticles(
	frame: number,
	width: number,
	height: number,
	count = 5,
	seed = 0,
): Particle[] {
	const particles: Particle[] = [];
	for (let i = 0; i < count; i++) {
		const hash = Math.sin((i + seed) * 12.9898 + 78.233) * 43758.5453;
		const startX = Math.floor((hash - Math.floor(hash)) * width);
		const speed = 1 + (i % 3);
		const drift = Math.sin(frame * 0.1 + i) * 2;

		const x = Math.floor(startX + drift) % width;
		const y = (frame * speed + i * 7) % height;
		particles.push({x: (x + width) % width, y});
	}

	return particles;
}
