import React, {useState} from 'react';
import {Text, Box, Newline, useInput} from 'ink';

const PHRASES = [
	'i want to be distracted',
	'my focus can wait',
	'i choose to stop',
	'burn this tree',
];

interface FrictionPromptProps {
	elapsed: string;
	treeType: string;
	percentComplete: number;
	onConfirm: () => void;
	onCancel: () => void;
}

export default function FrictionPrompt({
	elapsed,
	treeType,
	percentComplete,
	onConfirm,
	onCancel,
}: FrictionPromptProps) {
	const [phrase] = useState(
		() => PHRASES[Math.floor(Math.random() * PHRASES.length)]!,
	);
	const [input, setInput] = useState('');
	const [error, setError] = useState('');
	const [attempts, setAttempts] = useState(0);

	useInput((ch, key) => {
		if (key.escape) {
			onCancel();
			return;
		}

		if (key.return) {
			if (input.toLowerCase() === phrase) {
				onConfirm();
			} else {
				const nextAttempts = attempts + 1;
				setAttempts(nextAttempts);
				if (nextAttempts >= 3) {
					// After 3 failed attempts, keep focusing
					onCancel();
				} else {
					setError(`Phrase doesn't match. Try again (${3 - nextAttempts} attempts left)`);
					setInput('');
				}
			}

			return;
		}

		if (key.backspace || key.delete) {
			setInput((prev) => prev.slice(0, -1));
			setError('');
			return;
		}

		if (ch && !key.ctrl && !key.meta) {
			setInput((prev) => prev + ch);
			setError('');
		}
	});

	return (
		<Box flexDirection="column" paddingX={2}>
			<Newline />
			<Text color="yellow" bold>
				Are you sure you want to stop?
			</Text>
			<Newline />
			<Text>
				Time focused: <Text color="cyan">{elapsed}</Text>
			</Text>
			<Text>
				Progress: <Text color="cyan">{Math.round(percentComplete * 100)}%</Text>
			</Text>
			<Text>
				Your <Text color="green">{treeType}</Text> tree will be{' '}
				<Text color="red">burned</Text>
			</Text>
			<Newline />
			<Text>
				Type <Text color="red" bold>"{phrase}"</Text> to confirm:
			</Text>
			<Text>
				{'> '}
				<Text color="white">{input}</Text>
				<Text dimColor>_</Text>
			</Text>
			{error && (
				<Text color="red">{error}</Text>
			)}
			<Newline />
			<Text dimColor>Press ESC to cancel and keep focusing</Text>
		</Box>
	);
}
