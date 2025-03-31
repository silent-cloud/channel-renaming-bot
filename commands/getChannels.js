const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const fs = require("node:fs");
const cNameFile = './data.json';

module.exports = {
data: new SlashCommandBuilder()
    .setName('getchannels')
    .setDescription("Get all channels"),
    async execute(interaction) {
        let data = {};
        const channels = await interaction.guild.channels.cache
        channels.forEach(channel => {
            data[channel.id] = channel.name;
        });
        fs.writeFileSync(cNameFile, JSON.stringify(data,'', 4));
        await interaction.reply({ content: 'Copied channels', flags: MessageFlags.Ephemeral });
    },
};