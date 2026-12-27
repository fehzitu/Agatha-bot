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

		// Transformations
		const transformations = ['Devorador de mundos', 'Arauto do apocalipse', 'Senhor do vazio', 'Anjo da destruição', 'Demônio ancestral', 'Entidade primordial', 'Deus esquecido', 'Colosso abissal', 'Titã celestial', 'Soberano das sombras', 'Herdeiro do caos', 'Fera transcendental', 'Pesadelo encarnado', 'Monarca do submundo', 'Arcanjo caído', 'Dragão do fim dos tempos', 'Espectro imortal', 'Devorador de almas', 'Guardião dimensional', 'Imperador das trevas', 'Praga universal', 'Anomalia viva', 'Deus da entropia', 'Coração do apocalipse', 'Leviatã primordial', 'O escolhido do abismo', 'Parasita cósmico', 'Serafim corrompido', 'Rei dos pesadelos', 'A própria extinção', 'Deus da calamidade', 'Horror indescritível', 'Fênix eterna', 'Avatar da destruição', 'Entidade interdimensional', 'Devorador de estrelas', 'O último dos antigos', 'Soberano do infinito', 'Manifestação do caos', 'Aquele que não deveria existir'];

		// Power
		const powers = ['Manipulação das sombras', 'Controle gravitacional', 'Chamas infernais', 'Regeneração absoluta', 'Manipulação temporal', 'Teletransporte', 'Absorção de energia', 'Explosão cósmica', 'Domínio da realidade', 'Controle da mente', 'Manipulação da matéria', 'Invisibilidade', 'Velocidade transcendental', 'Força colossal', 'Invocação de espectros', 'Controle de sangue', 'Manipulação da alma', 'Energia caótica', 'Congelamento absoluto', 'Eletricidade divina', 'Distorção dimensional', 'Criação de ilusões', 'Imortalidade', 'Manipulação da luz', 'Controle das trevas', 'Absorção de almas', 'Veneno sobrenatural', 'Manipulação de cristais', 'Raios de energia', 'Explosão de plasma', 'Controle de pesadelos', 'Manipulação do espaço', 'Desintegração molecular', 'Invulnerabilidade', 'Necromancia', 'Manipulação de# metais', 'Controle de tempestades', 'Drenagem vital', 'Duplicação corporal', 'Anulação de poderes', 'Manipulação de probabilidades', 'Conversão de energia', 'Projeção astral', 'Absorção de habilidades', 'Controle de gravidade', 'Manipulação de dimensões', 'Corrupção espiritual', 'Transmutação', 'Grito devastador', 'Evolução adaptativa'];

		// Characteristics
		const characteristics = ['Um monstro meio humano, meio sombra', 'Uma criatura coberta por escamas negras', 'Um ser com múltiplos olhos brilhantes', 'Um humanoide com asas de fogo', 'Uma entidade sem rosto', 'Uma criatura com chifres gigantescos', 'Um esqueleto envolto em energia roxa', 'Um humano com pele de cristal', 'Uma fera com três cabeças', 'Um ser envolto em correntes enferrujadas', 'Uma criatura com tentáculos nas costas', 'Um humanoide com braços desproporcionais', 'Uma besta coberta por espinhos', 'Um ser feito inteiramente de fumaça', 'Uma criatura com olhos completamente brancos', 'Um guerreiro com armadura orgânica', 'Um monstro com mandíbula deformada', 'Uma entidadeUm ser com dezenas de pequenos braços', 'Uma fera com presas gigantescas', 'Um humano coberto por runas brilhantes', 'Uma criatura com um único olho colossal', 'Um ser envolto em chamas negras', 'Um humanoide com aparência de cadáver', 'Uma criatura com membros alongados', 'Um monstro com pele rochosa', 'Uma entidade com uma aura constantemente pulsante', 'Um ser com cabeça de animal e corpo ?mmm???humanoide', 'Uma criatura formada por ossos e carne', 'Um humanoide com veias luminosas', 'Uma fera com uma cauda gigantesca', 'Um ser com rosto dividido em duas metades', 'Uma criatura com aparência angelical e deformada', 'Um monstro que parece estar constantemente derretendo', 'Um humanoide com pele metálica', 'Uma entidade cercada por fragmentos flutuantes', 'Uma criatura com dentes espalhados pelo corpo', 'Um ser cuja silhueta muda constantemente'];

		// Monster gifs
		const monster = [];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: `Cobaia:\n${interaction.user.globalName}`,
			desc: '**Experimento: Transformação/Mutação**'
		});

		// Aditional itens to embed
		embed
		.setThumbnail(`${interaction.user.displayAvatarURL({extension: 'png', size: 1024})}`)
		.addFields({
			name: '**📋 Dados da cobaia:**', value: `• Idade: **${randomNumber(1, 100)} anos**\n• Altura: **${randomNumber(100, 200)} cm**\n\n**👤 Mutação:**\n• ${randomArrayItem(transformations)}.\n\n**✨️ Poder:**\n• ${randomArrayItem(powers)}.\n\n**☠️ Características:**\n• ${randomArrayItem(characteristics)}.`
		})
		//.setImage()
		.setFooter({
			text: 'Agatha Fusion Center ©',
			iconURL: 'https://cdn.discordapp.com/attachments/1582574834481631362/1586588168537505882/dragon.gif?ex=6b31d8e0&is=6b308760&hm=042e68ba282a6d1b8bfd99125d61f6274e57ca93fd95e654ce7fdf0a8ddb128d&'
		});

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	}
};