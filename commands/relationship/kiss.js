const { SlashCommandBuilder } = require('discord.js');

// Command name and emojis
const commandName = 'beijinho';
const emoji = {
	commandEmoji: '😘',
	commandEmoji2: '😚',
	agathaPhrase: `**🤢 eu não quero ${commandName} seu, obrigada!**`,
	agathaGif: 'https://cdn.discordapp.com/attachments/1586904604497674311/1588576260097970176/schoolgirl-anime.gif?ex=6b39146e&is=6b37c2ee&hm=00297720fdec4ad44c5482339bfc655ce56094440450130eadcd495bcdf12b03&',
	selfPhrase: '**🤨 A carencia ta num nível extremo em...**'
};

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

		// Confused gifs
		const confused = ['https://cdn.discordapp.com/attachments/1588560799561945239/1588568263305076857/confused-anime-konata-izumi-pc71hhzensx04rlm.gif?ex=6b390cfc&is=6b37bb7c&hm=5396e98860d6c444b6e67dfcd6f832b66add2daa80a8b12aec10efd0ed011127&', 'https://cdn.discordapp.com/attachments/1588560799561945239/1588568263863050260/confused-anime-sakura-loading-buff-tt8pr2zlspinjdlv.gif?ex=6b390cfc&is=6b37bb7c&hm=d2313888d163f61b43d9b604cc812bf99e38db8082f681494697e46eb74d8a89&', 'https://cdn.discordapp.com/attachments/1588560799561945239/1588568264324157542/anime-stationary-confused-question-mark-dchpmsjs7luypdv5.gif?ex=6b390cfc&is=6b37bb7c&hm=9437998eb0e219ca0010d538b6d41a9da1dcb824821c241b458989f883a4b293&', 'https://cdn.discordapp.com/attachments/1588560799561945239/1588568265398161459/giphy.gif?ex=6b390cfc&is=6b37bb7c&hm=78afc7477154dff0be8ab0706f7a03f5b2cea5c1a4681cdcf350df4059f677ab&', 'https://cdn.discordapp.com/attachments/1588560799561945239/1588568265909862502/confused-anime-ichigo-kirosaki-bleach-xpknfm4zj720fmwg.gif?ex=6b390cfc&is=6b37bb7c&hm=ea2339fd44bca79009499c51f2803c86625fb804838cabc2d9c56b3d91275872&', 'https://cdn.discordapp.com/attachments/1588560799561945239/1588568266345807953/ichigo-kurosaki-surprised-confused-bleach-anime-g7w82r30eez1wrjj.gif?ex=6b390cfc&is=6b37bb7c&hm=a6895338a63ac6a4cf7b0e001945f321a2b0599947db1f05885c412b57a6c737&'];

		// Phrases
		const phrases = ['que beijinho fofinho deles!', 'um beijinho cheio de carinho!', 'esse beijinho foi de aquecer o coração!', 'que beijinho mais delicado!', 'o amor está no ar...', 'um beijinho com gostinho de carinho!', 'dois fofinhos compartilhando amor!', 'que momento mais adorável!', 'um beijinho pra deixar o dia mais bonito!', 'até as estrelas ficaram com inveja desse beijinho!', 'um carinho em forma de beijo!', 'que fofura, gente!', 'um beijinho pequenininho, mas cheio de amor!', 'o mundo ficou um pouquinho mais fofo agora!', 'dois corações e um beijinho!', 'que beijinho cheio de ternura!', 'alguém aí está distribuindo fofura!', 'um beijinho tímido, mas muito especial!', 'parece até cena de romance!', 'o cupido deve estar orgulhoso!', 'um beijinho pra demonstrar todo esse carinho!', 'awn, até fiquei com vergonha de olhar!', 'isso sim é espalhar amor!', 'um beijinho que vale mais que mil palavras!', 'que gracinha esses dois!', 'o amor venceu mais uma vez!'];

		// Gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1588556431232204850/1588556492645339277/tumblr_a13ebd8960beb318ad06f09c72dc9bca_56537a00_500.gif?ex=6b390205&is=6b37b085&hm=d2acd577f2021f3d5becf09e5680de4d12bdfdeddf27c67554ff2c41a4444bb5&', 'https://cdn.discordapp.com/attachments/1588556431232204850/1588557573940838491/139dab5977df4f51acde60af9e5a1f69.gif?ex=6b390307&is=6b37b187&hm=42bb1e4d622abe03483f8faab689129945658636ede675d8b984497c17e4fd7b&', 'https://cdn.discordapp.com/attachments/1588556431232204850/1588556494910005391/love-cheek.gif?ex=6b390206&is=6b37b086&hm=cdefea1f1cc4ec40752bfe908e1705f133d7ae95a47f859332defdcda0eedb8c&', 'https://cdn.discordapp.com/attachments/1588556431232204850/1588556493429678212/surprising-anime-kiss-togashi-yuuta-q5960hphr79b0rwy.gif?ex=6b390205&is=6b37b085&hm=fbaaccbb2f3cd56d6d0de91930bb77f31a1dd826974ebb8e5fb53f98439d1d59&'];

        // Get a random array item
		function randomArrayItem(array) {
			return array[Math.floor(Math.random() * array.length)];
		};

		// Create our custom embed (later)
		const embed = interaction.client.components.createEmbed({
			title: `**${emoji.commandEmoji} inesperado!**`,
			desc: `**${interaction.user.globalName}\nTentou dar um ${commandName} em: ${member}**`
		})
		.setImage(randomArrayItem(gifs));

		if (interaction.user.id != member.user.id && member.user.id != interaction.client.user.id) {
			// Response
		    await interaction.reply({
		    	embeds: [embed]
		    });
	
		    await interaction.followUp(`**${emoji.commandEmoji2} ${randomArrayItem(phrases)}**`);
		} else if (member.user.id == interaction.client.user.id) {
			// Customize our embed
			embed
			.setTitle(`**😒 ${interaction.user.globalName}\nDeu um ${commandName} em mim?**`)
			.setDescription('**Credoooooooooooooooooo, não quero**')
			.setImage(emoji.agathaGif);

			// Response to use Agatha as a target
		    await interaction.reply({
		    	embeds: [embed]
		    });

		    await interaction.followUp(emoji.agathaPhrase);
		} else {
			// Customize our embed
			embed
			.setTitle('**🧐 como assim?**')
			.setDescription(`**${interaction.user.globalName}\nDeu um ${commandName} em si mesmo?**`)
			.setImage(randomArrayItem(confused));

			// Response to use yourself as a target
		    await interaction.reply({
		    	embeds: [embed]
		    });

		    await interaction.followUp(emoji.selfPhrase);
		};
	}
};