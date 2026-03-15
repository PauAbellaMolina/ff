import React, {useState, useEffect} from 'react';
import {Text, Box, Newline, useInput, useApp} from 'ink';
import zod from 'zod';
import {audioManager} from '../audio/AudioManager.js';
import {SOUND_CHANNELS, findChannel} from '../audio/channels.js';
import {useAnimation} from '../hooks/useAnimation.js';
import {getEQBars} from '../canvas/animations.js';

export const args = zod.tuple([
	zod.string().optional().describe('Channel name or "off"'),
]);

type Props = {
	args: zod.infer<typeof args>;
};

function VolumeBar({volume, playing}: {volume: number; playing: boolean}) {
	const width = 15;
	const filled = Math.round(volume * width);
	const empty = width - filled;

	const filledStr = '\u2588'.repeat(filled);
	const emptyStr = '\u2591'.repeat(empty);

	return (
		<Text>
			{playing ? (
				<Text color="green">{filledStr}</Text>
			) : (
				<Text dimColor>{filledStr}</Text>
			)}
			<Text dimColor>{emptyStr}</Text>
			<Text dimColor> {Math.round(volume * 100)}%</Text>
		</Text>
	);
}

function EQVisualizer({frame}: {frame: number}) {
	const playingChannels = audioManager.getPlayingChannels();
	if (playingChannels.length === 0) return null;

	const bars = getEQBars(frame, 8, 6);
	const barChars = bars.map((h) => {
		const col: string[] = [];
		for (let i = 5; i >= 0; i--) {
			col.push(i < h ? '\u2588' : ' ');
		}

		return col;
	});

	const lines: string[] = [];
	for (let row = 0; row < 6; row++) {
		lines.push(barChars.map((col) => col[row]).join(' '));
	}

	return (
		<Box flexDirection="column" paddingLeft={2}>
			{lines.map((line, i) => (
				<Text key={i} color="green">
					{line}
				</Text>
			))}
		</Box>
	);
}

function SoundMixer() {
	const {exit} = useApp();
	const [selected, setSelected] = useState(0);
	const [channelStates, setChannelStates] = useState<
		Map<string, {playing: boolean; volume: number}>
	>(new Map());
	const frame = useAnimation(5);

	useEffect(() => {
		const states = new Map<string, {playing: boolean; volume: number}>();
		for (const ch of SOUND_CHANNELS) {
			states.set(ch.name, {
				playing: audioManager.isPlaying(ch.name),
				volume: audioManager.isPlaying(ch.name)
					? audioManager.getVolume(ch.name)
					: ch.defaultVolume,
			});
		}

		setChannelStates(states);
	}, []);

	useInput((input, key) => {
		if (input === 'q' || key.escape) {
			exit();
		}

		if (key.upArrow) {
			setSelected((s) => Math.max(0, s - 1));
		}

		if (key.downArrow) {
			setSelected((s) => Math.min(SOUND_CHANNELS.length - 1, s + 1));
		}

		const channel = SOUND_CHANNELS[selected];
		if (!channel) return;
		const state = channelStates.get(channel.name);
		if (!state) return;

		if (key.leftArrow) {
			const newVol = Math.max(0, state.volume - 0.1);
			setChannelStates((prev) => {
				const next = new Map(prev);
				next.set(channel.name, {...state, volume: newVol});
				return next;
			});
			if (state.playing) {
				audioManager.setVolume(channel.name, newVol);
			}
		}

		if (key.rightArrow) {
			const newVol = Math.min(1, state.volume + 0.1);
			setChannelStates((prev) => {
				const next = new Map(prev);
				next.set(channel.name, {...state, volume: newVol});
				return next;
			});
			if (state.playing) {
				audioManager.setVolume(channel.name, newVol);
			}
		}

		if (input === ' ' || key.return) {
			if (state.playing) {
				audioManager.stop(channel.name);
				setChannelStates((prev) => {
					const next = new Map(prev);
					next.set(channel.name, {...state, playing: false});
					return next;
				});
			} else {
				audioManager.play(channel.name, channel.file, state.volume);
				setChannelStates((prev) => {
					const next = new Map(prev);
					next.set(channel.name, {...state, playing: true});
					return next;
				});
			}
		}
	});

	return (
		<Box flexDirection="column" paddingX={1}>
			<Newline />
			<Text color="green" bold>
				  Sound Mixer
			</Text>
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Newline />
			<Box flexDirection="row">
				<Box flexDirection="column" paddingLeft={2}>
					{SOUND_CHANNELS.map((ch, i) => {
						const state = channelStates.get(ch.name) || {
							playing: false,
							volume: ch.defaultVolume,
						};
						const isSelected = i === selected;

						return (
							<Box key={ch.name}>
								<Text color={isSelected ? 'cyan' : undefined}>
									{isSelected ? '>' : ' '}{' '}
								</Text>
								<Text
									color={state.playing ? 'green' : undefined}
									bold={state.playing}
								>
									{state.playing ? '|>' : '||'}{' '}
								</Text>
								<Text
									color={isSelected ? 'white' : undefined}
									dimColor={!isSelected && !state.playing}
								>
									{ch.label.padEnd(14)}
								</Text>
								<VolumeBar volume={state.volume} playing={state.playing} />
							</Box>
						);
					})}
				</Box>

				<EQVisualizer frame={frame} />
			</Box>
			<Newline />
			<Text dimColor>  {'─'.repeat(50)}</Text>
			<Text dimColor>
				  [up/down] select  [left/right] volume  [space] toggle  [q]
				quit
			</Text>
			<Newline />
		</Box>
	);
}

function QuickSound({channel, action}: {channel: string; action: 'play' | 'stop' | 'error'}) {
	const {exit} = useApp();

	useEffect(() => {
		const timer = setTimeout(() => exit(), 100);
		return () => clearTimeout(timer);
	}, []);

	if (action === 'stop') {
		return (
			<Box paddingX={1}>
				<Newline />
				<Text dimColor>  All sounds stopped.</Text>
				<Newline />
			</Box>
		);
	}

	if (action === 'error') {
		return (
			<Box flexDirection="column" paddingX={1}>
				<Newline />
				<Text color="red">  Unknown sound: "{channel}"</Text>
				<Text dimColor>
					  Available: {SOUND_CHANNELS.map((c) => c.name).join(', ')}
				</Text>
				<Newline />
			</Box>
		);
	}

	const ch = findChannel(channel);
	return (
		<Box paddingX={1}>
			<Newline />
			<Text>
				  Playing: <Text color="green" bold>{ch?.label || channel}</Text>
			</Text>
			<Newline />
		</Box>
	);
}

export default function Sounds({args}: Props) {
	const [channelArg] = args;

	useEffect(() => {
		if (!channelArg) return;

		if (channelArg === 'off') {
			audioManager.stopAll();
			return;
		}

		const channel = findChannel(channelArg);
		if (channel) {
			audioManager.play(channel.name, channel.file, channel.defaultVolume);
		}
	}, []);

	if (channelArg === 'off') {
		return <QuickSound channel="" action="stop" />;
	}

	if (channelArg) {
		const channel = findChannel(channelArg);
		if (!channel) {
			return <QuickSound channel={channelArg} action="error" />;
		}

		return <QuickSound channel={channelArg} action="play" />;
	}

	return <SoundMixer />;
}
