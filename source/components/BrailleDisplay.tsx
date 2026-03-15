import React from 'react';
import {Text} from 'ink';

interface BrailleDisplayProps {
	content: string;
}

export default function BrailleDisplay({content}: BrailleDisplayProps) {
	return <Text>{content}</Text>;
}
