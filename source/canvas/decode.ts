// Decode braille unicode art strings back to pixel arrays
// This lets us store beautiful hand-crafted braille art as strings
// and convert them to pixel arrays for compositing on the canvas

const BRAILLE_OFFSET = 0x2800;

const DOT_MAP: number[][] = [
	[0x01, 0x08],
	[0x02, 0x10],
	[0x04, 0x20],
	[0x40, 0x80],
];

export function decodeBraille(art: string): number[][] {
	const lines = art.split('\n').filter((l) => l.length > 0);
	const charHeight = lines.length;
	const charWidth = Math.max(...lines.map((l) => [...l].length));
	const pixelWidth = charWidth * 2;
	const pixelHeight = charHeight * 4;

	const grid: number[][] = [];
	for (let py = 0; py < pixelHeight; py++) {
		grid.push(new Array(pixelWidth).fill(0) as number[]);
	}

	for (let cy = 0; cy < lines.length; cy++) {
		const chars = [...lines[cy]!];
		for (let cx = 0; cx < chars.length; cx++) {
			const code = chars[cx]!.codePointAt(0)! - BRAILLE_OFFSET;
			if (code < 0 || code > 0xff) continue;
			for (let dy = 0; dy < 4; dy++) {
				for (let dx = 0; dx < 2; dx++) {
					if (code & DOT_MAP[dy]![dx]!) {
						grid[cy * 4 + dy]![cx * 2 + dx] = 1;
					}
				}
			}
		}
	}

	return grid;
}

// Decode and trim empty borders
export function decodeBrailleTrimmed(art: string): number[][] {
	const grid = decodeBraille(art);
	const h = grid.length;
	if (h === 0) return [[0]];
	const w = grid[0]!.length;

	let minX = w;
	let maxX = 0;
	let minY = h;
	let maxY = 0;

	for (let y = 0; y < h; y++) {
		for (let x = 0; x < w; x++) {
			if (grid[y]![x]) {
				minX = Math.min(minX, x);
				maxX = Math.max(maxX, x);
				minY = Math.min(minY, y);
				maxY = Math.max(maxY, y);
			}
		}
	}

	if (maxX < minX) return [[0]];

	const trimmed: number[][] = [];
	for (let y = minY; y <= maxY; y++) {
		trimmed.push(grid[y]!.slice(minX, maxX + 1));
	}

	return trimmed;
}
