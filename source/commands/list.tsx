import React from 'react';
import {Text, Box, Newline} from 'ink';
import {getEffectiveBlocklist, getDefaultBlocklist} from '../data/storage.js';

export default function List() {
	const defaults = new Set(getDefaultBlocklist());
	const effective = getEffectiveBlocklist();

	return (
		<Box flexDirection="column" paddingX={1}>
			<Newline />
			<Text color="green" bold>  Blocklist</Text>
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Newline />
			{effective.sort().map((domain) => (
				<Text key={domain}>
				{'  '}
					<Text color="red">{domain}</Text>
					{defaults.has(domain) ? (
						<Text dimColor> (default)</Text>
					) : (
						<Text color="cyan"> (custom)</Text>
					)}
				</Text>
			))}
			<Newline />
			<Text dimColor>
				  {effective.length} domains blocked. Use "ff block {'<domain>'}" to add
				more.
			</Text>
			<Newline />
		</Box>
	);
}
