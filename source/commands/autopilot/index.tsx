import React, {useEffect, useState} from 'react';
import {Text, Box, Newline} from 'ink';
import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readPid, isRunning} from '../../daemon/pid.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default function Autopilot() {
	const [status, setStatus] = useState<'checking' | 'started' | 'already-running' | 'error'>('checking');
	const [message, setMessage] = useState('');

	useEffect(() => {
		// Check if already running
		const pid = readPid();
		if (pid && isRunning(pid)) {
			setStatus('already-running');
			return;
		}

		// Start daemon
		try {
			const daemonPath = path.resolve(__dirname, '..', 'daemon', 'daemon.js');
			const child = spawn(process.execPath, [daemonPath], {
				detached: true,
				stdio: 'ignore',
			});
			child.unref();
			setStatus('started');
		} catch (error: any) {
			setStatus('error');
			setMessage(error.message || 'Failed to start autopilot');
		}
	}, []);

	if (status === 'checking') {
		return (
			<Box paddingX={1}>
				<Text dimColor>Starting autopilot...</Text>
			</Box>
		);
	}

	if (status === 'already-running') {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text color="yellow">  Autopilot is already running.</Text>
				<Text dimColor>  Run "ff autopilot status" to check or "ff autopilot stop" to stop.</Text>
				<Newline />
			</Box>
		);
	}

	if (status === 'error') {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text color="red">  Failed to start autopilot: {message}</Text>
				<Newline />
			</Box>
		);
	}

	return (
		<Box flexDirection="column" paddingX={1}>
			<Newline />
			<Text color="green" bold>  Autopilot started</Text>
			<Text dimColor>  Watching for Claude Code sessions...</Text>
			<Text dimColor>  Focus sessions will start/stop automatically.</Text>
			<Newline />
		</Box>
	);
}
