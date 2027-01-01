// 5 knights of lore
const fighter = {
	name: 'Mitsuki',
	hp: 25000,
	icon: '🥊',
	gif: 'https://cdn.discordapp.com/attachments/1586921144941027508/1586927426988933173/file_000000004764920e812aaff2aaf98bfb.gif?ex=6b3314d6&is=6b31c356&hm=f53f6d024f6289a0579d2dbd84c85b059ba6fc4cb91db29eecf7356efb9a8df3&'
}, fire = {
	name: 'Carban',
	hp: 25000,
	icon: '🔥',
	gif: 'https://cdn.discordapp.com/attachments/1586921144941027508/1586927427295248606/file_00000000be24920ebf5ce8b9a9beb2ce.gif?ex=6b3314d6&is=6b31c356&hm=d774aa6b15bde37c09cbcbf1860379d9e892e319ba4dc251f97ba17e17f14019&'
}, shadow = {
	name: 'Anunaki',
	hp: 25000,
	icon: '🔮',
	gif: 'https://cdn.discordapp.com/attachments/1586921144941027508/1586927427987439626/file_000000007574920e86352943070d4ea1.gif?ex=6b3314d6&is=6b31c356&hm=b7c6b7c4405d98adc3443843ea100fc89da2e64aa40e4adc39ae924ce6759c9d&'
}, water = {
	name: 'Shiyo',
	hp: 25000,
	icon: '💧',
	gif: 'https://cdn.discordapp.com/attachments/1586921144941027508/1586927428368998622/file_00000000fee0920e82a1089a677dcc4e.gif?ex=6b3314d6&is=6b31c356&hm=2c80e1e52c8c170f2bff2efc7ba9d80c10fa3a814b50d950eb75aa43e859127c&'
}, electric = {
	name: 'Hatsu',
	hp: 25000,
	icon: '🌩',
	gif: 'https://cdn.discordapp.com/attachments/1586921144941027508/1586927428712927313/file_000000005330920ebc93e7bdf04e3a93.gif?ex=6b3314d6&is=6b31c356&hm=507aa716f6f97d41c5c500e7f29616d9628fdc5bf6c581be61e097d42e788208&'
};

// Final object
const bosses = {
	fighter: fighter,
	fire: fire,
	shadow: shadow,
	water: water,
	electric: electric
};
module.expors = { bosses };