const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('transformacao').setDescription('Descubra como é sua transformação'),
	async execute(interaction) {
		// Random number between 2 values
		function randomNumber(min, max) {
			return Math.floor(Math.random() * (max - min + 1)) + min;
		};

		// Get a random array item
		function randomArrayItem(array) {
			return array[Math.floor(Math.random() * array.length)];
		};

		// Diagnoses
		const diagnoses = [];

		// Medical reports array
		const medicalReports = [];

		// Treatments
		const treatments = [];

		// Nurse gifs
		const nurses = [];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: `Cobaia:\n${interaction.user.globalName}`,
			desc: '**Experimento: Transformação/Mutação**'
		});

		// Aditional itens to embed
		embed
		.setThumbnail(`${interaction.user.displayAvatarURL({extension: 'png', size: 1024})}`)
		.addFields({
			name: '**📋 Dados da cobaia:**', value: `• Idade: **${randomNumber(1, 100)} anos**\n• Altura: **${randomNumber(100, 200)} cm**\n\n**@**\n• @\n\n**@**\n• @\n\n**@**\n• @`
		})
		//.setImage()
		.setFooter({
			text: '©',
			iconURL: 'https://cdn.discordapp.com/attachments/1582574834481631362/1586588168537505882/dragon.gif?ex=6b31d8e0&is=6b308760&hm=042e68ba282a6d1b8bfd99125d61f6274e57ca93fd95e654ce7fdf0a8ddb128d&'
		});

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	}
};