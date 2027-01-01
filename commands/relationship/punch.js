const { SlashCommandBuilder } = require('discord.js');

// Command name and emojis
const commandName = 'soco';
const emoji = {
	commandEmoji: '👊',
	commandEmoji2: '😤',
	agathaPhrase: `**😡 eu não tomarei um ${commandName} seu!**`,
	agathaGif: 'https://cdn.discordapp.com/attachments/1586904604497674311/1588691359739674695/8c9314f279c0591f73aa4122f8c2ede9.gif?ex=6b397fa0&is=6b382e20&hm=5fe9c5b73eb28459f3afe2654e70bb0402758ade1813edf1d05e8de83e441b29&',
	selfPhrase: '**🥱 Tu curte bater em si mesmo?**'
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
		const phrases = ['um belo soco bem no meio da cara', 'que soco certeiro', 'acertou um socão daqueles', 'um soco que fez a cabeça virar', 'essa foi direto na fuça', 'um belo murro para deixar de graça', 'que pancada inesperada', 'o soco estalou bonito', 'acertou em cheio no rosto', 'um socão digno de filme de ação', 'essa mão veio com endereço certo', 'um murro daqueles de respeito', 'que porrada na cara', 'não deu nem tempo de reagir', 'um soco e a conversa acabou', 'essa foi de cair sentado', 'mandou um direto no queixo', 'um golpe certeiro no meio da face', 'que mão pesada', 'o impacto foi daqueles', 'um soco para entrar na história', 'essa pancada veio sem aviso', 'acertou uma bela de uma bofetada fechada', 'um murro que fez até o vento parar', 'foi buscar o soco e encontrou o rosto'];

		// Gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1588692183173570640/1588693484037083177/jWZPAU2.gif?ex=6b39819b&is=6b38301b&hm=5f49dcb8c2a2a06cafd4b4494708ee4051f3f48e239f131c88650fd6b81b9330&', 'https://cdn.discordapp.com/attachments/1588692183173570640/1588693484854976698/a52eba768035cb7ae66f15f3c66bb184.gif?ex=6b39819b&is=6b38301b&hm=1a6df854d6027d36911618ffc1c4de62784ef5883472c85b8690f79132038175&', 'https://cdn.discordapp.com/attachments/1588692183173570640/1588693485341384847/170164.gif?ex=6b39819b&is=6b38301b&hm=d35300cbc1edc4ceaf04ea95fa8217f55f5f7345ce7de22991de31fb910c4a53&', 'https://cdn.discordapp.com/attachments/1588692183173570640/1588693487027486894/8c9314f279c0591f73aa4122f8c2ede9.gif?ex=6b39819b&is=6b38301b&hm=26a285a93b0a2307d5d3e9d52092019ccd0e8707af86b98a2b11d0e666253a01&', 'https://cdn.discordapp.com/attachments/1588692183173570640/1588693486519980206/images.jpg?ex=6b39819b&is=6b38301b&hm=463f4f7841e36aab2c0cac43fb075fd33b4bbd4cbb16138e03a6ec825325ab89&', 'https://cdn.discordapp.com/attachments/1588692183173570640/1588693485933043902/13126.gif?ex=6b39819b&is=6b38301b&hm=de76b6efe34e63486ebfd69a94da18b8b6e02da52200b1d26e4836575567be3a&', 'https://cdn.discordapp.com/attachments/1588692183173570640/1588693483361935410/12881.gif?ex=6b39819a&is=6b38301a&hm=22bba4a9a3e3d6555b6b3fb37beddfae6ffac081e2dd17e7dfa29dc4fc6e7ca0&'];

        // Get a random array item
		function randomArrayItem(array) {
			return array[Math.floor(Math.random() * array.length)];
		};

		// Create our custom embed (later)
		const embed = interaction.client.components.createEmbed({
			title: `**${emoji.commandEmoji} inesperado!**`,
			desc: `**${interaction.user.globalName}\nDeu um ${commandName} em: ${member}**`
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
			.setTitle(`**😒 ${interaction.user.globalName}\nTentou dar um ${commandName} em mim?**`)
			.setDescription('**Se prepara que vou te bater!**')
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