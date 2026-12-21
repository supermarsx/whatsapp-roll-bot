import fs from 'fs/promises';
import { tmpdir } from 'os';
import path from 'path';
import { startLogRotationMonitor } from '../src/logRotation';

jest.useRealTimers();

describe('logRotation monitor', () => {
  let fixtureDir: string;
  let monitor: any | null = null;

  beforeEach(async () => {
    fixtureDir = await fs.mkdtemp(path.join(tmpdir(), 'roll-bot-logs-'));
  });

  afterEach(async () => {
    if (monitor && typeof monitor.stop === 'function') {
      monitor.stop();
      monitor = null;
    }
    await fs.rm(fixtureDir, { recursive: true, force: true });
  });

  test('detects missing today file and purges old files', async () => {
    // create an old file to be purged
    const oldMs = Date.now() - 20 * 24 * 60 * 60 * 1000;
    const oldDate = new Date(oldMs).toISOString().slice(0, 10);
    const oldName = `application-${oldDate}.log`;
    const oldPath = path.join(fixtureDir, oldName);
    await fs.writeFile(oldPath, 'old');
    // set mtime to old timestamp so purge logic removes it
    await fs.utimes(oldPath, new Date(oldMs), new Date(oldMs));

    // create a recent file but not today's
    const recentMs = Date.now() - 2 * 24 * 60 * 60 * 1000;
    const recentDate = new Date(recentMs).toISOString().slice(0, 10);
    const recentName = `application-${recentDate}.log`;
    await fs.writeFile(path.join(fixtureDir, recentName), 'recent');

    monitor = startLogRotationMonitor(fixtureDir, { retainDays: 7 });

    // run a check once and ensure purge happened
    await monitor.checkOnce();

    const files = await fs.readdir(fixtureDir);
    expect(files).not.toContain(oldName);
  });
});
