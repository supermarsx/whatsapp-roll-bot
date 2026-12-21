# WhatsApp Roll Bot

[![CI](https://img.shields.io/github/actions/workflow/status/supermarsx/whatsapp-roll-bot/ci.yml?branch=main&style=flat-square)](https://github.com/supermarsx/whatsapp-roll-bot/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/badge/docs-field%20guide-147D5B?style=flat-square)](https://supermarsx.github.io/whatsapp-roll-bot/)
[![License](https://img.shields.io/badge/license-MIT-374151?style=flat-square)](license.md)

A small TypeScript dice bot for tabletop groups. The parser and dice logic can be tested locally without connecting to WhatsApp.

> [!WARNING]
> **Unofficial WhatsApp interface.** This project uses Baileys, not an official or supported WhatsApp API. Linking it may restrict or temporarily or permanently ban the associated phone number or account. It can stop working without notice. There is no ban-proof setup. [WhatsApp's linked-device guidance](https://faq.whatsapp.com/378279804439436/?locale=en_US).

## Try the dice logic locally

Use Node.js 24 and npm:

```sh
npm ci
npm test -- --runTestsByPath tests/roll.test.ts tests/handler.test.ts
npm run build
```

These commands do not connect to WhatsApp. Do not start the bot just to check the parser.

| In-chat command | What it does                                         |
| --------------- | ---------------------------------------------------- |
| `!d20`          | Roll one twenty-sided die                            |
| `!roll 3d6`     | Roll three six-sided dice when multi-roll is enabled |
| `!help`         | Show available commands                              |

## More

[User guide](https://supermarsx.github.io/whatsapp-roll-bot/) · [Configuration and development](docs/guide.md) · [Contributing](contributing.md) · [Security](security.md)
