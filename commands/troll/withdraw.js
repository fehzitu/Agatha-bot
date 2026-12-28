const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('saque').setDescription('『 Troll 』Faça uma retirada em dinheiro via pix'),
	async execute(interaction) {
		// Bet gifs (meme)
		const gifs = ['https://cdn.discordapp.com/attachments/1586904604497674311/1586907349489156299/file_00000000b23c920e93e1101f09a1b235.gif?ex=6b330223&is=6b31b0a3&hm=bf82981afdab8351329b8a6760d00b18cde82974645ba95370928ba4d982a5a2&', 'https://cdn.discordapp.com/attachments/1586904604497674311/1586907349799669810/file_00000000b078920eaca079e8da502999.gif?ex=6b330223&is=6b31b0a3&hm=1b530366841d96ecc800916d8a43cd02f2de27915cdfb98dbea64aa71ba82dbd&', 'https://cdn.discordapp.com/attachments/1586904604497674311/1586907350160252970/file_0000000014f8920e9e51f55f4205e679.gif?ex=6b330223&is=6b31b0a3&hm=4cbede25668c8ee02a75ba36033f345c88aa64d1089a9d277c3c607aa4e7bbe6&', 'https://cdn.discordapp.com/attachments/1586904604497674311/1586907350487531541/file_00000000e358920e9affddeacd1c17ab.gif?ex=6b330223&is=6b31b0a3&hm=6a9ff6a3024876d2bda4fc5e8a5027dffc3d199ac2731236f03f4a3eecde070e&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Random number between 2 values
		function randomNumber(min, max) {
			return Math.floor(Math.random() * (max - min + 1)) + min;
		};

		// Create our embed
		const embed = interaction.client.components.createEmbed({
			title: `${interaction.user.globalName}`,
			desc: '**🤑 { https://agatha-site.onrender.com }**'
		})
		.setImage(randomGif);

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });

	    // Get an random value
	    const val = randomNumber(50, 15000);

	    // Extra phrase
	    await interaction.followUp(`**✅️ Status: Ativo\n💰 Seu saldo: R$${val}\n💸 Disponivel: R$${val - (val / 4)}\n💳 Método: Pix\n\n🔗 Link pro saque:\n『 ||https://agatha-site.onrender.com|| 』\n\n🔒 Chave do saque:\n『 ||${crypto.randomUUID()}|| 』**`);
	}
};