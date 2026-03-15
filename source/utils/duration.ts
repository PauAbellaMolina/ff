export function parseDuration(input: string): number | null {
	const match = /^(\d+)\s*(m|min|mins|minutes|h|hr|hrs|hours|s|sec|secs|seconds)$/i.exec(
		input.trim(),
	);
	if (!match) return null;

	const value = Number.parseInt(match[1]!, 10);
	const unit = match[2]!.toLowerCase();

	if (unit.startsWith('h')) return value * 60 * 60 * 1000;
	if (unit.startsWith('s')) return value * 1000;
	return value * 60 * 1000; // minutes
}

export function formatDuration(ms: number): string {
	const totalSeconds = Math.floor(ms / 1000);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	if (hours > 0) {
		return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
	}

	return `${minutes}m ${seconds.toString().padStart(2, '0')}s`;
}

export function formatTime(seconds: number): string {
	const h = Math.floor(seconds / 3600);
	const m = Math.floor((seconds % 3600) / 60);
	const s = seconds % 60;

	if (h > 0) {
		return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
	}

	return `${m}:${s.toString().padStart(2, '0')}`;
}
