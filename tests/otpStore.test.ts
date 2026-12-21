import EncryptedOtpStore from '../src/otpStore';
import fs from 'fs';
import crypto from 'crypto';
import { tmpdir } from 'os';
import path from 'path';

let fixtureDir: string;
const key = crypto.randomBytes(32).toString('hex');

describe('EncryptedOtpStore', () => {
  beforeEach(async () => {
    fixtureDir = await fs.promises.mkdtemp(path.join(tmpdir(), 'roll-bot-otp-'));
  });
  afterEach(async () => {
    await fs.promises.rm(fixtureDir, { recursive: true, force: true });
  });

  test('generate, save, load, verify lifecycle', async () => {
    const store = new EncryptedOtpStore({
      dataDir: fixtureDir,
      keyHex: key,
      otpTTL: 60,
      otpLength: 4,
    });
    await store.load();
    const { code } = await store.generate('alice@c.us');
    expect(code).toHaveLength(4);
    // new instance should load the same code
    const store2 = new EncryptedOtpStore({
      dataDir: fixtureDir,
      keyHex: key,
      otpTTL: 60,
      otpLength: 4,
    });
    const loaded = await store2.load();
    expect(loaded).toBe(true);
    // verify should succeed
    const ok = await store2.verify('alice@c.us', code);
    expect(ok).toBe(true);
  });

  test('cleanup removes expired entries', async () => {
    const shortStore = new EncryptedOtpStore({
      dataDir: fixtureDir,
      keyHex: key,
      otpTTL: 1,
      otpLength: 3,
    });
    await shortStore.load();
    const { code } = await shortStore.generate('bob@c.us');
    expect(code).toHaveLength(3);
    // wait >1s
    await new Promise(r => setTimeout(r, 1200));
    const cleaned = await shortStore.cleanup();
    expect(cleaned).toBe(true);
    const ok = await shortStore.verify('bob@c.us', code);
    expect(ok).toBe(false);
  });
});
