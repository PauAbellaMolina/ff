import fs from 'node:fs';
import {PID_FILE} from '../utils/paths.js';

export function writePid(): void {
	fs.writeFileSync(PID_FILE, String(process.pid), 'utf-8');
}

export function readPid(): number | null {
	try {
		const pid = Number.parseInt(fs.readFileSync(PID_FILE, 'utf-8').trim(), 10);
		return Number.isNaN(pid) ? null : pid;
	} catch {
		return null;
	}
}

export function isRunning(pid: number): boolean {
	try {
		process.kill(pid, 0);
		return true;
	} catch {
		return false;
	}
}

export function clearPid(): void {
	try {
		fs.unlinkSync(PID_FILE);
	} catch {
		// File doesn't exist
	}
}
