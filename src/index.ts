/**
 * Application entry point. Local CLI commands are dispatched before a
 * connection can open. Calling the default export still starts the bot.
 */
import './polyfills';
import { start } from './bot';

export default start;

const START_FLAGS = new Set(['--use-pairing-code', '--qr-only', '--session']);

export async function runEntrypoint(argv: string[]): Promise<number> {
  const first = argv[0];
  if (!first || START_FLAGS.has(first)) {
    await start();
    return 0;
  }
  const { runCLI } = await import('./cli');
  return runCLI(argv);
}

export async function main(argv: string[]) {
  try {
    process.exitCode = await runEntrypoint(argv);
  } catch (error) {
    console.error('Roll Bot could not start:', error);
    process.exitCode = 1;
  }
}

if (require.main === module) void main(process.argv.slice(2));
