// Braille unicode pixel art canvas
// Each braille character (U+2800-U+28FF) encodes a 2x4 dot grid
// This gives pseudo-pixel resolution in the terminal

// Braille dot positions:
// (0,0) (1,0)    dot 1, dot 4
// (0,1) (1,1)    dot 2, dot 5
// (0,2) (1,2)    dot 3, dot 6
// (0,3) (1,3)    dot 7, dot 8

const BRAILLE_OFFSET = 0x2800;

// Bit positions for each dot in the braille character
const DOT_MAP: number[][] = [
	[0x01, 0x08], // row 0: dot 1, dot 4
	[0x02, 0x10], // row 1: dot 2, dot 5
	[0x04, 0x20], // row 2: dot 3, dot 6
	[0x40, 0x80], // row 3: dot 7, dot 8
];

export type ColorFn = (char: string) => string;

export class BrailleCanvas {
	private width: number; // in pixels (must be multiple of 2)
	private height: number; // in pixels (must be multiple of 4)
	private buffer: Uint8Array; // one byte per braille character cell
	private colorMap: Map<string, ColorFn>; // key: "charX,charY" -> color function

	constructor(width: number, height: number) {
		this.width = width % 2 === 0 ? width : width + 1;
		this.height = height % 4 === 0 ? height : height + (4 - (height % 4));
		const charCols = this.width / 2;
		const charRows = this.height / 4;
		this.buffer = new Uint8Array(charCols * charRows);
		this.colorMap = new Map();
	}

	get charWidth(): number {
		return this.width / 2;
	}

	get charHeight(): number {
		return this.height / 4;
	}

	get pixelWidth(): number {
		return this.width;
	}

	get pixelHeight(): number {
		return this.height;
	}

	set(x: number, y: number): void {
		if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
		const charCol = Math.floor(x / 2);
		const charRow = Math.floor(y / 4);
		const dotX = x % 2;
		const dotY = y % 4;
		const index = charRow * this.charWidth + charCol;
		this.buffer[index]! |= DOT_MAP[dotY]![dotX]!;
	}

	unset(x: number, y: number): void {
		if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
		const charCol = Math.floor(x / 2);
		const charRow = Math.floor(y / 4);
		const dotX = x % 2;
		const dotY = y % 4;
		const index = charRow * this.charWidth + charCol;
		this.buffer[index]! &= ~DOT_MAP[dotY]![dotX]!;
	}

	get(x: number, y: number): boolean {
		if (x < 0 || x >= this.width || y < 0 || y >= this.height) return false;
		const charCol = Math.floor(x / 2);
		const charRow = Math.floor(y / 4);
		const dotX = x % 2;
		const dotY = y % 4;
		const index = charRow * this.charWidth + charCol;
		return (this.buffer[index]! & DOT_MAP[dotY]![dotX]!) !== 0;
	}

	setColor(charX: number, charY: number, color: ColorFn): void {
		this.colorMap.set(`${charX},${charY}`, color);
	}

	drawSprite(
		offsetX: number,
		offsetY: number,
		sprite: number[][],
		color?: ColorFn,
	): void {
		for (let y = 0; y < sprite.length; y++) {
			const row = sprite[y]!;
			for (let x = 0; x < row.length; x++) {
				if (row[x]) {
					this.set(offsetX + x, offsetY + y);
					if (color) {
						const charX = Math.floor((offsetX + x) / 2);
						const charY = Math.floor((offsetY + y) / 4);
						this.setColor(charX, charY, color);
					}
				}
			}
		}
	}

	drawSpriteWithColors(
		offsetX: number,
		offsetY: number,
		sprite: number[][],
		colorMap: (ColorFn | null)[][],
	): void {
		for (let y = 0; y < sprite.length; y++) {
			const row = sprite[y]!;
			const colorRow = colorMap[y];
			for (let x = 0; x < row.length; x++) {
				if (row[x]) {
					this.set(offsetX + x, offsetY + y);
					const color = colorRow?.[x];
					if (color) {
						const charX = Math.floor((offsetX + x) / 2);
						const charY = Math.floor((offsetY + y) / 4);
						this.setColor(charX, charY, color);
					}
				}
			}
		}
	}

	drawLine(x0: number, y0: number, x1: number, y1: number): void {
		// Bresenham's line algorithm
		const dx = Math.abs(x1 - x0);
		const dy = Math.abs(y1 - y0);
		const sx = x0 < x1 ? 1 : -1;
		const sy = y0 < y1 ? 1 : -1;
		let err = dx - dy;
		let cx = x0;
		let cy = y0;

		while (true) {
			this.set(cx, cy);
			if (cx === x1 && cy === y1) break;
			const e2 = 2 * err;
			if (e2 > -dy) {
				err -= dy;
				cx += sx;
			}

			if (e2 < dx) {
				err += dx;
				cy += sy;
			}
		}
	}

	fillRect(x: number, y: number, w: number, h: number): void {
		for (let py = y; py < y + h; py++) {
			for (let px = x; px < x + w; px++) {
				this.set(px, py);
			}
		}
	}

	clear(): void {
		this.buffer.fill(0);
		this.colorMap.clear();
	}

	toString(): string {
		const lines: string[] = [];
		for (let charY = 0; charY < this.charHeight; charY++) {
			let line = '';
			for (let charX = 0; charX < this.charWidth; charX++) {
				const index = charY * this.charWidth + charX;
				const byte = this.buffer[index]!;
				const char = String.fromCharCode(BRAILLE_OFFSET + byte);
				const colorFn = this.colorMap.get(`${charX},${charY}`);
				line += colorFn ? colorFn(char) : char;
			}

			lines.push(line);
		}

		return lines.join('\n');
	}
}
