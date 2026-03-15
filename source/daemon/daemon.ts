#!/usr/bin/env node

// Autopilot daemon — runs as a detached background process
// Polls for Claude Code sessions and auto-starts focus sessions

import fs from 'node:fs';
import {detectClaude} from './detector.js';
import {writePid, clearPid} from './pid.js';
import {
	getActiveSession,
	saveActiveSession,
	addSession,
	updateSession,
	getForest,
	saveForest,
	getEffectiveBlocklist,
} from '../data/storage.js';
import {activateBlocking, deactivateBlocking} from '../hosts/blocker.js';
import {generateId} from '../utils/ids.js';
import {LOG_FILE, FF_DIR} from '../utils/paths.js';
import type {Session, Tree} from '../data/types.js';

const POLL_INTERVAL = 5000; // 5 seconds
const GRACE_PERIOD = 5 * 60 * 1000; // 5 minutes

type State = 'idle' | 'active' | 'grace';

let state: State = 'idle';
let graceTimer: ReturnType<typeof setTimeout> | null = null;

function log(msg: string): void {
	const timestamp = new Date().toISOString();
	const line = `[${timestamp}] ${msg}\n`;
	try {
		if (!fs.existsSync(FF_DIR)) {
			fs.mkdirSync(FF_DIR, {recursive: true});
		}

		fs.appendFileSync(LOG_FILE, line, 'utf-8');
	} catch {
		// Silent fail
	}
}

function startSession(): void {
	const existing = getActiveSession();
	if (existing) {
		log('Session already active, skipping start');
		return;
	}

	const sessionId = generateId();
	const treeId = generateId();

	const session: Session = {
		id: sessionId,
		startTime: new Date().toISOString(),
		completed: false,
		treeType: 'oak',
		treeId,
		blockedAttempts: 0,
	};

	const tree: Tree = {
		id: treeId,
		type: 'oak',
		state: 'growing',
		sessionId,
		plantedAt: new Date().toISOString(),
		position: {x: 0, y: 0},
	};

	saveActiveSession({session, tree});
	addSession(session);

	try {
		activateBlocking(getEffectiveBlocklist());
		log('Blocking activated');
	} catch (error: any) {
		log(`Failed to activate blocking: ${error.message}`);
	}

	log(`Session started: ${sessionId}`);
}

function endSession(): void {
	const active = getActiveSession();
	if (!active) {
		log('No active session to end');
		return;
	}

	const endTime = new Date().toISOString();
	updateSession(active.session.id, {endTime, completed: true});

	const forest = getForest();
	forest.trees.push({
		...active.tree,
		state: 'healthy',
		position: {x: forest.nextPosition, y: 0},
	});
	forest.nextPosition += 1;
	saveForest(forest);

	saveActiveSession(null);

	try {
		deactivateBlocking();
		log('Blocking deactivated');
	} catch (error: any) {
		log(`Failed to deactivate blocking: ${error.message}`);
	}

	log(`Session ended: ${active.session.id}`);
}

async function poll(): Promise<void> {
	const claudeDetected = await detectClaude();

	switch (state) {
		case 'idle':
			if (claudeDetected) {
				log('Claude detected, starting session');
				state = 'active';
				startSession();
			}

			break;

		case 'active':
			if (!claudeDetected) {
				log('Claude not detected, entering grace period');
				state = 'grace';
				graceTimer = setTimeout(() => {
					if (state === 'grace') {
						log('Grace period expired, ending session');
						state = 'idle';
						endSession();
					}
				}, GRACE_PERIOD);
			}

			break;

		case 'grace':
			if (claudeDetected) {
				log('Claude re-detected during grace period, resuming');
				state = 'active';
				if (graceTimer) {
					clearTimeout(graceTimer);
					graceTimer = null;
				}
			}

			break;
	}
}

// Main daemon loop
function main(): void {
	writePid();
	log('Autopilot daemon started');

	const interval = setInterval(poll, POLL_INTERVAL);

	const cleanup = () => {
		clearInterval(interval);
		if (graceTimer) clearTimeout(graceTimer);
		clearPid();
		log('Autopilot daemon stopped');
		process.exit(0);
	};

	process.on('SIGTERM', cleanup);
	process.on('SIGINT', cleanup);
}

main();
