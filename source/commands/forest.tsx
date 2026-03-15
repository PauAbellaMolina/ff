import React, {useMemo, useState} from 'react';
import {Text, Box, Newline, useInput, useApp} from 'ink';
import {getForest} from '../data/storage.js';
import {BrailleCanvas} from '../canvas/BrailleCanvas.js';
import {
	getTreeSprite,
	getBurnedStump,
	getSmokeFrame,
	getSpriteWidth,
	getSpriteHeight,
} from '../canvas/sprites.js';
import {drawGround} from '../canvas/landscape.js';
import {useAnimation} from '../hooks/useAnimation.js';

const VISIBLE_WIDTH = 140; // braille pixels visible at once
const CANVAS_HEIGHT = 140; // tall enough for the biggest trees
const TREE_SPACING = 40; // space between tree centers
const GROUND_Y = CANVAS_HEIGHT - 4;

export default function Forest() {
	const {exit} = useApp();
	const forest = useMemo(() => getForest(), []);
	const [scrollX, setScrollX] = useState(0);
	const frame = useAnimation(3);

	const totalWidth = Math.max(
		VISIBLE_WIDTH,
		forest.trees.length * TREE_SPACING + 20,
	);
	const maxScroll = Math.max(0, totalWidth - VISIBLE_WIDTH);

	useInput((input, key) => {
		if (input === 'q' || key.escape) {
			exit();
		}

		if (key.leftArrow) {
			setScrollX((x) => Math.max(0, x - 8));
		}

		if (key.rightArrow) {
			setScrollX((x) => Math.min(maxScroll, x + 8));
		}
	});

	const rendered = useMemo(() => {
		if (forest.trees.length === 0) {
			return null;
		}

		// Render only the visible viewport — no cropping of ANSI strings needed
		const canvas = new BrailleCanvas(VISIBLE_WIDTH, CANVAS_HEIGHT);

		drawGround(canvas, GROUND_Y, 0.15);

		for (let i = 0; i < forest.trees.length; i++) {
			const tree = forest.trees[i]!;
			const worldX = i * TREE_SPACING + 10;
			// Shift tree position by scroll offset into viewport coordinates
			const baseX = worldX - scrollX;

			// Skip trees fully outside viewport
			if (baseX < -30 || baseX > VISIBLE_WIDTH + 10) continue;

			if (tree.state === 'burned') {
				const stump = getBurnedStump();
				const stumpW = getSpriteWidth(stump);
				const stumpH = getSpriteHeight(stump);
				const offsetX = baseX - Math.floor(stumpW / 2);
				const offsetY = GROUND_Y - stumpH;
				canvas.drawSprite(offsetX, offsetY, stump.pixels, stump.color);

				const smoke = getSmokeFrame(frame + i);
				const smokeW = getSpriteWidth(smoke);
				canvas.drawSprite(
					baseX - Math.floor(smokeW / 2),
					offsetY - smoke.pixels.length,
					smoke.pixels,
					smoke.color,
				);
			} else {
				const stage = tree.state === 'healthy' ? 'full' : 'growing';
				const sprite = getTreeSprite(tree.type, stage as any);
				const spriteW = getSpriteWidth(sprite);
				const spriteH = getSpriteHeight(sprite);
				const offsetX = baseX - Math.floor(spriteW / 2);
				const offsetY = GROUND_Y - spriteH;

				// Draw with trunk/canopy colors
				const trunkStart = sprite.trunkStartRow ?? spriteH;
				for (let y = 0; y < spriteH; y++) {
					const row = sprite.pixels[y]!;
					for (let x = 0; x < row.length; x++) {
						if (row[x]) {
							const px = offsetX + x;
							const py = offsetY + y;
							if (px < 0 || px >= VISIBLE_WIDTH) continue;
							canvas.set(px, py);
							const color =
								y >= trunkStart && sprite.trunkColor
									? sprite.trunkColor
									: sprite.color;
							const charX = Math.floor(px / 2);
							const charY = Math.floor(py / 4);
							canvas.setColor(charX, charY, color);
						}
					}
				}
			}
		}

		return canvas.toString();
	}, [forest.trees, scrollX, frame]);

	const healthyCount = forest.trees.filter(
		(t) => t.state === 'healthy',
	).length;
	const burnedCount = forest.trees.filter(
		(t) => t.state === 'burned',
	).length;

	return (
		<Box flexDirection="column" paddingX={1}>
			<Newline />
			<Text color="green" bold>
				  Your Forest
			</Text>
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Newline />
			{forest.trees.length === 0 ? (
				<Box paddingLeft={2}>
					<Text dimColor>
						Your forest is empty. Start a focus session to plant your
						first tree!
					</Text>
				</Box>
			) : (
				<>
					<Box paddingLeft={2}>
						<Text>{rendered}</Text>
					</Box>
					<Newline />
					<Text dimColor>  {'─'.repeat(50)}</Text>
					<Box paddingLeft={2}>
						<Text>
							<Text color="green">{healthyCount} trees</Text>
							{burnedCount > 0 && (
								<Text color="red">  {burnedCount} burned</Text>
							)}
							<Text dimColor>
								{'  '}Total: {forest.trees.length}
							</Text>
						</Text>
					</Box>
				</>
			)}
			<Newline />
			{maxScroll > 0 && (
				<Text dimColor>  [left/right] scroll  [q] quit</Text>
			)}
			{maxScroll === 0 && <Text dimColor>  [q] quit</Text>}
			<Newline />
		</Box>
	);
}
