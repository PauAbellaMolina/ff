import React, {useEffect, useState, useRef} from 'react';
import {Text, Box, Newline, useApp, useInput} from 'ink';
import {
	saveActiveSession,
	updateSession,
	getForest,
	saveForest,
} from '../data/storage.js';
import {deactivateBlocking} from '../hosts/blocker.js';
import {formatTime} from '../utils/duration.js';
import {useTimer} from '../hooks/useTimer.js';
import TreeView from './TreeView.js';
import ProgressBar from './ProgressBar.js';
import type {ActiveSession} from '../data/types.js';

export default function Dashboard({active}: {active: ActiveSession}) {
	const {exit} = useApp();
	const completedRef = useRef(false);
	const [completed, setCompleted] = useState(false);
	const timer = useTimer(
		active.session.startTime,
		active.session.targetDuration,
	);

	useInput((_input, key) => {
		if (_input === 'q' || key.escape) {
			exit();
		}
	});

	// Auto-complete when timer finishes
	useEffect(() => {
		if (timer.isComplete && !completedRef.current) {
			completedRef.current = true;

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
			} catch {
				// May need sudo
			}

			setCompleted(true);
			setTimeout(() => exit(), 3000);
		}
	}, [timer.isComplete]);

	const elapsedStr = formatTime(timer.elapsed);
	const remainingStr =
		timer.remaining !== null ? formatTime(timer.remaining) : null;

	if (completed) {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text color="greenBright" bold>
					  Session complete!
				</Text>
				<Text>
					  Your <Text color="green">{active.session.treeType}</Text>{' '}
					tree has been planted in your forest.
				</Text>
				<Newline />
				<Box paddingLeft={2}>
					<TreeView
						treeType={active.session.treeType}
						state="healthy"
						width={40}
						height={44}
					/>
				</Box>
				<Newline />
				<Text dimColor>  Run "ff forest" to see your forest</Text>
				<Newline />
			</Box>
		);
	}

	return (
		<Box flexDirection="column" paddingX={1}>
			<Newline />
			<Box>
				<Text color="green" bold>
					  ff
				</Text>
				<Text dimColor> - Focus Forest</Text>
				<Text dimColor>{'                              '}</Text>
				<Text dimColor>[q] quit</Text>
			</Box>
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Newline />
			<Box>
				<Box flexDirection="column" marginRight={3} paddingLeft={2}>
					<TreeView
						treeType={active.session.treeType}
						state="growing"
						percent={timer.percentComplete}
						width={40}
						height={44}
					/>
				</Box>

				<Box flexDirection="column" paddingLeft={2}>
					<Text bold>Session</Text>
					<Newline />
					<Text>
						Elapsed:{'   '}
						<Text color="cyan" bold>
							{elapsedStr}
						</Text>
					</Text>
					{remainingStr !== null && (
						<Text>
							Remaining: <Text color="yellow">{remainingStr}</Text>
						</Text>
					)}
					{active.session.targetDuration && (
						<Text>
							Target:{'    '}
							<Text dimColor>
								{formatTime(
									Math.floor(active.session.targetDuration / 1000),
								)}
							</Text>
						</Text>
					)}
					<Newline />
					<Text>Progress:</Text>
					<ProgressBar
						percent={timer.percentComplete}
						width={20}
						filledColor={timer.isComplete ? 'greenBright' : 'green'}
					/>
					<Newline />
					<Text>
						Tree: <Text color="green">{active.session.treeType}</Text>
					</Text>
					<Text>
						Status:{' '}
						{timer.isComplete ? (
							<Text color="greenBright" bold>
								Complete!
							</Text>
						) : (
							<Text color="yellow">Growing...</Text>
						)}
					</Text>
				</Box>
			</Box>
			<Newline />
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Newline />
		</Box>
	);
}
