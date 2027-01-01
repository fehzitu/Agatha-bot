const { SlashCommandBuilder } = require('discord.js');

// Command name and emojis
const commandName = 'beijão';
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
		const phrases = ['que beijo intenso entre eles', 'um beijo daqueles que faz o tempo parar', 'que beijo apaixonado', 'eles se entregaram completamente ao beijo', 'um beijo cheio de carinho e desejo', 'que beijo demorado e apaixonado', 'eles se beijaram com toda a intensidade', 'um beijo de tirar o fôlego', 'que clima gostoso entre esses dois', 'eles trocaram um beijo cheio de sentimentos', 'um beijo que parecia não ter fim', 'que beijo cheio de química', 'eles se aproximaram e se beijaram apaixonadamente', 'um beijo intenso e cheio de cumplicidade', 'que vontade de continuar beijando', 'eles esqueceram o mundo ao redor naquele beijo', 'um beijo cheio de saudade e paixão', 'que conexão linda entre os dois', 'eles compartilharam um beijo inesquecível', 'um beijo que falou mais que mil palavras', 'que beijo de cinema', 'eles se beijaram como se esperassem por aquele momento há muito tempo', 'um beijo delicado que foi ficando cada vez mais intenso', 'que paixão estampada nesse beijo', 'eles se perderam naquele beijo'];

		// Gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1588646266047307838/1588647907811401759/ac7b3342a72bb44cd751e800f594a487.gif?ex=6b395728&is=6b3805a8&hm=cea0e72f4b54f1b0d0a7dd1c568b4ed0e36fbfcc87f0b5c0261a4072b417b42d&', 'https://cdn.discordapp.com/attachments/1588646266047307838/1588647907404419103/389e1f56dca3857a322e18f6bfd4da97.gif?ex=6b395728&is=6b3805a8&hm=edd00d71caae2b5fd7bd8b4c76a9dd4dd49d67180399218b1a6c2c99e53aafec&', 'https://cdn.discordapp.com/attachments/1588646266047307838/1588647906964144159/aniyuki-anime-gif-kiss-8.gif?ex=6b395728&is=6b3805a8&hm=24ad482731c43760d3338beb424b9e2f0ccd914a55561a3418785f91b55de57f&', 'https://cdn.discordapp.com/attachments/1588646266047307838/1588647165432176812/78095c007974aceb72b91aeb7ee54a71.gif?ex=6b395677&is=6b3804f7&hm=34c02fd34d913061ffd3e8942fdbfef5241979acebc4acfe6b74bf2c9adb3f68&', 'https://cdn.discordapp.com/attachments/1588646266047307838/1588647165021126777/tumblr_fb89eb9c230087357a1d09438b0c464c_2797f47f_500.gif?ex=6b395677&is=6b3804f7&hm=0e8b38222f96a957fc17ffb3d90039ee7bccd840fd3a32e29c4c79fd0ba0a4ba&', 'https://cdn.discordapp.com/attachments/1588646266047307838/1588647164689653894/tumblr_mtigwpZmhh1si4l9vo1_500.gif?ex=6b395677&is=6b3804f7&hm=1a8ae7e37b89fc9130c34ac2723e10f4bc8bf62d9f340ce60ebea021f023c22a&'];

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