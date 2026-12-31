const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder()
		.setName('beijo')
		.setDescription('『 😃 』Da um beijinho em alguém')
		.addStringOption(option => option
			.setName('usuário')
			.setDescription('Escolha alguém para beijar')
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
		const phrases = ['que beijinho fofinho deles! 💗', 'um beijinho cheio de carinho!', 'awn, que casalzinho mais fofo! 🥺', 'esse beijinho foi de aquecer o coração!', 'um selinho pra guardar no coração!', 'que beijinho mais delicado!', 'o amor está no ar... 💕', 'um beijinho com gostinho de carinho!', 'dois fofinhos compartilhando amor!', 'que momento mais adorável!', 'um beijinho pra deixar o dia mais bonito!', 'até as estrelas ficaram com inveja desse beijinho!', 'um carinho em forma de beijo!', 'que fofura, gente! 💗', 'um beijinho pequenininho, mas cheio de amor!', 'o mundo ficou um pouquinho mais fofo agora!', 'esse selinho merece um replay!', 'dois corações e um beijinho!', 'que beijinho cheio de ternura!', 'alguém aí está distribuindo fofura!', 'um beijinho tímido, mas muito especial!', 'parece até cena de romance!', 'o cupido deve estar orgulhoso!', 'um beijinho pra demonstrar todo esse carinho!', 'awn, até fiquei com vergonha de olhar! 🙈', 'isso sim é espalhar amor!', 'um beijinho que vale mais que mil palavras!', 'que gracinha esses dois!', 'o amor venceu mais uma vez!', 'um selinho e milhões de sentimentos!'];

        // Get a random array item
		function randomArrayItem(array) {
			return array[Math.floor(Math.random() * array.length)];
		};

		// Create our custom embed (later)
		const embed = interaction.client.components.createEmbed({
			title: '**Tivemos algo inesperado!**',
			desc: `**${interaction.user.globalName}\nDeu um beijinho em: ${member}\n😘**`
		})
		//.setImage(randomGif);

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });

	    await interaction.followUp(`**😘 ${randomArrayItem(phrases)}**`);
	}
};