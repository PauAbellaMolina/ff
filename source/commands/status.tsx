import React, {useEffect, useState} from 'react';
import {Text, Box, Newline, useApp} from 'ink';
import {getActiveSession} from '../data/storage.js';
import Dashboard from '../components/Dashboard.js';
import type {ActiveSession} from '../data/types.js';

export default function Status() {
	const {exit} = useApp();
	const [active, setActive] = useState<ActiveSession | null | undefined>(
		undefined,
	);

	useEffect(() => {
		const session = getActiveSession();
		setActive(session);
		if (!session) {
			setTimeout(() => exit(), 100);
		}
	}, []);

	if (active === undefined) {
		return (
			<Box paddingX={1}>
				<Text dimColor>Loading...</Text>
			</Box>
		);
	}

	if (!active) {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text dimColor>  No active focus session.</Text>
				<Text>
					<Text dimColor>  Run </Text>
					<Text color="green">ff start</Text>
					<Text dimColor> to begin one.</Text>
				</Text>
				<Newline />
			</Box>
		);
	}

	return <Dashboard active={active} />;
}
