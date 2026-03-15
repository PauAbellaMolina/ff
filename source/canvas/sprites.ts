import type {TreeType, GrowthStage} from '../data/types.js';
import type {ColorFn} from './BrailleCanvas.js';
import {grass} from './trees/grass.js';
import {sapling} from './trees/sapling.js';
import {pine} from './trees/pine.js';
import {oak} from './trees/oak.js';
import {maple} from './trees/maple.js';
import {cherry} from './trees/cherry.js';
import {redwood} from './trees/redwood.js';
import {burned} from './trees/burned.js';

export interface SpriteData {
	pixels: number[][];
	color: ColorFn;
	trunkColor?: ColorFn;
	trunkStartRow?: number;
}

interface RawStage {
	pixels: number[][];
	color: ColorFn;
	trunkColor?: ColorFn;
	trunkStartRow?: number;
	colors?: {canopy: ColorFn; trunk: ColorFn};
}

function normalizeStage(raw: RawStage): SpriteData {
	return {
		pixels: raw.pixels,
		color: raw.colors?.canopy ?? raw.color,
		trunkColor: raw.colors?.trunk ?? raw.trunkColor,
		trunkStartRow: raw.trunkStartRow,
	};
}

const TREE_SPRITES: Record<TreeType, Record<GrowthStage, RawStage>> = {
	grass: grass,
	sapling: sapling as any,
	pine: pine as any,
	birch: pine as any,
	oak: oak as any,
	maple: maple as any,
	cherry: cherry as any,
	redwood: redwood as any,
};

export function getTreeSprite(type: TreeType, stage: GrowthStage): SpriteData {
	return normalizeStage(TREE_SPRITES[type][stage]);
}

export function getBurnedStump(): SpriteData {
	return burned.stump;
}

export function getSmokeFrame(frame: number): SpriteData {
	const idx = frame % burned.smoke.length;
	return burned.smoke[idx]!;
}

export function interpolateGrowth(percent: number): GrowthStage {
	if (percent < 0.2) return 'seed';
	if (percent < 0.7) return 'growing';
	return 'full';
}

export function getSpriteWidth(sprite: SpriteData): number {
	return Math.max(...sprite.pixels.map((row) => row.length));
}

export function getSpriteHeight(sprite: SpriteData): number {
	return sprite.pixels.length;
}
