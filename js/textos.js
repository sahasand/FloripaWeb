/* Every line of interface copy, in both languages. {x} is filled in by the script. */
var TXT = {
  pt: {
    paginas: {
      praia: { titulo: 'Que praia dá hoje? O vento escolhe | Vamos Floripa', desc: 'Veja em 3D quais praias de Florianópolis estão abrigadas do vento agora, e quais ficam boas amanhã. {n} praias, com o relevo real da ilha.', h1: 'Que praia dá hoje?' },
      quiz: { titulo: 'Qual praia de Floripa combina com você? | Vamos Floripa', desc: 'Três perguntas e o vento de agora: descubra qual das {n} praias de Florianópolis combina com o seu dia.', h1: 'Que praia dá hoje?' },
      ficar: { titulo: 'Onde ficar em Florianópolis: {n} bairros no mapa | Vamos Floripa', desc: 'Onde ficar em Floripa: {n} bairros num mapa 3D da ilha, com faixa de preço, como é a noite e pra quem serve.', h1: 'Onde você vai dormir?' },
      segredo: { titulo: '{n} segredos da Ilha da Magia | Vamos Floripa', desc: 'Bruxas, rendeiras, trilhas e mesas de pescador: {n} histórias e lugares de Florianópolis, cada um no seu ponto do mapa.', h1: 'O que a ilha não conta' }
    },
    nav: { praia: 'Praias', ficar: 'Onde ficar', segredo: 'Segredos', rotulo: 'Partes do site', pular: 'Pular pra lista', idioma: 'Idioma' },
    ventos: ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'], letras: 'NLSO',
    agora: 'Vento {v}, {k} km/h', agoraFraco: 'Quase sem vento', simula: 'E se fosse vento {v}?', simulaSub: 'Você está mexendo no vento, {k} km/h.', dia: '{d}: vento {v}, {k} km/h',
    semVento: 'Vento {v}, um clássico do verão', semVentoSub: 'O vento ao vivo não respondeu. Puxe a pandorga pra testar outros.',
    abrigadas: 'Abrigadas: {l}.', abrigadasMais: 'Abrigadas: {l} e mais {n}.', nenhuma: 'Hoje venta em todo canto. Escolha a menos ruim.', tanto: 'Hoje dá praia em qualquer lado.', clima: '{a}°C no ar, ondas de {o} m lá fora.',
    e: ' e ', hoje: 'Agora', amanha: 'Amanhã', quando: 'Quando você vai?', voltar: 'Voltar pro vento de agora', sul: 'E se entrar o vento sul?',
    pipa: 'Direção do vento', pipaDica: 'Puxe a pandorga', ajuda: 'Me ajuda a escolher', lista: 'Ver todas',
    ficarFrase: 'Cada casa é um bairro', ficarSub: 'Responda três perguntas e as luzes ficam só nos que servem pra você.', segredoFrase: '{n} luzes, {n} histórias', segredoSub: 'Toque numa luz ou deixe a bruxa escolher.', achou: 'Você já abriu {k} de {n}.', achouTodos: 'Você abriu todas. Daqui pra frente a bruxa vai se repetir.', bruxa: 'Deixa a bruxa escolher', outra: 'Outra, dona bruxa',
    fechar: 'Fechar', de: '{a} de {b}', voltarQ: 'Voltar', recomecar: 'Começar de novo', nada: 'nenhuma', combinam: 'Também combinam', combinamF: 'Também combinam', resultado: 'Hoje, vá pra', resultadoF: 'Fique em', nesseVento: 'com esse vento',
    nivel: ['guarda-sol fechado', 'guarda-sol meio aberto', 'guarda-sol aberto'],
    st: { fraco: 'Quase sem vento. Aqui dá praia.', morro: 'O morro segura o vento {v}.', terra2: 'O vento {v} vem de terra e deixa o mar mais liso.', terra1: 'O vento {v} vem de terra: mar mais liso, areia ventando.', terra0: 'O vento {v} vem de terra, mas forte. A areia voa.', mar2: 'O vento {v} chega de frente, mas leve.', mar1: 'O vento {v} chega de frente. Leve um casaco.', mar0: 'O vento {v} bate de frente. O guarda-sol voa.' },
    grupos: ['Vento na cara', 'Dá, mas venta', 'Abrigadas agora'], listaH: { praia: 'Todas as praias, pelo vento', ficar: 'Todos os bairros', segredo: 'Todas as histórias' }, listaSub: { praia: 'A lista muda junto com o vento lá em cima.', ficar: 'Os preços são uma ideia, juntada de anúncios e reportagens. Confira antes de reservar.', segredo: 'Abra uma por uma, ou volte pro mapa.' },
    f: { ondas: 'Ondas', gente: 'Gente', estrutura: 'Estrutura', chegar: 'Como chegar', parar: 'Onde parar', comer: 'Comer', hora: 'Melhor hora', epoca: 'Melhor época', dica: 'Dica', agua: 'Água', bom: 'Bom pra', ruim: 'Não é pra', baixa: 'Fora do verão', alta: 'No verão', mes: 'Por mês', perto: 'Praias perto', internet: 'Internet', trabalho: 'Trabalhar', esforco: 'Esforço', atencao: 'Atenção', segredo: 'O segredo', quando: 'Quando' },
    mapa: 'Abrir no mapa', mandar: 'Mandar pra alguém', copiado: 'Link copiado', qualidade: 'Ver se a água está própria', verMapa: 'Ver na ilha', msgPraia: 'Achei a praia de hoje: {n}. {s}', msgFicar: 'Que tal ficar em {n}, em Floripa?', msgSegredo: 'Olha essa história de Floripa: {n}.',
    q: {
      praia: [
        { p: 'O que você quer?', k: 'vibe', o: { relaxation: 'Sossego', family: 'Levar as crianças', surf: 'Pegar onda', party: 'Ver gente', hidden: 'Sumir do mapa' } },
        { p: 'Quanto você topa andar?', k: 'effort', o: { drive: 'Nada, carro na porta', walk: 'Uma caminhada curta', hike: 'Trilha, com gosto' } },
        { p: 'O que não pode faltar?', k: 'priority', o: { calm: 'Mar calmo', waves: 'Onda', restaurants: 'Comida boa', nature: 'Mato em volta', sunset: 'Pôr do sol na água' } }],
      ficar: [
        { p: 'Você vem pra quê?', k: 'trips', o: { beach: 'Praia, só praia', family: 'Viajar com criança', party: 'Festa', surf: 'Surfar', remote: 'Trabalhar daqui' } },
        { p: 'Quanto por noite?', k: 'budget', o: { budget: 'Econômico, até uns R$ 200', midrange: 'Médio, de R$ 200 a 600', luxury: 'Caprichado, de R$ 600 pra cima' } },
        { p: 'E de noite?', k: 'nights', o: { quiet: 'Silêncio', lively: 'Movimento', central: 'Tudo a pé', beach: 'Ouvir o mar' } }]
    },
    pr: {
      titulo: ['{n}: vento agora, ondas e como chegar | Floripa', '{n}: vento agora, mar calmo e como chegar | Floripa', '{n}: vento agora, onde comer e como chegar | Floripa'], desc: '{n}, em Florianópolis, com o vento de agora e dos próximos dias.',
      regiao: { Sul: 'Sul da ilha, Florianópolis', Leste: 'Leste da ilha, Florianópolis', Norte: 'Norte da ilha, Florianópolis', Lagoa: 'Região da Lagoa, Florianópolis', 'Baía Sul': 'Baía Sul, Florianópolis', 'Baía Norte': 'Baía Norte, Florianópolis' },
      morro: 'O morro segura vento {l}.', nada: 'Aqui não tem morro que segure o vento. Vá em dia fraco.', cara: 'Vento {l} entra direto.', falhou: 'O vento ao vivo não respondeu agora.',
      ventoH: 'Com que vento dá praia aqui', grupos: ['Entra direto', 'Dá, mas venta', 'O morro segura'], conta: 'A conta é pra um vento de 25 km/h. Abaixo de uns 14, ele não atrapalha em lado nenhum.', nordeste: 'Se o nordeste apertar, tente {l}.', sul: 'Se entrar o vento sul, tente {l}.',
      legenda: 'As listras mostram de que lado o morro segura o vento. As setas mostram por onde ele entra.', anel: 'Mapa de {n} e arredores, com os lados de onde o vento entra.', antes: 'Antes de ir', perto: 'Ali por perto', praias: 'Outras praias', ficar: 'Onde dormir', segredos: 'Segredos', ver3d: 'Ver na ilha em 3D', dias: 'Próximos dias',
      ou: ' ou ', cao: 'Cachorro', caoNao: 'Não pode. Na cidade, só em trechos marcados do Campeche e dos Ingleses.', caoSim: 'Só no trecho marcado, até as 9h e a partir das 17h, com coleira de identificação, carteira de vacinação e um adulto junto.', link: 'Ventos e previsão desta praia'
    },
    notas: [
      ['Como o site sabe', 'A gente pega o vento de agora no Open-Meteo e o relevo real da ilha. Pra cada praia, o site anda 4 km contra o vento e procura um morro no caminho. Se tem morro, o guarda-sol abre. É só uma conta: ela não sabe nada de rajada, chuva ou corrente.'],
      ['Antes de entrar no mar', 'Olhe a bandeira do guarda-vidas e fique perto do posto. Praia abrigada do vento também tem corrente. Depois de chuva forte, confira se a água está própria pra banho no site do IMA, que testa os pontos da ilha.'],
      ['Por que o vento importa tanto', 'A ilha tem uns 54 km de norte a sul e praia virada pra todo lado. No nordeste, comum no verão, o sul da ilha costuma ficar mais protegido. Quando entra o vento sul isso muda, e os guarda-sóis mostram pra onde ir.'],
      ['E o cachorro?', 'Em quase toda praia da cidade não pode. Só os trechos marcados do Campeche e dos Ingleses aceitam, até as 9h e a partir das 17h, com coleira de identificação, carteira de vacinação e um adulto junto. A regra é o Decreto 29014, de 2026.']],
    fontes: 'Vento e mar: {om}. Mapa: {osm}. Relevo: {tt}.', semJs: 'O mapa 3D precisa de JavaScript, mas a lista completa está logo abaixo.', semGl: 'Seu navegador não abriu o mapa 3D. As perguntas e a lista funcionam do mesmo jeito.', canvas: 'Mapa em 3D da ilha de Santa Catarina. Tudo o que está nele também está na lista abaixo.', nova: 'abre em outra aba'
  },
  en: {
    paginas: {
      praia: { titulo: 'Which Floripa beach works today? The wind decides | Vamos Floripa', desc: 'See in 3D which Florianópolis beaches are sheltered from the wind right now, and which will be good tomorrow. {n} beaches on the island\'s real terrain.', h1: 'Which beach works today?' },
      quiz: { titulo: 'Which Floripa beach suits you? | Vamos Floripa', desc: 'Three questions plus the live wind: find out which of {n} Florianópolis beaches suits your day.', h1: 'Which beach works today?' },
      ficar: { titulo: 'Where to stay in Florianópolis: {n} neighborhoods on a map | Vamos Floripa', desc: 'Where to stay in Floripa: {n} neighborhoods on a 3D map of the island, with price ranges, what nights are like and who each one suits.', h1: 'Where will you sleep?' },
      segredo: { titulo: '{n} secrets of the Island of Magic | Vamos Floripa', desc: 'Witches, lacemakers, trails and fishermen\'s tables: {n} stories and places in Florianópolis, each at its real spot on the map.', h1: 'What the island won\'t tell you' }
    },
    nav: { praia: 'Beaches', ficar: 'Where to stay', segredo: 'Secrets', rotulo: 'Parts of the site', pular: 'Skip to the list', idioma: 'Language' },
    ventos: ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'], letras: 'NESW',
    agora: '{V} wind, {k} km/h', agoraFraco: 'Hardly any wind', simula: 'What if it blew from the {v}?', simulaSub: 'You\'re moving the wind, {k} km/h.', dia: '{d}: {v} wind, {k} km/h',
    semVento: '{V} wind, a summer classic', semVentoSub: 'The live wind isn\'t answering. Pull the kite to try others.',
    abrigadas: 'Sheltered: {l}.', abrigadasMais: 'Sheltered: {l} and {n} more.', nenhuma: 'It\'s windy everywhere today. Pick the least bad one.', tanto: 'Any side of the island works today.', clima: '{a}°C in the air, {o} m waves offshore.',
    e: ' and ', hoje: 'Now', amanha: 'Tomorrow', quando: 'When are you going?', voltar: 'Back to the wind right now', sul: 'What if the south wind comes in?',
    pipa: 'Wind direction', pipaDica: 'Pull the kite', ajuda: 'Help me choose', lista: 'See them all',
    ficarFrase: 'Each house is a neighborhood', ficarSub: 'Answer three questions and only the ones that suit you keep their lights on.', segredoFrase: '{n} lights, {n} stories', segredoSub: 'Tap a light, or let the witch pick.', achou: 'You\'ve opened {k} of {n}.', achouTodos: 'You\'ve opened them all. From here on the witch repeats herself.', bruxa: 'Let the witch pick', outra: 'Another one, witch',
    fechar: 'Close', de: '{a} of {b}', voltarQ: 'Back', recomecar: 'Start over', nada: 'none', combinam: 'These work too', combinamF: 'These work too', resultado: 'Today, go to', resultadoF: 'Stay in', nesseVento: 'with this wind',
    nivel: ['umbrella closed', 'umbrella half open', 'umbrella open'],
    st: { fraco: 'Hardly any wind. This works.', morro: 'The hills block the {v} wind.', terra2: 'The {v} wind comes off the land and smooths the sea.', terra1: 'The {v} wind comes off the land: smoother sea, breezy sand.', terra0: 'The {v} wind comes off the land, but hard. Expect blowing sand.', mar2: 'The {v} wind comes straight in, but it\'s light.', mar1: 'The {v} wind comes straight in. Bring a layer.', mar0: 'The {v} wind hits head on. Umbrellas will fly.' },
    grupos: ['Wind in your face', 'Works, but breezy', 'Sheltered now'], listaH: { praia: 'Every beach, by the wind', ficar: 'Every neighborhood', segredo: 'Every story' }, listaSub: { praia: 'The list changes with the wind above.', ficar: 'Prices are a rough guide, gathered from listings and articles. Check before you book.', segredo: 'Open them one by one, or go back to the map.' },
    f: { ondas: 'Waves', gente: 'People', estrutura: 'Services', chegar: 'Getting there', parar: 'Parking', comer: 'Food', hora: 'Best time', epoca: 'Best season', dica: 'Tip', agua: 'Water', bom: 'Good for', ruim: 'Not for', baixa: 'Outside summer', alta: 'In summer', mes: 'By the month', perto: 'Beaches nearby', internet: 'Internet', trabalho: 'Working', esforco: 'Effort', atencao: 'Careful', segredo: 'The secret', quando: 'When' },
    mapa: 'Open in maps', mandar: 'Send to someone', copiado: 'Link copied', qualidade: 'Check if the water is clean', verMapa: 'See it on the island', msgPraia: 'Found today\'s beach: {n}. {s}', msgFicar: 'How about staying in {n}, in Floripa?', msgSegredo: 'Here\'s a story from Floripa: {n}.',
    q: {
      praia: [
        { p: 'What do you want?', k: 'vibe', o: { relaxation: 'Peace and quiet', family: 'Somewhere for the kids', surf: 'Waves to surf', party: 'People and buzz', hidden: 'To disappear' } },
        { p: 'How far will you walk?', k: 'effort', o: { drive: 'Not at all, park right there', walk: 'A short walk is fine', hike: 'A proper trail, please' } },
        { p: 'What do you need most?', k: 'priority', o: { calm: 'Calm water', waves: 'Waves', restaurants: 'Good food', nature: 'Forest all around', sunset: 'Sunset over the water' } }],
      ficar: [
        { p: 'What brings you here?', k: 'trips', o: { beach: 'Just the beach', family: 'A trip with kids', party: 'Parties', surf: 'Surfing', remote: 'Working from here' } },
        { p: 'How much a night?', k: 'budget', o: { budget: 'Budget, up to about R$200', midrange: 'Mid-range, R$200 to 600', luxury: 'A treat, R$600 and up' } },
        { p: 'And at night?', k: 'nights', o: { quiet: 'Silence', lively: 'Things going on', central: 'Everything within a walk', beach: 'The sound of the sea' } }]
    },
    pr: {
      titulo: ['{n}: wind now, waves and how to get there | Floripa', '{n}: wind now, calm water and how to get there | Floripa', '{n}: wind now, where to eat and how to get there | Floripa'], desc: '{n} in Florianópolis, with the wind right now and over the next few days.',
      regiao: { Sul: 'South of the island, Florianópolis', Leste: 'East of the island, Florianópolis', Norte: 'North of the island, Florianópolis', Lagoa: 'By the lagoon, Florianópolis', 'Baía Sul': 'South Bay, Florianópolis', 'Baía Norte': 'North Bay, Florianópolis' },
      morro: 'Hills block wind from the {l}.', nada: 'There\'s no hill to block the wind here. Go on a calm day.', cara: 'Wind from the {l} comes straight in.', falhou: 'The live wind isn\'t answering right now.',
      ventoH: 'Which winds work here', grupos: ['Comes straight in', 'Works, but breezy', 'Blocked by hills'], conta: 'Worked out for a 25 km/h wind. Below about 14 km/h, it won\'t bother you on any side of the island.', nordeste: 'If the northeast wind picks up, try {l}.', sul: 'If the south wind comes in, try {l}.',
      legenda: 'The stripes show where hills block the wind. The arrows show where it gets in.', anel: 'Map of {n} and its surroundings, showing where the wind gets in.', antes: 'Before you go', perto: 'Close by', praias: 'Other beaches', ficar: 'Where to sleep', segredos: 'Secrets', ver3d: 'See it on the 3D island', dias: 'Next days',
      ou: ' or ', cao: 'Dogs', caoNao: 'Not allowed. In this city, only marked stretches of Campeche and Ingleses take them.', caoSim: 'Only on the marked stretch, until 9 am and from 5 pm, with an ID collar, a vaccination card and an adult.', link: 'Winds and forecast for this beach'
    },
    notas: [
      ['How the site knows', 'It takes the current wind from Open-Meteo and the real terrain of the island. For each beach it walks 4 km upwind and looks for a hill in the way. If there is one, the umbrella opens. It\'s only a calculation, and it knows nothing about gusts, rain or currents.'],
      ['Before you go in', 'Look at the lifeguard flag and stay near the post. A beach that\'s sheltered from the wind can still have currents. After heavy rain, check that the water is clean on the IMA site, which tests spots around the island.'],
      ['Why the wind matters so much', 'The island runs about 54 km from north to south, with beaches facing every way. In the northeast wind, common in summer, the south of the island tends to be better protected. When the south wind comes in that changes, and the umbrellas show you where to go.'],
      ['What about dogs?', 'Not allowed on almost any beach in the city. Only marked stretches of Campeche and Ingleses take them, until 9 am and from 5 pm, with an ID collar, a vaccination card and an adult. The rule is Decree 29014, from 2026.']],
    fontes: 'Wind and sea: {om}. Map: {osm}. Terrain: {tt}.', semJs: 'The 3D map needs JavaScript, but the full list is right below.', semGl: 'Your browser could not open the 3D map. The questions and the list work just the same.', canvas: '3D map of the island of Santa Catarina. Everything on it is also in the list below.', nova: 'opens in a new tab'
  }
};
if (typeof module !== 'undefined') module.exports = TXT;
