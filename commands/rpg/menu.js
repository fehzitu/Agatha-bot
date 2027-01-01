const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('menu').setDescription('『 🎮 』Mostra o menu do rpg'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed('default');

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });

	    await interaction.followUp('**Talvez me adicionando ao seu servidor eu possa crescer!**');
	    await interaction.followUp('**🎮 Rpg em desenvolvimento!**');
	}
};