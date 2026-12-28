const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('saque').setDescription('『 Troll 』Faça uma retirada em dinheiro via pix'),
	async execute(interaction) {
		// Create our embed
		const embed = interaction.client.components.createEmbed();

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	    await interaction.followUp('**Test**');
	}
};