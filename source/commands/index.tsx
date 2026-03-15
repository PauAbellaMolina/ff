import React from 'react';
import {Text, Box, Newline} from 'ink';
import Header from '../components/Header.js';

export default function Index() {
	return (
		<Box flexDirection="column" paddingX={1}>
			<Header subtitle="Focus Forest - A cozy terminal focus environment" />
			<Newline />
			<Text bold>Commands:</Text>
			<Newline />
			<Box flexDirection="column" paddingLeft={2}>
				<Text>
					<Text color="green" bold>ff start</Text>
					<Text color="green"> [duration]</Text>
					<Text dimColor>  Start a focus session (e.g. 25m, 1h)</Text>
				</Text>
				<Text>
					<Text color="green" bold>ff stop</Text>
					<Text dimColor>              Stop the current session</Text>
				</Text>
				<Text>
					<Text color="green" bold>ff status</Text>
					<Text dimColor>            Live focus dashboard</Text>
				</Text>
				<Text>
					<Text color="green" bold>ff forest</Text>
					<Text dimColor>            View your forest</Text>
				</Text>
				<Text>
					<Text color="green" bold>ff sounds</Text>
					<Text color="green"> [channel]</Text>
					<Text dimColor>  Ambient sound mixer</Text>
				</Text>
				<Text>
					<Text color="green" bold>ff stats</Text>
					<Text dimColor>             Your focus statistics</Text>
				</Text>
				<Newline />
				<Text>
					<Text color="cyan" bold>ff block</Text>
					<Text color="cyan"> {'<domain>'}</Text>
					<Text dimColor>    Add to blocklist</Text>
				</Text>
				<Text>
					<Text color="cyan" bold>ff allow</Text>
					<Text color="cyan"> {'<domain>'}</Text>
					<Text dimColor>    Remove from blocklist</Text>
				</Text>
				<Text>
					<Text color="cyan" bold>ff list</Text>
					<Text dimColor>              Show blocklist</Text>
				</Text>
				<Newline />
				<Text>
					<Text color="yellow" bold>ff autopilot</Text>
					<Text dimColor>          Auto-focus with Claude Code</Text>
				</Text>
			</Box>
			<Newline />
		</Box>
	);
}
