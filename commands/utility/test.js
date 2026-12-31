
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,

    data: new SlashCommandBuilder()
        .setName('beija')
        .setDescription('『 💋 』Beije alguém!')
        .addStringOption(option =>
            option
                .setName('usuario')
                .setDescription('Quem você deseja beijar?')
                .setRequired(true)
                .setAutocomplete(true)
        ),

    async autocomplete(interaction) {
        const focused = interaction.options
            .getFocused()
            .toLowerCase();

        const members = interaction.guild.members.cache;

        const suggestions = members
            .filter(member => {
                const username = member.user.username.toLowerCase();
                const displayName = member.displayName.toLowerCase();

                return username.includes(focused) ||
                       displayName.includes(focused);
            })
            .first(25);

        await interaction.respond(
            suggestions.map(member => ({
                name: member.displayName,
                value: member.id
            }))
        );
    },

    async execute(interaction) {
        const userId = interaction.options.getString('usuario');

        const member = await interaction.guild.members.fetch(userId);

        await interaction.reply({
            content: `💋 ${interaction.user} deu um beijinho em ${member}!`
        });
    }
};