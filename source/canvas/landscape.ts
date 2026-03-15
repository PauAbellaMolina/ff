import {BrailleCanvas} from './BrailleCanvas.js';
import {colors} from './colors.js';

export function drawGround(
	canvas: BrailleCanvas,
	groundY: number,
	density = 0.3,
): void {
	// Draw a ground line
	for (let x = 0; x < canvas.pixelWidth; x++) {
		canvas.set(x, groundY);
	}

	// Add scattered grass/dirt texture below ground line
	for (let y = groundY + 1; y < canvas.pixelHeight; y++) {
		for (let x = 0; x < canvas.pixelWidth; x++) {
			if (Math.random() < density) {
				canvas.set(x, y);
				const charX = Math.floor(x / 2);
				const charY = Math.floor(y / 4);
				canvas.setColor(charX, charY, colors.earth);
			}
		}
	}
}

export function drawHills(
	canvas: BrailleCanvas,
	baseY: number,
	amplitude = 4,
	frequency = 0.05,
	offset = 0,
): void {
	for (let x = 0; x < canvas.pixelWidth; x++) {
		const hillY =
			baseY - Math.floor(amplitude * Math.sin(x * frequency + offset));
		// Fill from hill contour to baseY
		for (let y = hillY; y <= baseY; y++) {
			canvas.set(x, y);
			const charX = Math.floor(x / 2);
			const charY = Math.floor(y / 4);
			canvas.setColor(charX, charY, colors.sage);
		}
	}
}

export function drawStars(
	canvas: BrailleCanvas,
	maxY: number,
	density = 0.005,
	seed = 42,
): void {
	// Deterministic "random" stars using a simple hash
	for (let y = 0; y < maxY; y++) {
		for (let x = 0; x < canvas.pixelWidth; x++) {
			const hash =
				Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
			const value = hash - Math.floor(hash);
			if (value < density) {
				canvas.set(x, y);
				const charX = Math.floor(x / 2);
				const charY = Math.floor(y / 4);
				canvas.setColor(charX, charY, colors.star);
			}
		}
	}
}
