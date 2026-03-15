import React from 'react';
import {Text} from 'ink';

interface ProgressBarProps {
	percent: number;
	width?: number;
	filledColor?: string;
	emptyColor?: string;
}

export default function ProgressBar({
	percent,
	width = 20,
	filledColor = 'green',
	emptyColor = 'gray',
}: ProgressBarProps) {
	const clamped = Math.max(0, Math.min(1, percent));
	const filled = Math.round(clamped * width);
	const empty = width - filled;

	// Use block characters for a solid look
	const filledStr = '\u2588'.repeat(filled);
	const emptyStr = '\u2591'.repeat(empty);
	const percentStr = `${Math.round(clamped * 100)}%`;

	return (
		<Text>
			<Text color={filledColor}>{filledStr}</Text>
			<Text color={emptyColor}>{emptyStr}</Text>
			<Text> {percentStr}</Text>
		</Text>
	);
}
