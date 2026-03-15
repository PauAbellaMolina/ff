import React, {useState, useEffect} from 'react';
import {Text, Box, Newline, useApp} from 'ink';
import {
	getActiveSession,
	saveActiveSession,
	updateSession,
	getForest,
	saveForest,
} from '../data/storage.js';
import {deactivateBlocking} from '../hosts/blocker.js';
import {formatTime} from '../utils/duration.js';
import FrictionPrompt from '../components/FrictionPrompt.js';
import TreeView from '../components/TreeView.js';
import type {ActiveSession} from '../data/types.js';

export default function Stop() {
	const {exit} = useApp();
	const [active, setActive] = useState<ActiveSession | null>(null);
	const [phase, setPhase] = useState<
		'loading' | 'no-session' | 'friction' | 'partial-credit' | 'done'
	>('loading');
	const [result, setResult] = useState<'completed' | 'burned' | null>(null);

	useEffect(() => {
		const session = getActiveSession();
		if (!session) {
			setPhase('no-session');
			return;
		}

		setActive(session);

		// Calculate completion
		const elapsed = Date.now() - new Date(session.session.startTime).getTime();
		const target = session.session.targetDuration;
		const percent = target ? elapsed / target : 0;

		if (target && percent >= 0.8) {
			// Partial credit — save the tree
			setPhase('partial-credit');
		} else {
			setPhase('friction');
		}
	}, []);

	const handleComplete = (burned: boolean) => {
		if (!active) return;

		const endTime = new Date().toISOString();

		// Update session
		updateSession(active.session.id, {
			endTime,
			completed: !burned,
		});

		// Update forest
		const forest = getForest();
		const tree = {
			...active.tree,
			state: burned ? ('burned' as const) : ('healthy' as const),
			position: {x: forest.nextPosition, y: 0},
		};
		forest.trees.push(tree);
		forest.nextPosition += 1;
		saveForest(forest);

		// Clear active session
		saveActiveSession(null);

		// Deactivate blocking
		try {
			deactivateBlocking();
		} catch {
			// May fail without sudo
		}

		setResult(burned ? 'burned' : 'completed');
		setPhase('done');
	};

	if (phase === 'loading') {
		return (
			<Box paddingX={1}>
				<Text dimColor>Loading...</Text>
			</Box>
		);
	}

	if (phase === 'no-session') {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text dimColor>  No active focus session.</Text>
				<Text dimColor>  Run </Text>
				<Text color="green">ff start</Text>
				<Text dimColor> to begin one.</Text>
				<Newline />
			</Box>
		);
	}

	if (phase === 'partial-credit' && active) {
		// Auto-complete with tree saved
		handleComplete(false);
		return null;
	}

	if (phase === 'friction' && active) {
		const elapsed = Math.floor(
			(Date.now() - new Date(active.session.startTime).getTime()) / 1000,
		);
		const target = active.session.targetDuration;
		const percent = target ? (elapsed * 1000) / target : 0;

		return (
			<FrictionPrompt
				elapsed={formatTime(elapsed)}
				treeType={active.session.treeType}
				percentComplete={percent}
				onConfirm={() => handleComplete(true)}
				onCancel={() => {
					setPhase('done');
					setResult(null);
					exit();
				}}
			/>
		);
	}

	if (phase === 'done') {
		if (result === null) {
			return (
				<Box flexDirection="column" paddingX={1}>
					<Newline />
					<Text color="green" bold>  Session continues. Keep focusing!</Text>
					<Newline />
				</Box>
			);
		}

		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				{result === 'completed' ? (
					<>
						<Text color="green" bold>
							  Session complete!
						</Text>
						<Text>
							  Your <Text color="green">{active?.session.treeType}</Text> tree
							has been planted in your forest.
						</Text>
					</>
				) : (
					<>
						<Text color="red" bold>
							  Session abandoned.
						</Text>
						<Text>
							  Your <Text color="red">{active?.session.treeType}</Text> tree
							has been burned.
						</Text>
					</>
				)}
				<Newline />
				<Box paddingLeft={2}>
					<TreeView
						treeType={active?.session.treeType || 'oak'}
						state={result === 'completed' ? 'healthy' : 'burned'}
						width={20}
						height={16}
					/>
				</Box>
				<Newline />
			</Box>
		);
	}

	return null;
}
