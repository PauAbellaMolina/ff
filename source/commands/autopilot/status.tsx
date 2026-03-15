import React, {useMemo} from 'react';
import {Text, Box, Newline} from 'ink';
import fs from 'node:fs';
import {readPid, isRunning} from '../../daemon/pid.js';
import {LOG_FILE} from '../../utils/paths.js';

function getRecentLogs(count = 10): string[] {
	try {
		const content = fs.readFileSync(LOG_FILE, 'utf-8');
		const lines = content.trim().split('\n');
		return lines.slice(-count);
	} catch {
		return [];
	}
}

export default function AutopilotStatus() {
	const pid = readPid();
	const running = pid !== null && isRunning(pid);
	const logs = useMemo(() => getRecentLogs(), []);

	return (
		<Box flexDirection="column" paddingX={1}>
			<Newline />
			<Text color="green" bold>  Autopilot Status</Text>
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Newline />
			<Box paddingLeft={2}>
				<Text>
					Status:{' '}
					{running ? (
						<Text color="green" bold>Running</Text>
					) : (
						<Text color="red">Stopped</Text>
					)}
				</Text>
			</Box>
			{pid && (
				<Box paddingLeft={2}>
					<Text dimColor>PID: {pid}</Text>
				</Box>
			)}
			<Newline />
			{logs.length > 0 && (
				<>
					<Text dimColor>  Recent activity:</Text>
					{logs.map((line, i) => (
						<Box key={i} paddingLeft={2}>
							<Text dimColor>{'  '}{line}</Text>
						</Box>
					))}
				</>
			)}
			<Newline />
		</Box>
	);
}
