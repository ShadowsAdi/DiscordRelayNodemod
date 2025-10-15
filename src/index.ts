import nodemodCore from '@nodemod/core';
import Discord from 'discord.js'

const WEBHOOK_URL_CHAT = 'DISCORD_WEBHOOK_CHAT';
const WEBHOOK_URL_JOINS = 'DISCORD_WEBHOOK_JOINS_DISCONNECTS'
const TOKEN = "DISCORD_BOT_TOKEN";

const webhookClientChat = new Discord.WebhookClient({ url: WEBHOOK_URL_CHAT });
const webhookClientJoins = new Discord.WebhookClient({ url: WEBHOOK_URL_JOINS });

nodemodCore.events.on('postDllClientCommand', (client, commandText) => {
	if (!commandText)
		return;

	const normalized = commandText.trim().toLowerCase();
	const player = nodemodCore.player;

	if (normalized.startsWith('say ') || normalized.startsWith('say_team ')) {
		const message = commandText.replace(/^(say_team|say)\s*/i, '').replace(/^"|"$/g, '');
		const teamMode = normalized.startsWith('say_team') ? true : false;

		const team = player.getPlayerTeam(client);

		const teamName = (team === 1) ? "TERRORIST" : (team === 2 ? "CT" : "SPECTATOR");

	    webhookClientChat.send({
			content: `[Server] ${client.netname}: ${teamMode ? `[TEAM - ${teamName}]` : ''} ${message}`,
	    })
	    .then(() => console.log(`Webhook sent successfully!`))
	    .catch(err => console.log('Error sending webhook:', err));
    }
});

nodemodCore.events.on('dllClientPutInServer', (entity) => {
	if(!(entity.id >= 1 && entity.id <= 32))
		return;

  	webhookClientJoins.send({
		content: `[Joined] Player ${entity.netname} just connected!`,
  	})
  	.then(() => console.log(`Webhook sent successfully!`))
  	.catch(err => console.error('Error sending webhook:', err));
});

nodemodCore.events.on('dllClientDisconnect', (entity) => {
	if(!(entity.id >= 1 && entity.id <= 32))
		return;

  	webhookClientJoins.send({
		content: `[Disconnected] Player ${entity.netname} disconnected from server!`,
  	})
  	.then(() => console.log(`Webhook sent successfully!`))
  	.catch(err => console.error('Error sending webhook:', err));
});

const client = new Discord.Client({
  	intents: [
    	Discord.GatewayIntentBits.Guilds,
    	Discord.GatewayIntentBits.GuildMessages,
    	Discord.GatewayIntentBits.MessageContent
  	]
});

client.once("clientReady", () => {
  	console.log(`[DISCORD BOT] Logged in as ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
  	if (message.author.bot) return;

  	sendColorChat(`\x04[Discord] \x01${message.author.displayName}: \x04${message.content} \nTimestamp: ${message.createdAt}`, null, -1);
});

client.login(TOKEN);

function sendColorChat(message: string, target: nodemod.Entity | number | null, color: number): void {
  	message.split('\n').forEach(value => {
    	if (value.trim()) {
	      	nodemodCore.msg.send({
	        	entity: target,
	        	type: 'SayText',
	        	data: [
		          	{ type: 'byte', value: color },
		          	{ type: 'string', value: value + '\n' }
	        	]
	      	});
    	}
  });
}