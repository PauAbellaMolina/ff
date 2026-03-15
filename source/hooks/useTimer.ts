import {useState, useEffect} from 'react';

interface TimerState {
	elapsed: number; // seconds
	remaining: number | null; // seconds, null if open-ended
	percentComplete: number;
	isComplete: boolean;
}

export function useTimer(
	startTimeIso: string,
	targetDurationMs?: number,
): TimerState {
	const [now, setNow] = useState(Date.now());

	useEffect(() => {
		const interval = setInterval(() => {
			setNow(Date.now());
		}, 1000);
		return () => clearInterval(interval);
	}, []);

	const startTime = new Date(startTimeIso).getTime();
	const elapsedMs = now - startTime;
	const elapsed = Math.floor(elapsedMs / 1000);

	if (targetDurationMs) {
		const remainingMs = Math.max(0, targetDurationMs - elapsedMs);
		const remaining = Math.ceil(remainingMs / 1000);
		const percentComplete = Math.min(1, elapsedMs / targetDurationMs);
		const isComplete = remainingMs <= 0;

		return {elapsed, remaining, percentComplete, isComplete};
	}

	return {
		elapsed,
		remaining: null,
		percentComplete: Math.min(1, elapsed / 3600), // scale to 1h for open-ended
		isComplete: false,
	};
}
