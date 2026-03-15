import React, {useMemo} from 'react';
import {Text} from 'ink';
import {BrailleCanvas} from '../canvas/BrailleCanvas.js';
import {getGrowthSprite, getBurnedWithSmoke} from '../canvas/animations.js';
import type {TreeType, TreeState} from '../data/types.js';
import {useAnimation} from '../hooks/useAnimation.js';
import {getSpriteWidth, getSpriteHeight} from '../canvas/sprites.js';

interface TreeViewProps {
	treeType: TreeType;
	state: TreeState;
	percent?: number;
	width?: number;
	height?: number;
}

export default function TreeView({
	treeType,
	state,
	percent = 1,
	width = 40,
	height = 44,
}: TreeViewProps) {
	const frame = useAnimation(3);

	const rendered = useMemo(() => {
		const canvas = new BrailleCanvas(width, height);

		if (state === 'burned') {
			const {stump, smoke} = getBurnedWithSmoke(frame);
			const stumpW = getSpriteWidth(stump);
			const stumpH = getSpriteHeight(stump);
			const offsetX = Math.floor((width - stumpW) / 2);
			const offsetY = height - stumpH;
			canvas.drawSprite(offsetX, offsetY, stump.pixels, stump.color);
			const smokeW = getSpriteWidth(smoke);
			canvas.drawSprite(
				Math.floor((width - smokeW) / 2),
				offsetY - smoke.pixels.length,
				smoke.pixels,
				smoke.color,
			);
		} else {
			const p = state === 'healthy' ? 1 : percent;
			const sprite = getGrowthSprite(treeType, p);
			const spriteW = getSpriteWidth(sprite);
			const spriteH = getSpriteHeight(sprite);
			const offsetX = Math.floor((width - spriteW) / 2);
			const offsetY = height - spriteH;

			// Draw canopy (above trunkStartRow)
			const trunkStart = sprite.trunkStartRow ?? spriteH;
			for (let y = 0; y < spriteH; y++) {
				const row = sprite.pixels[y]!;
				for (let x = 0; x < row.length; x++) {
					if (row[x]) {
						canvas.set(offsetX + x, offsetY + y);
						const color =
							y >= trunkStart && sprite.trunkColor
								? sprite.trunkColor
								: sprite.color;
						const charX = Math.floor((offsetX + x) / 2);
						const charY = Math.floor((offsetY + y) / 4);
						canvas.setColor(charX, charY, color);
					}
				}
			}
		}

		return canvas.toString();
	}, [treeType, state, percent, width, height, frame]);

	return <Text>{rendered}</Text>;
}
