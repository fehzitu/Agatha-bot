const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('diagnostico').setDescription('Passe por uma consulta com a Dr.Agatha'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '---',
			desc: '^-^'
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: `${interaction.user.globalName}`,
			iconURL: `${interaction.user.displayAvatarURL({extension: 'png', size: 1024})}`,
			url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
		})
		//.setImage()

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	}
};