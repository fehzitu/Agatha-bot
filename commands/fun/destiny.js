const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('destino').setDescription('『 😃 』Descubra seu destino'),
	async execute(interaction) {
		// Random number between 2 values
		function randomNumber(min, max) {
			return Math.floor(Math.random() * (max - min + 1)) + min;
		};

		// Get a random array item
		function randomArrayItem(array) {
			return array[Math.floor(Math.random() * array.length)];
		};

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '**Title field**',
			desc: '**Description field**'
		});

		// Random phrases
		const phrases = ['se tornou uma pessoa extremamente rica', 'viajou pelo mundo e conheceu novas culturas', 'abriu seu próprio negócio', 'se tornou uma grande celebridade', 'encontrou uma amizade para a vida toda', 'se mudou para uma cidade distante', 'casou-se com o amor da sua vida', 'teve uma família linda', 'conquistou todos os seus sonhos', 'se tornou uma pessoa de grande influência', 'descobriu um talento que nunca imaginou ter', 'viveu uma grande aventura inesperada', 'encontrou um tesouro perdido', 'se tornou uma lenda em sua cidade', 'ganhou na loteria e mudou completamente de vida', 'reencontrou alguém muito especial do passado', 'se tornou um grande artista', 'construiu uma mansão dos sonhos', 'adotou vários animais e viveu feliz com eles', 'partiu em uma jornada sem destino definido', 'descobriu um segredo de família', 'se tornou um grande aventureiro', 'viveu um romance digno de filme', 'alcançou a fama na internet', 'se tornou uma pessoa muito respeitada', 'encontrou sua verdadeira vocação', 'realizou uma viagem que mudou sua vida', 'passou a viver tranquilamente no campo', 'se tornou um grande herói', 'acabou se envolvendo em uma confusão histórica', 'foi morar em outro país', 'criou algo que mudou o mundo', 'encontrou sua alma gêmea', 'viveu uma vida cheia de aventuras', 'se tornou milionário da noite para o dia', 'descobriu que tinha um irmão desconhecido', 'abandonou tudo para recomeçar do zero', 'se tornou uma figura misteriosa e lendária', 'encontrou a felicidade nas pequenas coisas'];

		// Anime gifs
		//const gifs = [];

		// Aditional itens to embed
		embed
		.setThumbnail(`${interaction.user.displayAvatarURL({extension: 'png', size: 1024})}`)
		.addFields({
			name: '**🎯 Destino calculado!**',
			value: `**🌍 ${randomArrayItem(phrases)}**`
		})
		//.setImage(randomArrayItem(gifs))
		.setFooter({
			text: 'Agatha Destiny Info Center ©',
			//iconURL: ''
		});

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });

	    //await interaction.followUp(` ** ${randomArrayItem(phrases)}**`);
	}
};