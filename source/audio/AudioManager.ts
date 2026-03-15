import {spawn, type ChildProcess} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOUNDS_DIR = path.join(__dirname, '..', '..', 'assets', 'sounds');

interface Channel {
	name: string;
	process: ChildProcess | null;
	volume: number;
	file: string;
	looping: boolean;
	shouldLoop: boolean;
}

class AudioManager {
	private channels: Map<string, Channel> = new Map();
	private cleanupRegistered = false;

	private registerCleanup(): void {
		if (this.cleanupRegistered) return;
		this.cleanupRegistered = true;

		const cleanup = () => {
			this.stopAll();
		};

		process.on('exit', cleanup);
		process.on('SIGINT', () => {
			cleanup();
			process.exit(0);
		});
		process.on('SIGTERM', () => {
			cleanup();
			process.exit(0);
		});
	}

	private getFilePath(file: string): string {
		// If it's an absolute path, use as-is
		if (path.isAbsolute(file)) return file;
		return path.join(SOUNDS_DIR, file);
	}

	play(name: string, file: string, volume = 0.5, loop = true): void {
		this.registerCleanup();

		// Stop existing channel if playing
		this.stop(name);

		const filePath = this.getFilePath(file);
		if (!fs.existsSync(filePath)) {
			return; // silently skip missing audio files
		}

		const channel: Channel = {
			name,
			process: null,
			volume: Math.max(0, Math.min(1, volume)),
			file: filePath,
			looping: false,
			shouldLoop: loop,
		};

		this.channels.set(name, channel);
		this.spawnPlayer(channel);
	}

	private spawnPlayer(channel: Channel): void {
		const args = ['-v', String(channel.volume), channel.file];
		const proc = spawn('afplay', args, {
			stdio: 'ignore',
			detached: false,
		});

		channel.process = proc;
		channel.looping = true;

		proc.on('exit', () => {
			if (channel.shouldLoop && channel.looping) {
				// Re-spawn for seamless looping
				this.spawnPlayer(channel);
			}
		});

		proc.on('error', () => {
			channel.looping = false;
		});
	}

	setVolume(name: string, volume: number): void {
		const channel = this.channels.get(name);
		if (!channel) return;

		channel.volume = Math.max(0, Math.min(1, volume));

		// Kill and respawn with new volume
		if (channel.process) {
			channel.looping = false;
			channel.process.kill();
			channel.looping = true;
			this.spawnPlayer(channel);
		}
	}

	stop(name: string): void {
		const channel = this.channels.get(name);
		if (!channel) return;

		channel.shouldLoop = false;
		channel.looping = false;
		if (channel.process) {
			channel.process.kill();
			channel.process = null;
		}

		this.channels.delete(name);
	}

	stopAll(): void {
		for (const [name] of this.channels) {
			this.stop(name);
		}
	}

	isPlaying(name: string): boolean {
		const channel = this.channels.get(name);
		return channel?.looping ?? false;
	}

	getVolume(name: string): number {
		return this.channels.get(name)?.volume ?? 0;
	}

	getPlayingChannels(): string[] {
		return [...this.channels.keys()].filter((name) => this.isPlaying(name));
	}
}

// Singleton
export const audioManager = new AudioManager();
