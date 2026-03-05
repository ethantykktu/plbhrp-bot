const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);

  let i = 0;

  setInterval(() => {

    const members = client.guilds.cache.reduce((a,g)=>a+g.memberCount,0);

    const statuses = [
      { type: ActivityType.Playing, text: "discord.gg/PLBHRP" },
      { type: ActivityType.Watching, text: `${members} members` },
      { type: ActivityType.Playing, text: "Managing PLBHRP" }
    ];

    const status = statuses[i];

    client.user.setActivity(status.text, { type: status.type });

    i++;
    if(i >= statuses.length) i = 0;

  }, 5000);

});

client.login(process.env.TOKEN);