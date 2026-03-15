import React from 'react';
import {Text, Box, Newline} from 'ink';
import zod from 'zod';
import {removeFromBlocklist, getActiveSession} from '../data/storage.js';

export const args = zod.tuple([
	zod.string().describe('Domain to allow'),
]);

type Props = {
	args: zod.infer<typeof args>;
};

export default function Allow({args}: Props) {
	const [domain] = args;
	const cleanDomain = domain.replace(/^(https?:\/\/)?(www\.)?/, '').replace(/\/.*$/, '');

	const active = getActiveSession();
	if (active) {
		return (
			<Box paddingX={1}>
				<Newline />
				<Text color="red">
					  Cannot modify blocklist during an active session. Run "ff stop"
					first.
				</Text>
				<Newline />
			</Box>
		);
	}

	removeFromBlocklist(cleanDomain);

	return (
		<Box paddingX={1}>
			<Newline />
			<Text>
				  Removed <Text color="green" bold>{cleanDomain}</Text> from blocklist
			</Text>
			<Newline />
		</Box>
	);
}
