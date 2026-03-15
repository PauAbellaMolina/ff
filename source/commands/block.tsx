import React from 'react';
import {Text, Box, Newline} from 'ink';
import zod from 'zod';
import {addToBlocklist, getEffectiveBlocklist, getActiveSession} from '../data/storage.js';
import {activateBlocking} from '../hosts/blocker.js';

export const args = zod.tuple([zod.string().describe('Domain to block')]);

type Props = {
	args: zod.infer<typeof args>;
};

export default function Block({args}: Props) {
	const [domain] = args;
	const cleanDomain = domain.replace(/^(https?:\/\/)?(www\.)?/, '').replace(/\/.*$/, '');

	addToBlocklist(cleanDomain);

	// If session active, update blocking
	const active = getActiveSession();
	if (active) {
		try {
			activateBlocking(getEffectiveBlocklist());
		} catch {
			// May need sudo
		}
	}

	return (
		<Box paddingX={1}>
			<Newline />
			<Text>
				  Added <Text color="red" bold>{cleanDomain}</Text> to blocklist
			</Text>
			<Newline />
		</Box>
	);
}
