import {useState, useEffect} from 'react';

export function useAnimation(fps = 5): number {
	const [frame, setFrame] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setFrame((f) => f + 1);
		}, 1000 / fps);
		return () => clearInterval(interval);
	}, [fps]);

	return frame;
}
