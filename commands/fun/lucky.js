const { SlashCommandBuilder } = require('discord.js');

// Command name and context
const commandName = 'sortudo';

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName(`${commandName}`).setDescription(`『 😃 』Veja o quão ${commandName} você é`),
	async execute(interaction) {
		// Anime gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1583917709689622608/1583917766321242222/13025.gif?ex=6b2821df&is=6b26d05f&hm=a93b58f89bda41fa1b8f1212a1d7068ac48c35142624bcc0109aac296eda5132&', 'https://cdn.discordapp.com/attachments/1583917709689622608/1583917766660984954/ea548b6de4a49f3875d7f733a5676a94.gif?ex=6b2821df&is=6b26d05f&hm=25785eb64b4dd9d8ec26c603d6ed4867e2f0f1533ee68cabc82b6058d3d61253&', 'https://cdn.discordapp.com/attachments/1583917709689622608/1583917767088808110/images.jpg?ex=6b2821df&is=6b26d05f&hm=0ac186db29208f8dd897e69cb30c8c907fe2ac8c6eb285501837b83a14a0a23c&', 'https://cdn.discordapp.com/attachments/1583917709689622608/1583917767751376956/96ec47dcb94abeb01fe46d61ff7a6cb6.gif?ex=6b2821df&is=6b26d05f&hm=12c7845339dd7fdd40e9d9e250d1a76e841a614a0d7dc96a0bc7d66c14535dbd&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		const bar = percentageBar[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Random phrases
		const phrases = ['É o escolhido do universo. Até o impossível acontece a seu favor.', 'Se jogar na loteria, provavelmente ganha sem nem conferir os números.', 'A sorte tem endereço fixo e é o dessa pessoa.', 'Até quando erra, acaba acertando por pura sorte.', 'O destino claramente tem seus favoritos.', 'Tem uma sorte considerável, mas ainda passa por alguns apertos.', 'Às vezes o universo resolve dar uma ajudinha.', 'Consegue escapar de algumas situações por pura coincidência.', 'A sorte aparece, mas nunca quando realmente precisa.', 'Se depender da sorte, é melhor começar a rezar.', 'A sorte já abandonou essa pessoa e levou as malas junto.'];

		// Structure the final result
		const phrase = phrases[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '**🔮𝗥𝗘𝗦𝗨𝗟𝗧𝗔𝗗𝗢**',
			desc: `**${interaction.user.globalName} é:\n${bar} ${percentage}% ${interaction.commandName}**`
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: 'Agatha.gg',
			iconURL: 'https://cdn.discordapp.com/attachments/1582574834481631362/1582576068462907493/game-controller.png?ex=6b234051&is=6b21eed1&hm=c689571d2ca788bb0255db08e12c7dfee912b27d67ab61d008e8827af1699629&',
			url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
		})
		.setImage(randomGif);

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });

	    await interaction.followUp(`**🍀 ${phrase}**`);
	}
};