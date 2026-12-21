# Roll Bot guide

> [!WARNING]
> This uses an unofficial WhatsApp interface. Linking may restrict or temporarily or permanently ban the phone number or account. There is no ban-proof setup. See [WhatsApp's linked-device guidance](https://faq.whatsapp.com/378279804439436/?locale=en_US).

## Local verification

Use Node.js 24 and `npm ci`. Start with `npm test`; the unit tests use in-process or mocked behavior. Run `npm run typecheck`, `npm run lint`, and `npm run build` for the whole source tree. These checks do not prove that a live account will work. Do not run `npm start` as a smoke test: it starts the connector.

## Dice commands

Use `!d20` or `!roll d20` for one die. `!roll 3d6` requires `dice.allowMultipleRolls` and must fit the configured maximum number of rolls and sides. `!ping` replies when enabled; `!help` lists configured commands. Dice are for play, not for gambling or security decisions.

## Configuration

See [config.example.json](../config.example.json) for the shapes of the command, dice, rate-limit, logging, and path settings. Keep any real `config.json`, authentication folders, log files and backups local and out of version control. Never include a phone number, session files, pairing codes, QR images or personal chat text in a report. A Docker volume or mounted file may persist credentials after deleting the container.

## Troubleshooting

If local tests fail, note the version of Node and npm, reinstall from the checked-in lockfile, and report a failing test or fictional command. If the account is restricted or unlinked, stop the bot and use the official WhatsApp app and help center. Do not try to evade platform restrictions.

## Development

The command parser and formatter live in `src/commands/roll.ts` and `src/handler.ts`. The client entry point is in `src/bot.ts`; do not launch it for unit tests. Put new functional tests under `tests/` and mock the transport. See [contributing.md](../contributing.md).
