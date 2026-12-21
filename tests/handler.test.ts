import { getReplyForText } from '../src/handler';

describe('getReplyForText', () => {
  test('pong', () => {
    expect(getReplyForText('!ping')?.text).toBe('pong! 🏓');
  });

  test('marco', () => {
    expect(getReplyForText('!marco')?.text).toContain('polo');
  });

  test('roll command returns roll text', () => {
    const reply = getReplyForText('!d6');
    expect(reply).not.toBeNull();
    expect(reply!.text).toMatch(/You rolled a \*/);
  });

  test('rejects zero rolls', () => {
    expect(getReplyForText('!roll 0d6')).toBeNull();
    expect(getReplyForText('0d6')).toBeNull();
  });

  test('respects disabled roll commands', () => {
    jest.isolateModules(() => {
      jest.doMock('fs', () => ({
        existsSync: () => true,
        readFileSync: () => JSON.stringify({ commands: { enabled: { roll: false, ping: true } } }),
      }));
      try {
        const { getReplyForText: configured } = require('../src/handler');
        expect(configured('!d6')).toBeNull();
        expect(configured('!ping')?.text).toBe('pong! 🏓');
      } finally {
        jest.dontMock('fs');
      }
    });
  });

  test('non command', () => {
    expect(getReplyForText('hello')).toBeNull();
  });
});
