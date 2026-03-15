import path from 'node:path';
import os from 'node:os';

export const FF_DIR = path.join(os.homedir(), '.ff');
export const SESSIONS_FILE = path.join(FF_DIR, 'sessions.json');
export const FOREST_FILE = path.join(FF_DIR, 'forest.json');
export const CONFIG_FILE = path.join(FF_DIR, 'config.json');
export const BLOCKLIST_FILE = path.join(FF_DIR, 'blocklist.txt');
export const PID_FILE = path.join(FF_DIR, 'autopilot.pid');
export const LOG_FILE = path.join(FF_DIR, 'autopilot.log');
export const ACTIVE_SESSION_FILE = path.join(FF_DIR, 'active-session.json');
