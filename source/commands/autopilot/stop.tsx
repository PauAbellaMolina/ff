import React from 'react';
import {Text, Box, Newline} from 'ink';
import {readPid, isRunning, clearPid} from '../../daemon/pid.js';

export default function AutopilotStop() {
	const pid = readPid();

	if (!pid || !isRunning(pid)) {
		clearPid();
		return (
			<Box paddingX={1}>
				<Newline />
				<Text dimColor>  Autopilot is not running.</Text>
				<Newline />
			</Box>
		);
	}

	try {
		process.kill(pid, 'SIGTERM');
		clearPid();
	} catch {
		// Process already gone
		clearPid();
	}

	return (
		<Box paddingX={1}>
			<Newline />
			<Text color="green">  Autopilot stopped.</Text>
			<Newline />
		</Box>
	);
}
