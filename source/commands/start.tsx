import React, {useEffect, useState} from 'react';
import {Text, Box, Newline, useApp} from 'ink';
import zod from 'zod';
import {parseDuration} from '../utils/duration.js';
import {generateId} from '../utils/ids.js';
import {
	getTreeTypeForDuration,
	type Session,
	type Tree,
	type ActiveSession,
} from '../data/types.js';
import {
	getActiveSession,
	saveActiveSession,
	addSession,
	getEffectiveBlocklist,
} from '../data/storage.js';
import {activateBlocking} from '../hosts/blocker.js';
import Dashboard from '../components/Dashboard.js';

export const args = zod.tuple([
	zod.string().optional().describe('Duration (e.g. 25m, 1h, 90m)'),
]);

type Props = {
	args: zod.infer<typeof args>;
};

export default function Start({args}: Props) {
	const {exit} = useApp();
	const [duration] = args;
	const [active, setActive] = useState<ActiveSession | null>(null);
	const [error, setError] = useState('');

	useEffect(() => {
		try {
			const existing = getActiveSession();
			if (existing) {
				// Session already active — just show the dashboard
				setActive(existing);
				return;
			}

			let targetDuration: number | undefined;
			if (duration) {
				const parsed = parseDuration(duration);
				if (parsed === null) {
					setError(
						`Invalid duration "${duration}". Use formats like: 25m, 1h, 90m`,
					);
					return;
				}

				targetDuration = parsed;
			}

			const treeType = getTreeTypeForDuration(targetDuration);
			const sessionId = generateId();
			const treeId = generateId();

			const session: Session = {
				id: sessionId,
				startTime: new Date().toISOString(),
				targetDuration,
				completed: false,
				treeType,
				treeId,
				blockedAttempts: 0,
			};

			const tree: Tree = {
				id: treeId,
				type: treeType,
				state: 'growing',
				sessionId,
				plantedAt: new Date().toISOString(),
				position: {x: 0, y: 0},
			};

			saveActiveSession({session, tree});
			addSession(session);

			try {
				const domains = getEffectiveBlocklist();
				activateBlocking(domains);
			} catch {
				// Blocking might fail without sudo
			}

			setActive({session, tree});
		} catch (err: any) {
			setError(err.message || 'Failed to start session');
		}
	}, []);

	// Exit on error
	useEffect(() => {
		if (error) {
			const timer = setTimeout(() => exit(), 100);
			return () => clearTimeout(timer);
		}

		return undefined;
	}, [error]);

	if (error) {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text color="red">  {error}</Text>
				<Newline />
			</Box>
		);
	}

	if (!active) {
		return (
			<Box paddingX={1}>
				<Text dimColor>Starting focus session...</Text>
			</Box>
		);
	}

	return <Dashboard active={active} />;
}
