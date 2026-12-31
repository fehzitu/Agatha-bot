const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder()
		.setName('beijo')
		.setDescription('『 😃 』Da um beijinho em alguém')
		.addStringOption(option => option
			.setName('user')
			.setDescription('Escolha alguém para beijar')
			.setRequired(true)
			.setAutocomplete(true)
		),
	// Autocomplete interaction option
	async autocomplete(interaction) {
		// Get focused target
		const focused = interaction.options
            .getFocused()
            .toLowerCase();

		// Get all guild members
        const members = interaction.guild.members.cache;

		// Suggest users based on name
        const suggestions = members
            .filter(member => {
                const username = member.user.username.toLowerCase();
                const displayName = member.displayName.toLowerCase();

				// Get the selected user
                return username.includes(focused) ||
                       displayName.includes(focused);
            })
            // Get only 25 (discord limit)
            .first(25);

		// Response with these members
        await interaction.respond(
            suggestions.map(member => ({
                name: member.displayName,
                value: member.id
            }))
        );
    },
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed('default');

		// Default row
		const row = interaction.client.components.createButtonRow('default');

		// Response
	    await interaction.reply({
	    	embeds: [embed],
	    	components: [row.components]
	    });
	}
};