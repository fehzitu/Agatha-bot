const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('transformação').setDescription('『 😃 』Descubra como é sua transformação'),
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
		const powers = ['Manipulação das sombras', 'Controle gravitacional', 'Chamas infernais', 'Regeneração absoluta', 'Manipulação temporal', 'Teletransporte', 'Absorção de energia', 'Explosão cósmica', 'Domínio da realidade', 'Controle da mente', 'Manipulação da matéria', 'Invisibilidade', 'Velocidade transcendental', 'Força colossal', 'Invocação de espectros', 'Controle de sangue', 'Manipulação da alma', 'Energia caótica', 'Congelamento absoluto', 'Eletricidade divina', 'Distorção dimensional', 'Criação de ilusões', 'Imortalidade', 'Manipulação da luz', 'Controle das trevas', 'Absorção de almas', 'Veneno sobrenatural', 'Manipulação de cristais', 'Raios de energia', 'Explosão de plasma', 'Controle de pesadelos', 'Manipulação do espaço', 'Desintegração molecular', 'Invulnerabilidade', 'Necromancia', 'Manipulação de metais', 'Controle de tempestades', 'Drenagem vital', 'Duplicação corporal', 'Anulação de poderes', 'Manipulação de probabilidades', 'Conversão de energia', 'Projeção astral', 'Absorção de habilidades', 'Controle de gravidade', 'Manipulação de dimensões', 'Corrupção espiritual', 'Transmutação', 'Grito devastador', 'Evolução adaptativa'];

		// Characteristics
		const characteristics = ['Um monstro meio humano, meio sombra', 'Uma criatura coberta por escamas negras', 'Um ser com múltiplos olhos brilhantes', 'Um humanoide com asas de fogo', 'Uma entidade sem rosto', 'Uma criatura com chifres gigantescos', 'Um esqueleto envolto em energia roxa', 'Um humano com pele de cristal', 'Uma fera com três cabeças', 'Um ser envolto em correntes enferrujadas', 'Uma criatura com tentáculos nas costas', 'Um humanoide com braços desproporcionais', 'Uma besta coberta por espinhos', 'Um ser feito inteiramente de fumaça', 'Uma criatura com olhos completamente brancos', 'Um guerreiro com armadura orgânica', 'Um monstro com mandíbula deformada', 'Uma entidadeUm ser com dezenas de pequenos braços', 'Uma fera com presas gigantescas', 'Um humano coberto por runas brilhantes', 'Uma criatura com um único olho colossal', 'Um ser envolto em chamas negras', 'Um humanoide com aparência de cadáver', 'Uma criatura com membros alongados', 'Um monstro com pele rochosa', 'Uma entidade com uma aura constantemente pulsante', 'Um ser com cabeça de animal e corpo ?mmm???humanoide', 'Uma criatura formada por ossos e carne', 'Um humanoide com veias luminosas', 'Uma fera com uma cauda gigantesca', 'Um ser com rosto dividido em duas metades', 'Uma criatura com aparência angelical e deformada', 'Um monstro que parece estar constantemente derretendo', 'Um humanoide com pele metálica', 'Uma entidade cercada por fragmentos flutuantes', 'Uma criatura com dentes espalhados pelo corpo', 'Um ser cuja silhueta muda constantemente'];

		// Monster gifs
		const monsters = ['https://cdn.discordapp.com/attachments/1586834496051744991/1586834689598038128/tumblr_mne4ssf0YT1s5dvodo1_400.gif?ex=6b32be77&is=6b316cf7&hm=7285eee82beae6677b72f83564c297d82b1473092c194b969add8e60444201df&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834688599920813/13262.gif?ex=6b32be77&is=6b316cf7&hm=1b632ffa8a400e44052ce093aada36fa2355ad62127af9cb969ab0e0d1349bfa&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834687958188033/hollow-ichigo-monster-anime-i6wip7f1pkt91b4i.gif?ex=6b32be77&is=6b316cf7&hm=2903be130edaeeb506e17559c7d4f945e16fb53ffbdc247ecd1345f0b717748e&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834687366795384/dc37dff9-2cea-48cd-b98f-5aa7d4aaca75_498x281.gif?ex=6b32be77&is=6b316cf7&hm=0f16c1851ed8da10ac6b7d8cdae3f4091d533bfa48de39aead97de5f0a014a41&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834686611693658/db987ebc77dc9947fc3b801efa1bc90d.gif?ex=6b32be77&is=6b316cf7&hm=0b8f11f76f892bc9fe28cbf36886930baa6761831823f790bd1fcb871bd1cee2&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834685948862525/b2a0d4756a8fb95726abd0118068357c.gif?ex=6b32be77&is=6b316cf7&hm=32dada990bb115ff44dd054e66b3314594253811beda5d60347caeb19756495d&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834685126910164/86e59551cb7641809387065d573395ea.gif?ex=6b32be76&is=6b316cf6&hm=09441d5b7a1f2ec66e67a33285d13a017db52c23d71dc0f3e1646e30254d9c8f&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834684506284032/shinra-kurusabe-scary-dark-image-17yq3lcuxsgzlm8o.gif?ex=6b32be76&is=6b316cf6&hm=6925c23d70c696d26d36a3727f083bddecdadf0e461b4ab53b8e25ece73aa1e9&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834637685260300/6d450c1497b2cda38f30a427848f11a3.gif?ex=6b32be6b&is=6b316ceb&hm=f9ad8f5c309589eb1a42345b816ee0262a530c7efcfc37d898d70a94ae0ef185&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834636837752945/tumblr_otqcnxBFQ71se015qo1_540_1.gif?ex=6b32be6b&is=6b316ceb&hm=a795f5b7865102f318bb08bf90758b88f70275ce6ec21b1f5c13c26a6caee249&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834635898495188/91820.gif?ex=6b32be6b&is=6b316ceb&hm=9b29f88a0e50298233e1cfc41a0870342aae46217e7ed8cb84940dc4198ec4b3&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834635428728893/13012.gif?ex=6b32be6b&is=6b316ceb&hm=897d7eaeac0d1db51b2d17253fbf0fc7acd6ab5eeaad0c24f8c891306744ab44&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834634900119704/d7911a521dbc75fa78aa386abd9648a6.gif?ex=6b32be6a&is=6b316cea&hm=2dfc622a5042078db39692161c6195356af577ef9da7c4bf6318f11a4bcecc0d&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834634354983044/tT3t1Gj.gif?ex=6b32be6a&is=6b316cea&hm=94cd46ca779f95b10d02d510c43d5e4b653a70730a863a33d2b8ab4b094b8954&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834633973170327/862b802b8ee7e6dc9653bf840379277b.gif?ex=6b32be6a&is=6b316cea&hm=adab0c4e3be7222ae444b4a2c9aa0c4128819b35da055e4e918a72eaf3971a4d&', 'https://cdn.discordapp.com/attachments/1586834496051744991/1586834632999964903/bf2f752fd5f48e84ffedd7d0daa44ac2.gif?ex=6b32be6a&is=6b316cea&hm=64d74230473dabfbcf5a5e25c28a717ff9eef8b13f48d8be996a5539d98367e5&'];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: `Cobaia:\n${interaction.user.globalName}`,
			desc: '**Experimento: Transformação/Mutação**'
		});

		// Aditional itens to embed
		embed
		.setThumbnail(`${interaction.user.displayAvatarURL({extension: 'png', size: 1024})}`)
		.addFields({
			name: '**📋 Dados da cobaia:**',
			value: `• Idade: **${randomNumber(1, 100)} anos**\n• Altura: **${randomNumber(100, 200)} cm**\n\n**👤 Mutação:**\n• ${randomArrayItem(transformations)}.\n\n**✨️ Poder:**\n• ${randomArrayItem(powers)}.\n\n**☠️ Características:**\n• ${randomArrayItem(characteristics)}.`
		})
		.setImage(randomArrayItem(monsters))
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