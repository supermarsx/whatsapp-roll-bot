import { runEntrypoint } from '../src/index';
import { start } from '../src/bot';
import { runCLI } from '../src/cli';

jest.mock('../src/polyfills', () => ({}));
jest.mock('../src/bot', () => ({ start: jest.fn().mockResolvedValue(undefined) }));
jest.mock('../src/cli', () => ({ runCLI: jest.fn().mockResolvedValue(0) }));

describe('application entrypoint dispatch', () => {
  beforeEach(() => jest.clearAllMocks());

  test.each(['--help', 'help', 'list-contacts', 'unknown-option'])(
    'dispatches %s through CLI only',
    async command => {
      await runEntrypoint([command]);
      expect(runCLI).toHaveBeenCalledWith([command]);
      expect(start).not.toHaveBeenCalled();
    },
  );

  test('propagates CLI failures', async () => {
    jest.mocked(runCLI).mockResolvedValueOnce(2);
    expect(await runEntrypoint(['unknown-option'])).toBe(2);
    expect(start).not.toHaveBeenCalled();
  });

  test('starts the bot only on its default path or an explicit connection flag', async () => {
    await runEntrypoint([]);
    await runEntrypoint(['--qr-only']);
    expect(start).toHaveBeenCalledTimes(2);
    expect(runCLI).not.toHaveBeenCalled();
  });
});
