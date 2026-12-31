const { SlashCommandBuilder } = require('discord.js');

// Command name and context
const commandName = 'psicopata';

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName(`${commandName}`).setDescription(`『 😃 』Veja o quão ${commandName} você é`),
	async execute(interaction) {
		// Anime gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1584506845396074496/1584506941038923876/anime-my-hero-academia-character-izuku-smirking-2lr1fbjn10220jb6.gif?ex=6b2a4695&is=6b28f515&hm=6ccb03e941e07b7eca889cbf3614ccc6b35afb6b0266c93869359b59615a8797&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506941563076740/eef749c7d35c5b72203db15399241476.gif?ex=6b2a4695&is=6b28f515&hm=c6e298ae60ea9e9d60b57369930ffc663809ff9373b784e06a6351cd9d8cccde&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506942179516456/45f1f10050cfc11310ae8d07dfed42f6.gif?ex=6b2a4695&is=6b28f515&hm=0fd3e10b1b2dacf9230b20043a39f98f6e04f68ef8614f57b94526ebb129e532&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506942565650542/3942918a85a81bfaaae054077303ca2e.gif?ex=6b2a4695&is=6b28f515&hm=60106b01e3a92993900ec98feb45940fc9e0684ebb494988a7d868957f802dcd&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506943274352671/tumblr_o2vfurt3OE1u1uof4o1_500.gif?ex=6b2a4695&is=6b28f515&hm=fe8a5b0ec64775de04f87b19f9d805f7728b224c3668846ce576895bc6b26516&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506943878467604/kakegurui-midari-ikishima-walking-ieo0vtqx08fgp32v.gif?ex=6b2a4696&is=6b28f516&hm=acb0d064bdcdf8eefc23d9f2ce5241845d90628a439aa3414c172ae841320095&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506944356622427/kakegurui-midari-ikishima-crazy-laugh-so76h4myzr46zwg2.gif?ex=6b2a4696&is=6b28f516&hm=c07dba8fd9a9144282738c704aa4a925205ed23ece3365d48e2a85fa3bcf9e71&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506944771727371/1453817811-f4b0ded7abec76564febb81a0f7a0d2c.gif?ex=6b2a4696&is=6b28f516&hm=f1aa52ea06598201cb0b78331b30dd494cb2e43693c47c2aa754fdf1567d2449&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506950530633780/tumblr_inline_mt6fu9m0Fa1rzkvdl540.gif?ex=6b2a4697&is=6b28f517&hm=61a7d017b87ca2aead01c7823d1a352a8be3968fef6b6cc43c41c849e89e0db0&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506950916247662/fcf9576c1d731c4aa5bbea9bb7f3bbbf.gif?ex=6b2a4697&is=6b28f517&hm=db991893c9f76e8bba36c5766cafd70fedc975cc4a6433050015caa94fd1b2ab&', 'https://cdn.discordapp.com/attachments/1584506845396074496/1584506951293870162/tumblr_7460c5f96e967fc40ba7c8b750ed6995_adf6d69f_500.gif?ex=6b2a4697&is=6b28f517&hm=d466ba41ed808a37626eb783316286b82f0bc6becee6fba4fff59c76b77b9b5b&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		const bar = percentageBar[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Random phrases
		const phrases = ['Até os maiores vilões teriam medo de dividir uma sala com essa pessoa.', 'A sanidade pediu demissão e nunca mais voltou.', 'O manual de comportamento humano não se aplica aqui.', 'Tem pensamentos que nem deveriam ser compartilhados.', 'A linha entre genialidade e loucura é praticamente inexistente.', 'Um pouco suspeito, mas ainda dentro dos padrões da sociedade.', 'Às vezes apresenta umas ideias bastante questionáveis.', 'Tem seus momentos de loucura, mas nada preocupante.', 'Mais tranquilo que uma tarde de domingo.', 'A pessoa mais inofensiva que você poderia conhecer.', 'Não oferece perigo nem para uma mosca. É pura paz.'];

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

	    await interaction.followUp(`😈 ** ${phrase}**`);
	}
};