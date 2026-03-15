import React from 'react';
import {Text, Box} from 'ink';

const FF_BANNER = `
  ████████ ████████
  ██       ██
  ██████   ██████
  ██       ██
  ██       ██
`;

export default function Header({subtitle}: {subtitle?: string}) {
	return (
		<Box flexDirection="column" alignItems="center">
			<Text color="green">{FF_BANNER.trimEnd()}</Text>
			{subtitle && (
				<Text dimColor>  {subtitle}</Text>
			)}
		</Box>
	);
}
