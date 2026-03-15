export type TreeType =
	| 'grass'
	| 'sapling'
	| 'pine'
	| 'birch'
	| 'oak'
	| 'maple'
	| 'cherry'
	| 'redwood';

export type TreeState = 'growing' | 'healthy' | 'burned';

export type GrowthStage = 'seed' | 'growing' | 'full';

export interface Tree {
	id: string;
	type: TreeType;
	state: TreeState;
	sessionId: string;
	plantedAt: string; // ISO date
	position: {x: number; y: number};
}

export interface Session {
	id: string;
	startTime: string; // ISO date
	endTime?: string; // ISO date
	targetDuration?: number; // milliseconds
	completed: boolean;
	treeType: TreeType;
	treeId: string;
	blockedAttempts: number;
}

export interface ForestData {
	trees: Tree[];
	nextPosition: number;
}

export interface Config {
	defaultDuration?: number; // milliseconds
	soundVolumes: Record<string, number>;
}

export interface ActiveSession {
	session: Session;
	tree: Tree;
}

export function getTreeTypeForDuration(durationMs?: number): TreeType {
	if (!durationMs) return 'oak'; // open-ended gets a good tree
	const minutes = durationMs / 60_000;
	if (minutes < 15) return 'grass';
	if (minutes < 30) return 'sapling';
	if (minutes < 60) return 'pine';
	if (minutes < 90) return 'oak';
	if (minutes < 120) return 'maple';
	return 'redwood';
}
