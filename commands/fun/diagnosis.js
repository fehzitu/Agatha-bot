const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('diagnóstico').setDescription('『 😃 』Passe por uma consulta com a Dr.Agatha'),
	async execute(interaction) {
		// Random number between 2 values
		function randomNumber(min, max) {
			return Math.floor(Math.random() * (max - min + 1)) + min;
		};

		// Get a random array item
		function randomArrayItem(array) {
			return array[Math.floor(Math.random() * array.length)];
		};

		// Diagnoses
		const diagnoses = ['Síndrome de protagonista', 'Carência crônica', 'Delírio de grandeza', 'Síndrome do NPC', 'Dependência de atenção', 'Inteligência reversa', 'Insanidade digital', 'Ego inflamatório', 'Amnésia seletiva', 'Caso perdido', 'Complexo de superioridade', 'Deficiência de bom senso', 'Síndrome de Peter Pan', 'Paranoia social', 'Obsessão por validação', 'Personalidade questionável', 'Excesso de confiança', 'Instabilidade comportamental', 'Síndrome de vilão', 'Distúrbio de protagonismo', 'Ausência de neurônios ativos', 'Crise existencial permanente', 'Dependência de dopamina', 'Síndrome do personagem secundário', 'Falência de personalidade'];

		// Severities
		const severities = ['Leve', 'Moderada', 'Preocupante', 'Grave', 'Muito grave', 'Crítica', 'Extremamente crítica', 'Terminal', 'Irreversível', 'Além da compreensão médica'];

		// Medical reports array
		const medicalReports = ['Paciente apresenta sinais claros de que precisa urgentemente rever suas escolhas de vida.', 'Os exames foram inconclusivos. Até os equipamentos desistiram de entender o paciente.', 'Foi identificado um comportamento extremamente questionável em ambiente social.', 'O paciente demonstra uma resistência preocupante à utilização do bom senso.', 'Após uma análise detalhada, recomendamos que o paciente evite tomar decisões sozinho.', 'A situação é tão delicada que nossa equipe médica solicitou férias.', 'Foram encontrados indícios de atividade cerebral, mas nada que pudesse ser confirmado.', 'O paciente apresenta sintomas de quem acredita ser o personagem principal da realidade.', 'Recomendamos acompanhamento profissional e, principalmente, supervisão de um adulto.', 'O quadro apresenta características raras, geralmente encontradas em indivíduos sem salvação.', 'A equipe médica chegou a um consenso: não sabemos o que está acontecendo.', 'O paciente foi orientado a permanecer longe de computadores e de suas próprias ideias.', 'Os resultados indicam uma concentração alarmante de decisões questionáveis.', 'Não existe tratamento conhecido. A ciência ainda está tentando compreender o fenômeno.', 'O paciente apresenta uma capacidade extraordinária de decepcionar expectativas.', 'A situação exige atenção imediata, embora nossa equipe prefira não se envolver.', 'Foi detectado um nível de autoestima incompatível com a realidade observada.', 'O paciente demonstra sinais de que sua última atualização de personalidade falhou.', 'Recomendamos repouso, hidratação e uma completa revisão de suas amizades.', 'O diagnóstico foi confirmado após o paciente abrir a boca.', 'Os exames apontam uma grave incompatibilidade com o funcionamento da sociedade.', 'O paciente encontra-se em estado avançado de falta de noção.', 'A medicina não possui respostas para esse caso. Boa sorte aos familiares.', 'Após diversas tentativas, conseguimos identificar o problema: o próprio paciente.', 'Recomendamos isolamento temporário para preservação da saúde mental dos demais.'];

		// Treatments
		const treatments = ['3 doses de realidade por dia.', 'Evitar espelhos por tempo prolongado.', 'Permanecer longe de discussões na internet.', 'Tomar vergonha na cara após cada refeição.', 'Suspender imediatamente o uso de redes sociais.', 'Consumir bom senso a cada 8 horas.', 'Ficar 24 horas sem falar besteira.', 'Receber uma dose diária de humildade.', 'Evitar contato com pessoas que reforcem suas ilusões.', 'Praticar exercícios de raciocínio por pelo menos 15 minutos.', 'Realizar uma autocrítica completa e sem interrupções.', 'Tomar dois litros de água e três litros de juízo.', 'Abandonar temporariamente a internet por recomendação médica.', 'Fazer terapia com um espelho e aceitar a realidade.', 'Permanecer sob supervisão de alguém com bom senso.', 'Evitar tomar decisões sem consultar um adulto responsável.', 'Dormir por 8 horas e parar de inventar problemas.', 'Receber uma injeção de humildade imediatamente.', 'Reiniciar o cérebro e tentar novamente.', 'Fazer uma pausa de 30 dias da própria personalidade.', 'Proibido pensar sem acompanhamento profissional.', 'Aplicar uma dose de inteligência diretamente na testa.', 'Realizar manutenção preventiva nos neurônios.', 'Ficar em observação até apresentar sinais de evolução.', 'Infelizmente, apenas um milagre poderá ajudar.', 'Encaminhamento imediato para o departamento de casos perdidos.', 'Tratamento experimental desenvolvido exclusivamente para este paciente.', 'Evitar qualquer atividade que envolva o uso de dois neurônios simultaneamente.', 'Tomar uma cápsula de silêncio antes de cada conversa.', 'Aguardar uma nova atualização de personalidade.'];

		// Nurse gifs
		const nurses = ['https://cdn.discordapp.com/attachments/1584564039449710612/1584564084106469386/Omake_Gif_Anime_-_Senryuu_Shoujo_-_Episode_7_-_Koto_Nurse_Gets_Ready.gif?ex=6b2a7bcd&is=6b292a4d&hm=5d37c85afbc68947939b3958fed7d195160286e8ae73b700e244aeb16afeb6c4&', 'https://cdn.discordapp.com/attachments/1584564039449710612/1584564084471369788/35a89293f604061922de0e6253484c1c.gif?ex=6b2a7bcd&is=6b292a4d&hm=40d17ad4f24c1da9325a7b787df151d8a8739ffc8210c33ce35838faac5daa86&', 'https://cdn.discordapp.com/attachments/1584564039449710612/1584564084810973346/nqTk68S.gif?ex=6b2a7bcd&is=6b292a4d&hm=77b05cf2cdbbe90bde10b5663c0d23f025bb33864dbc250c701d2274259cce33&'];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: `Paciente:\n${interaction.user.globalName}`,
			desc: '**Doutor(a): Dra.Agatha**'
		});

		// Aditional itens to embed
		embed
		.setThumbnail(`${interaction.user.displayAvatarURL({extension: 'png', size: 1024})}`)
		.addFields({
			name: '**📋 Dados do paciente:**',
			value: `• Idade: **${randomNumber(1, 100)} anos**\n• Altura: **${randomNumber(100, 200)} cm**\n\n**👤 Condição:**\n• ${randomArrayItem(diagnoses)} (${randomArrayItem(severities)}).\n\n**🔬 Laudo médico:**\n• ${randomArrayItem(medicalReports)}\n\n**💊 Tratamento:**\n• ${randomArrayItem(treatments)}`
		})
		.setImage(randomArrayItem(nurses))
		.setFooter({
			text: 'Agatha Medical Center ©',
			iconURL: 'https://cdn.discordapp.com/attachments/1582574834481631362/1586588168969388074/medicine.gif?ex=6b31d8e0&is=6b308760&hm=b9f2b598191ad96765724e1cf3bc145f8eb58646cd34fb95875e28d6ff7a00f5&'
		});

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	}
};