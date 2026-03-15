import findProcess from 'find-process';

export async function detectClaude(): Promise<boolean> {
	try {
		const list = await findProcess('name', 'claude');
		return list.length > 0;
	} catch {
		return false;
	}
}
