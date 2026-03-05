const { Client, GatewayIntentBits, ActivityType } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const GUILD_ID = "1478061316332851355";

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);

  let i = 0;

  setInterval(() => {

    const guild = client.guilds.cache.get(GUILD_ID);

    let memberCount = "0";

    if (guild) {
      memberCount = guild.memberCount;
    }

    const statuses = [
      { type: ActivityType.Playing, text: "discord.gg/PLBHRP" },
      { type: ActivityType.Watching, text: `${memberCount} members` },
      { type: ActivityType.Playing, text: "Managing PLBHRP" }
    ];

    const status = statuses[i];

    client.user.setActivity(status.text, { type: status.type });

    i++;
    if (i >= statuses.length) i = 0;

  }, 5000);

});

client.login(process.env.TOKEN);
