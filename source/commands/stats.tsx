import React, {useMemo} from 'react';
import {Text, Box, Newline} from 'ink';
import {getSessions} from '../data/storage.js';
import {formatDuration} from '../utils/duration.js';
import {BrailleCanvas} from '../canvas/BrailleCanvas.js';
import {colors} from '../canvas/colors.js';

function calculateStats() {
	const sessions = getSessions();
	const now = new Date();
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
	const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

	const completed = sessions.filter((s) => s.completed);
	const abandoned = sessions.filter((s) => !s.completed && s.endTime);

	const totalFocusMs = sessions
		.filter((s) => s.endTime)
		.reduce((sum, s) => {
			const duration =
				new Date(s.endTime!).getTime() - new Date(s.startTime).getTime();
			return sum + duration;
		}, 0);

	const todayMs = sessions
		.filter((s) => s.endTime && new Date(s.startTime) >= today)
		.reduce((sum, s) => {
			return (
				sum + (new Date(s.endTime!).getTime() - new Date(s.startTime).getTime())
			);
		}, 0);

	const weekMs = sessions
		.filter((s) => s.endTime && new Date(s.startTime) >= weekAgo)
		.reduce((sum, s) => {
			return (
				sum + (new Date(s.endTime!).getTime() - new Date(s.startTime).getTime())
			);
		}, 0);

	const monthMs = sessions
		.filter((s) => s.endTime && new Date(s.startTime) >= monthAgo)
		.reduce((sum, s) => {
			return (
				sum + (new Date(s.endTime!).getTime() - new Date(s.startTime).getTime())
			);
		}, 0);

	// Calculate streak using local dates
	let streak = 0;
	const daySet = new Set<string>();
	const toLocalDate = (d: Date) =>
		`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

	for (const s of completed) {
		daySet.add(toLocalDate(new Date(s.startTime)));
	}

	const checkDate = new Date(today);
	while (true) {
		if (daySet.has(toLocalDate(checkDate))) {
			streak++;
			checkDate.setDate(checkDate.getDate() - 1);
		} else {
			break;
		}
	}

	// Average session length
	const avgMs =
		completed.length > 0
			? completed.reduce((sum, s) => {
					if (!s.endTime) return sum;
					return (
						sum +
						(new Date(s.endTime).getTime() - new Date(s.startTime).getTime())
					);
				}, 0) / completed.length
			: 0;

	// Daily breakdown for the week (for chart)
	const dailyMinutes: number[] = [];
	for (let i = 6; i >= 0; i--) {
		const day = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
		const dayStr = day.toISOString().slice(0, 10);
		const dayMs = sessions
			.filter(
				(s) =>
					s.endTime && s.startTime.startsWith(dayStr),
			)
			.reduce((sum, s) => {
				return (
					sum +
					(new Date(s.endTime!).getTime() - new Date(s.startTime).getTime())
				);
			}, 0);
		dailyMinutes.push(Math.floor(dayMs / 60_000));
	}

	return {
		totalSessions: sessions.length,
		completed: completed.length,
		abandoned: abandoned.length,
		totalFocusMs,
		todayMs,
		weekMs,
		monthMs,
		streak,
		avgMs,
		dailyMinutes,
	};
}

function WeekChart({dailyMinutes}: {dailyMinutes: number[]}) {
	const max = Math.max(...dailyMinutes, 1);
	const chartHeight = 8; // braille pixels per bar = 2 chars tall
	const barWidth = 4;
	const canvasWidth = dailyMinutes.length * (barWidth + 2) + 2;
	const canvasHeight = chartHeight + 4;

	const canvas = new BrailleCanvas(canvasWidth, canvasHeight);

	for (let i = 0; i < dailyMinutes.length; i++) {
		const minutes = dailyMinutes[i]!;
		const barHeight = Math.max(1, Math.floor((minutes / max) * chartHeight));
		const x = i * (barWidth + 2) + 2;
		const y = canvasHeight - barHeight;

		for (let py = y; py < canvasHeight; py++) {
			for (let px = x; px < x + barWidth; px++) {
				canvas.set(px, py);
				const charX = Math.floor(px / 2);
				const charY = Math.floor(py / 4);
				canvas.setColor(
					charX,
					charY,
					minutes > 0 ? colors.lightGreen : colors.dim,
				);
			}
		}
	}

	return <Text>{canvas.toString()}</Text>;
}

export default function Stats() {
	const stats = useMemo(() => calculateStats(), []);

	if (stats.totalSessions === 0) {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text dimColor>
					  No sessions yet. Start your first focus session with{' '}
					<Text color="green">ff start</Text>
				</Text>
				<Newline />
			</Box>
		);
	}

	return (
		<Box flexDirection="column" paddingX={1}>
			<Newline />
			<Text color="green" bold>  Focus Statistics</Text>
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Newline />

			<Box paddingLeft={2} flexDirection="column">
				<Text bold>Time Focused</Text>
				<Text>
					Today:{'     '}
					<Text color="cyan">{formatDuration(stats.todayMs)}</Text>
				</Text>
				<Text>
					This week:{'  '}
					<Text color="cyan">{formatDuration(stats.weekMs)}</Text>
				</Text>
				<Text>
					This month: <Text color="cyan">{formatDuration(stats.monthMs)}</Text>
				</Text>
				<Text>
					All time:{'   '}
					<Text color="cyan">{formatDuration(stats.totalFocusMs)}</Text>
				</Text>
			</Box>

			<Newline />

			<Box paddingLeft={2} flexDirection="column">
				<Text bold>Sessions</Text>
				<Text>
					Completed: <Text color="green">{stats.completed}</Text>
				</Text>
				<Text>
					Abandoned: <Text color="red">{stats.abandoned}</Text>
				</Text>
				<Text>
					Average:{'   '}
					<Text dimColor>{formatDuration(stats.avgMs)}</Text>
				</Text>
			</Box>

			<Newline />

			<Box paddingLeft={2} flexDirection="column">
				<Text bold>Streak</Text>
				<Text>
					Current: <Text color="yellow" bold>{stats.streak} days</Text>
				</Text>
			</Box>

			<Newline />

			<Box paddingLeft={2} flexDirection="column">
				<Text bold>This Week</Text>
				<WeekChart dailyMinutes={stats.dailyMinutes} />
			</Box>

			<Newline />
		</Box>
	);
}
