import {execSync} from 'node:child_process';
import fs from 'node:fs';

const MARKER_START = '# ff-block-start';
const MARKER_END = '# ff-block-end';
const HOSTS_PATH = '/etc/hosts';

function readHosts(): string {
	return fs.readFileSync(HOSTS_PATH, 'utf-8');
}

function writeHosts(content: string): void {
	try {
		execSync(`sudo tee ${HOSTS_PATH} > /dev/null`, {
			input: content,
			stdio: ['pipe', 'pipe', 'pipe'],
			timeout: 5000,
		});
	} catch {
		// Sudo failed (no password cached, non-interactive, etc.)
		// Silently skip — blocking is a nice-to-have, session still works
	}
}

function removeExistingBlock(content: string): string {
	const startIndex = content.indexOf(MARKER_START);
	const endIndex = content.indexOf(MARKER_END);

	if (startIndex === -1 || endIndex === -1) {
		return content;
	}

	const before = content.slice(0, startIndex);
	const after = content.slice(endIndex + MARKER_END.length + 1);
	return before + after;
}

function flushDns(): void {
	try {
		execSync(
			'sudo dscacheutil -flushcache 2>/dev/null; sudo killall -HUP mDNSResponder 2>/dev/null',
			{stdio: 'pipe', timeout: 5000},
		);
	} catch {
		// Non-critical
	}
}

export function activateBlocking(domains: string[]): void {
	let content = readHosts();
	content = removeExistingBlock(content);

	const entries = domains.flatMap((domain) => [
		`127.0.0.1 ${domain}`,
		`127.0.0.1 www.${domain}`,
	]);

	const block = [MARKER_START, ...entries, MARKER_END].join('\n');
	content = content.trimEnd() + '\n\n' + block + '\n';

	writeHosts(content);
	flushDns();
}

export function deactivateBlocking(): void {
	let content = readHosts();
	content = removeExistingBlock(content);
	writeHosts(content);
	flushDns();
}

export function isBlockingActive(): boolean {
	const content = readHosts();
	return content.includes(MARKER_START) && content.includes(MARKER_END);
}
