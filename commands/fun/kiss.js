const { SlashCommandBuilder, MessageFlags } = require('discord.js');

// Command name and context
const commandName = 'beijinho';

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder()
		.setName(commandName)
		.setDescription(`『 😃 』Da um ${commandName} em alguém`)
		.addStringOption(option => option
			.setName('usuário')
			.setDescription(`Escolha alguém para dar um ${commandName}`)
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
		// Get the user from autocomplete
		const userId = interaction.options.getString('usuário');

		// Get user data from discord
        const member = await interaction.guild.members.fetch(userId);

		// Phrases
		const phrases = ['que beijinho fofinho deles!', 'um beijinho cheio de carinho!', 'esse beijinho foi de aquecer o coração!', 'que beijinho mais delicado!', 'o amor está no ar...', 'um beijinho com gostinho de carinho!', 'dois fofinhos compartilhando amor!', 'que momento mais adorável!', 'um beijinho pra deixar o dia mais bonito!', 'até as estrelas ficaram com inveja desse beijinho!', 'um carinho em forma de beijo!', 'que fofura, gente!', 'um beijinho pequenininho, mas cheio de amor!', 'o mundo ficou um pouquinho mais fofo agora!', 'dois corações e um beijinho!', 'que beijinho cheio de ternura!', 'alguém aí está distribuindo fofura!', 'um beijinho tímido, mas muito especial!', 'parece até cena de romance!', 'o cupido deve estar orgulhoso!', 'um beijinho pra demonstrar todo esse carinho!', 'awn, até fiquei com vergonha de olhar!', 'isso sim é espalhar amor!', 'um beijinho que vale mais que mil palavras!', 'que gracinha esses dois!', 'o amor venceu mais uma vez!'];

		// Gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1588556431232204850/1588556492645339277/tumblr_a13ebd8960beb318ad06f09c72dc9bca_56537a00_500.gif?ex=6b390205&is=6b37b085&hm=d2acd577f2021f3d5becf09e5680de4d12bdfdeddf27c67554ff2c41a4444bb5&', 'https://cdn.discordapp.com/attachments/1588556431232204850/1588557573940838491/139dab5977df4f51acde60af9e5a1f69.gif?ex=6b390307&is=6b37b187&hm=42bb1e4d622abe03483f8faab689129945658636ede675d8b984497c17e4fd7b&', 'https://cdn.discordapp.com/attachments/1588556431232204850/1588556494910005391/love-cheek.gif?ex=6b390206&is=6b37b086&hm=cdefea1f1cc4ec40752bfe908e1705f133d7ae95a47f859332defdcda0eedb8c&', 'https://cdn.discordapp.com/attachments/1588556431232204850/1588556493429678212/surprising-anime-kiss-togashi-yuuta-q5960hphr79b0rwy.gif?ex=6b390205&is=6b37b085&hm=fbaaccbb2f3cd56d6d0de91930bb77f31a1dd826974ebb8e5fb53f98439d1d59&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

        // Get a random array item
		function randomArrayItem(array) {
			return array[Math.floor(Math.random() * array.length)];
		};

		// Create our custom embed (later)
		const embed = interaction.client.components.createEmbed({
			title: '**😘 inesperado!**',
			desc: `**${interaction.user.globalName}\nDeu um ${commandName} em: ${member}**`
		})
		.setImage(randomGif);

		if (interaction.user.id != member.user.id) {
			// Response
		    await interaction.reply({
		    	embeds: [embed]
		    });
	
		    await interaction.followUp(`**😚 ${randomArrayItem(phrases)}**`);
		} else {
			// Response to use commando in yourself
			await interaction.reply({
				content: 'Beijo a si mesmo? :)',
				flags: MessageFlags.Ephemeral
			});
		};
	}
};