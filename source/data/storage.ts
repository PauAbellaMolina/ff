import fs from 'node:fs';
import {
	FF_DIR,
	SESSIONS_FILE,
	FOREST_FILE,
	CONFIG_FILE,
	BLOCKLIST_FILE,
	ACTIVE_SESSION_FILE,
} from '../utils/paths.js';
import type {Session, ForestData, Config, ActiveSession} from './types.js';

function ensureDir(): void {
	if (!fs.existsSync(FF_DIR)) {
		fs.mkdirSync(FF_DIR, {recursive: true});
	}
}

function readJSON<T>(filePath: string, fallback: T): T {
	ensureDir();
	try {
		const data = fs.readFileSync(filePath, 'utf-8');
		return JSON.parse(data) as T;
	} catch {
		return fallback;
	}
}

function writeJSON<T>(filePath: string, data: T): void {
	ensureDir();
	fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Sessions
export function getSessions(): Session[] {
	return readJSON<Session[]>(SESSIONS_FILE, []);
}

export function saveSessions(sessions: Session[]): void {
	writeJSON(SESSIONS_FILE, sessions);
}

export function addSession(session: Session): void {
	const sessions = getSessions();
	sessions.push(session);
	saveSessions(sessions);
}

export function updateSession(
	sessionId: string,
	updates: Partial<Session>,
): void {
	const sessions = getSessions();
	const index = sessions.findIndex((s) => s.id === sessionId);
	if (index !== -1) {
		sessions[index] = {...sessions[index]!, ...updates};
		saveSessions(sessions);
	}
}

// Forest
export function getForest(): ForestData {
	return readJSON<ForestData>(FOREST_FILE, {trees: [], nextPosition: 0});
}

export function saveForest(forest: ForestData): void {
	writeJSON(FOREST_FILE, forest);
}

// Config
export function getConfig(): Config {
	return readJSON<Config>(CONFIG_FILE, {soundVolumes: {}});
}

export function saveConfig(config: Config): void {
	writeJSON(CONFIG_FILE, config);
}

// Blocklist
const DEFAULT_BLOCKLIST = [
	'twitter.com',
	'x.com',
	'reddit.com',
	'youtube.com',
	'instagram.com',
	'facebook.com',
	'tiktok.com',
	'news.ycombinator.com',
	'netflix.com',
	'twitch.tv',
	'threads.net',
	'linkedin.com',
	'discord.com',
];

export function getUserBlocklist(): string[] {
	ensureDir();
	try {
		const data = fs.readFileSync(BLOCKLIST_FILE, 'utf-8');
		return data
			.split('\n')
			.map((line) => line.trim())
			.filter(Boolean);
	} catch {
		return [];
	}
}

export function saveUserBlocklist(domains: string[]): void {
	ensureDir();
	fs.writeFileSync(BLOCKLIST_FILE, domains.join('\n') + '\n', 'utf-8');
}

export function getEffectiveBlocklist(): string[] {
	const userList = getUserBlocklist();
	const combined = new Set([...DEFAULT_BLOCKLIST, ...userList]);
	return [...combined];
}

export function getDefaultBlocklist(): string[] {
	return [...DEFAULT_BLOCKLIST];
}

export function addToBlocklist(domain: string): void {
	const list = getUserBlocklist();
	if (!list.includes(domain)) {
		list.push(domain);
		saveUserBlocklist(list);
	}
}

export function removeFromBlocklist(domain: string): void {
	const list = getUserBlocklist();
	saveUserBlocklist(list.filter((d) => d !== domain));
}

// Active session (separate file for quick read/write)
export function getActiveSession(): ActiveSession | null {
	return readJSON<ActiveSession | null>(ACTIVE_SESSION_FILE, null);
}

export function saveActiveSession(active: ActiveSession | null): void {
	if (active === null) {
		try {
			fs.unlinkSync(ACTIVE_SESSION_FILE);
		} catch {
			// file doesn't exist, that's fine
		}

		return;
	}

	writeJSON(ACTIVE_SESSION_FILE, active);
}
