# NodeMod Discord Relay

## Discord ↔ Server Chat Integration

This project allows bidirectional communication between a Discord channel and the game server chat using [NodeMod](https://nodemod.org/).

## **Features**

- Forward player chat messages to Discord.
- Notify Discord channels when players join or disconnect.
- Send messages from Discord to the server chat.
- Supports color-coded chat messages.

---

## **Dependencies**
[Nodemod Metamod](https://github.com/nodemod/nodemod-goldsrc)

[Nodemod Core](https://github.com/nodemod/core-goldsrc)

[Discord.js](https://discord.js.org/)

## **Setup**

### 1. Discord Bot & Webhooks

1. Create a Discord Bot via the [Discord Developer Portal](https://discord.com/developers/applications).
2. Copy the **BOT TOKEN** and paste it into `TOKEN` variable.
3. Create **2 webhooks** in your Discord server:
   - `WEBHOOK_URL_CHAT` => For player chat messages interactions.
   - `WEBHOOK_URL_JOINS` => For join/disconnect notifications.

---

### 2. Directory structure

Copy files into your `nodemod/plugins` folder.

Directory structure:
```bash
tree
├── plugins
│   ├── package.json
│   ├── src
│   │   └── index.ts
│   └── tsconfig.json
```

---

### 3. Installation

NOTE: Working directory must be `nodemod/plugins`

Install dependencies:

```bash
npm install
```

Build npm package:
```bash
npm run build
```
