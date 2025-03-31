const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const fs = require("fs");
const cNameFile = './newData.json';

module.exports = {
data: new SlashCommandBuilder()
    .setName("rename")
    .setDescription("Rename all channels"),
    async execute(interaction) {
        const data = JSON.parse(fs.readFileSync(cNameFile, 'utf8'));
        for (const [id, name] of Object.entries(data)) {
            console.log(`Renaming channel ${id} to ${name}`);
            const channel = interaction.guild.channels.cache.get(id);
            if (channel) {
                await channel.setName(name);
            } else {
                console.log(`Channel with ID ${id} not found.`);
            }
        }
        await interaction.editReply({ content: 'Renamed channels' });
        await interaction.deleteReply({ timeout: 1000 });   
    },
};