// Beach data for Vamos Floripa. Facts last checked on 2026-12-24.
const beaches = [
    // TRAILS AND BOATS
    {
        id: "lagoinha-do-leste",
        name: "Lagoinha do Leste",
        nickname: { en: "The One You Earn", pt: "A Que Você Conquista" },
        type: { en: "Wild Beach", pt: "Praia Selvagem" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "No road gets here. You climb over the hill from Pântano do Sul in about an hour, or take the longer coastal trail from Matadeiro. At the end there's open surf, with a freshwater lagoon right behind the sand.",
            pt: "Aqui não chega estrada. Você sobe o morro pelo Pântano do Sul em mais ou menos uma hora ou vai pela trilha mais longa do Matadeiro. No fim, mar aberto com uma lagoa de água doce logo atrás da areia."
        },
        waves: 5, crowds: 2, infrastructure: 0,
        water: { en: "Open sea, strong waves and rip currents", pt: "Mar aberto, ondas fortes e correntes de retorno" },
        bestFor: { en: "Hikers, surfers, photographers", pt: "Trilheiros, surfistas, fotógrafos" },
        notIdealFor: { en: "Small children, anyone who wants shade and a bar", pt: "Crianças pequenas, quem quer sombra e bar" },
        parking: { en: "In Pântano do Sul or Armação, then walk", pt: "No Pântano do Sul ou na Armação, e o resto é a pé" },
        food: { en: "Bring everything. A stall may show up on busy summer days", pt: "Leve tudo. Em dia cheio de verão às vezes aparece uma barraca" },
        bestTime: { en: "Start walking by 8am", pt: "Comece a trilha até as 8h" },
        bestSeason: { en: "March and April, or September to November", pt: "Março e abril, ou de setembro a novembro" },
        proTip: {
            en: "Go in from Matadeiro while your legs are fresh, come back over the hill to Pântano do Sul and have lunch at Bar do Arante.",
            pt: "Vá pelo Matadeiro com a perna descansada, volte pelo morro até o Pântano do Sul e almoce no Bar do Arante."
        },
        access: { en: "Trail of about 1 h from Pântano do Sul or 2.5 to 3 h from Matadeiro. Boats run when the sea allows", pt: "Trilha de cerca de 1 h pelo Pântano do Sul ou de 2h30 a 3 h pelo Matadeiro. Tem barco quando o mar deixa" },
        tags: ["nature", "hiking", "adventure", "photography", "surf"],
        vibe: "hidden", effort: "hike", priority: "nature", practical: "surprise",
        family: false
    },
    {
        id: "praia-do-saquinho",
        name: "Praia do Saquinho",
        nickname: { en: "Past the End of the Road", pt: "Depois do Fim da Estrada" },
        type: { en: "Tiny Fishing Community", pt: "Pequena Comunidade de Pescadores" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "The road stops at Solidão and a concrete footpath takes over. About 20 minutes later you reach a small beach with a handful of houses and very little noise.",
            pt: "A estrada acaba na Solidão e dali segue um caminho de concreto. Uns 20 minutos depois você chega numa praia pequena, com meia dúzia de casas e quase nenhum barulho."
        },
        waves: 3, crowds: 1, infrastructure: 0.5,
        water: { en: "Clear and cool, with rocks at both ends", pt: "Clara e fresca, com costão dos dois lados" },
        bestFor: { en: "Quiet days, reading, photos", pt: "Dias de sossego, leitura, fotos" },
        notIdealFor: { en: "Anyone who needs services close by", pt: "Quem precisa de serviço por perto" },
        parking: { en: "Paid parking at Solidão", pt: "Estacionamento pago na Solidão" },
        food: { en: "Bring food and water", pt: "Leve comida e água" },
        bestTime: { en: "Morning, so you can stay all day", pt: "De manhã, pra ficar o dia todo" },
        bestSeason: { en: "Summer for swimming", pt: "Verão pra banho" },
        proTip: {
            en: "Parts of the path are steep, so wear shoes with grip after rain. The turnoff to the Solidão waterfall is right at the start.",
            pt: "Tem trecho íngreme, então vá de calçado firme se choveu. A entrada pra Cachoeira da Solidão fica logo no começo."
        },
        access: { en: "15 to 20 min walk from Solidão", pt: "Caminhada de 15 a 20 min a partir da Solidão" },
        tags: ["solitude", "nature", "quiet", "photography"],
        vibe: "hidden", effort: "walk", priority: "nature", practical: "surprise",
        family: false
    },
    {
        id: "praia-dos-naufragados",
        name: "Praia dos Naufragados",
        nickname: { en: "Shipwreck Beach", pt: "A Praia do Naufrágio" },
        type: { en: "Hike With a History", pt: "Trilha com História" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "The island's southern tip, named after a 1753 shipwreck that only 77 of about 250 people survived. You walk in through the forest and find a wide beach, an 1861 lighthouse and an old fort up the hill.",
            pt: "É a ponta sul da ilha, e o nome vem de um naufrágio de 1753: de umas 250 pessoas, só 77 sobreviveram. Você chega pela mata e encontra uma praia larga, um farol de 1861 e um forte antigo no morro."
        },
        waves: 4, crowds: 1.5, infrastructure: 0.5,
        water: { en: "Open sea, cold and clear", pt: "Mar aberto, água fria e clara" },
        bestFor: { en: "Hikers and history lovers", pt: "Trilheiros e quem gosta de história" },
        notIdealFor: { en: "Weak swimmers, anyone in a hurry", pt: "Quem não nada bem, quem está com pressa" },
        parking: { en: "In Caieira da Barra do Sul, where the trail starts", pt: "Na Caieira da Barra do Sul, no começo da trilha" },
        food: { en: "Bring your own. Beach buildings were demolished in 2026, so don't count on a bar", pt: "Leve a sua. Houve demolições na praia em 2026, então não conte com bar aberto" },
        bestTime: { en: "Leave in the morning", pt: "Saia de manhã" },
        bestSeason: { en: "Any dry spell. The trail gets muddy after rain", pt: "Qualquer época sem chuva. A trilha vira lama depois de temporal" },
        proTip: {
            en: "Ask in Caieira about a boat back before you start walking. Then you only do the trail once.",
            pt: "Antes de começar a trilha, pergunte na Caieira sobre barco pra volta. Assim você só caminha um trecho."
        },
        access: { en: "About 50 min on foot (3 km) from Caieira, or by boat", pt: "Cerca de 50 min a pé (3 km) desde a Caieira, ou de barco" },
        tags: ["history", "adventure", "lighthouse", "hiking", "nature"],
        vibe: "hidden", effort: "hike", priority: "nature", practical: "surprise",
        family: false
    },
    {
        id: "praia-do-gravata",
        name: "Praia do Gravatá",
        nickname: { en: "The Pocket Beach", pt: "A Praia de Bolso" },
        type: { en: "Small Cove", pt: "Enseada Pequena" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "A cove of about 75 meters between Praia Mole and Joaquina, with rocks on both sides, grass above the sand and a couple of fishing shacks. The trail passes a paragliding ramp with a big view of Mole.",
            pt: "Uma enseada de uns 75 metros entre a Praia Mole e a Joaquina, com pedra dos dois lados, gramado e dois ranchos de pesca. No caminho você passa pela rampa de parapente, com vista aberta pra Mole."
        },
        waves: 3, crowds: 1.5, infrastructure: 0,
        water: { en: "Greenish and cool, between rocks", pt: "Esverdeada e fresca, entre as pedras" },
        bestFor: { en: "Couples, photos, short hikes", pt: "Casais, fotos, trilha curta" },
        notIdealFor: { en: "Anyone who needs a toilet or a kiosk", pt: "Quem precisa de banheiro ou quiosque" },
        parking: { en: "None at the trailhead. Leave the car near Av. das Rendeiras", pt: "Não tem no começo da trilha. Deixe o carro perto da Av. das Rendeiras" },
        food: { en: "Bring everything", pt: "Leve tudo" },
        bestTime: { en: "Morning or late afternoon", pt: "De manhã ou no fim da tarde" },
        bestSeason: { en: "Dry days with a calm sea", pt: "Dias secos e de mar calmo" },
        proTip: {
            en: "Take the short detour to the Pedra do Urubu lookout. The first climb is the hard part, then it gets easy.",
            pt: "Vale o desvio curto até o mirante da Pedra do Urubu. O puxado é a primeira subida, depois fica tranquilo."
        },
        access: { en: "About 30 min on foot (1.4 km), starting beside the road to Praia Mole", pt: "Cerca de 30 min a pé (1,4 km), saindo da beira da estrada da Praia Mole" },
        tags: ["quiet", "romantic", "photography", "nature"],
        vibe: "hidden", effort: "walk", priority: "nature", practical: "surprise",
        family: false
    },
    {
        id: "costa-da-lagoa",
        name: "Costa da Lagoa",
        nickname: { en: "Lunch by Boat", pt: "Almoço de Barco" },
        type: { en: "Village Without Cars", pt: "Vila Sem Carro" },
        region: { en: "Lagoon", pt: "Lagoa" },
        description: {
            en: "A lagoon village with no road for cars. You take the public boat with the residents, get off at a numbered pier and eat fresh fish by the water. There's a small waterfall a short walk from pier 16.",
            pt: "Uma vila na beira da lagoa onde carro não entra. Você pega o barco de linha com os moradores, desce num ponto numerado e come peixe na beira d'água. Perto do ponto 16 tem uma cachoeira pequena."
        },
        waves: 1, crowds: 3, infrastructure: 3,
        water: { en: "Flat lagoon water", pt: "Água parada de lagoa" },
        bestFor: { en: "Long lunches, couples, families", pt: "Almoço demorado, casais, famílias" },
        notIdealFor: { en: "Anyone who came for waves or a wide beach", pt: "Quem quer onda ou praia larga" },
        parking: { en: "Near the boat terminal in Lagoa. Hard to find in summer", pt: "Perto do terminal de barcos na Lagoa. Difícil no verão" },
        food: { en: "Very good. Cabral, Sabor da Costa and Lagoa Azul are well known", pt: "Muito boa. Cabral, Sabor da Costa e Lagoa Azul são conhecidos" },
        bestTime: { en: "Take a boat before noon", pt: "Pegue o barco antes do meio-dia" },
        bestSeason: { en: "Year-round", pt: "O ano todo" },
        proTip: {
            en: "Not every boat stops at every pier. Ask before boarding, and check the time of the last boat back.",
            pt: "Nem todo barco para em todo ponto. Pergunte antes de embarcar e confira o horário do último barco da volta."
        },
        access: { en: "About 30 min by boat from Lagoa, or a trail of about 2.5 h from Canto dos Araçás", pt: "Cerca de 30 min de barco da Lagoa, ou trilha de umas 2h30 desde o Canto dos Araçás" },
        tags: ["gastronomy", "boat", "waterfall", "calm", "family"],
        vibe: "hidden", effort: "walk", priority: "restaurants", practical: "surprise",
        family: true
    },
    {
        id: "ilha-do-campeche",
        name: "Ilha do Campeche",
        nickname: { en: "The Island Off the Island", pt: "A Ilha da Ilha" },
        type: { en: "Protected Island", pt: "Ilha Protegida" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "A small protected island with very clear water and ancient rock carvings. High season is capped at 800 visitors a day, so it takes planning: city authorization first, then the boat.",
            pt: "Uma ilha pequena e protegida, com água bem clara e gravuras antigas nas pedras. Na alta temporada entram no máximo 800 pessoas por dia, então planeje: primeiro a autorização da prefeitura, depois o barco."
        },
        waves: 1.5, crowds: 4, infrastructure: 2,
        water: { en: "Very clear, usually calm on the beach side", pt: "Bem clara, em geral calma do lado da praia" },
        bestFor: { en: "Snorkeling, clear water, rock carvings", pt: "Snorkel, água clara, gravuras rupestres" },
        notIdealFor: { en: "Last-minute plans, people who get seasick", pt: "Plano de última hora, quem enjoa em barco" },
        parking: { en: "At your departure point: Armação, Campeche or Barra da Lagoa", pt: "No ponto de embarque: Armação, Campeche ou Barra da Lagoa" },
        food: { en: "Limited and pricey on the island. Bring water and snacks", pt: "Pouca opção e preço alto na ilha. Leve água e lanche" },
        bestTime: { en: "First boats of the morning. Landing is allowed from 9am to 5pm", pt: "Primeiros barcos da manhã. O desembarque é permitido das 9h às 17h" },
        bestSeason: { en: "Summer, on days with a calm sea", pt: "Verão, em dia de mar calmo" },
        proTip: {
            en: "Trips get cancelled when the sea is rough. Go early in your stay, so you still have days left to try again.",
            pt: "Com mar agitado, o passeio é cancelado. Marque pros primeiros dias da viagem, assim sobra tempo pra tentar de novo."
        },
        access: { en: "Boat only: 5 to 10 min from Campeche, 30 to 40 min from Armação. Authorization costs R$ 35 in high season 2026/27", pt: "Só de barco: 5 a 10 min do Campeche, 30 a 40 min da Armação. A autorização custa R$ 35 na alta temporada 2026/27" },
        tags: ["boat", "nature", "snorkeling", "rock art", "history"],
        vibe: "hidden", effort: "walk", priority: "nature", practical: "surprise",
        family: false
    },

    // EAST COAST
    {
        id: "praia-da-joaquina",
        name: "Praia da Joaquina",
        nickname: { en: "Joaca", pt: "Joaca" },
        type: { en: "Surf and Dunes", pt: "Surf e Dunas" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "The 1986 Hang Loose Pro, held here, brought the World Tour back to Brazil. If you don't surf, rent a sandboard at the dunes on the way in and climb up to see the lagoon.",
            pt: "Foi aqui que o Hang Loose Pro de 1986 trouxe o Circuito Mundial de surf de volta ao Brasil. Se você não surfa, alugue uma prancha de sandboard nas dunas da entrada e suba pra ver a lagoa lá de cima."
        },
        waves: 5, crowds: 4.5, infrastructure: 4,
        water: { en: "Strong surf and dangerous rip currents", pt: "Ondas fortes e correntes de retorno perigosas" },
        bestFor: { en: "Experienced surfers, sandboarders", pt: "Surfistas experientes, quem quer descer duna" },
        notIdealFor: { en: "Small children, weak swimmers", pt: "Crianças pequenas, quem não nada bem" },
        parking: { en: "Public lot facing the beach, paid in high season", pt: "Estacionamento público de frente pra praia, pago na temporada" },
        food: { en: "Restaurants by the sand, many more in Lagoa", pt: "Restaurantes na beira da praia, muito mais opção na Lagoa" },
        bestTime: { en: "Early morning for surf, late afternoon for the dunes", pt: "Cedinho pro surf, fim de tarde pras dunas" },
        bestSeason: { en: "Winter for the best waves", pt: "Inverno pras melhores ondas" },
        proTip: {
            en: "On sunny summer weekends the lot fills early. Arrive before 9:30am or take a ride from Lagoa.",
            pt: "Em fim de semana de sol no verão o estacionamento enche cedo. Chegue antes das 9h30 ou vá de carro de aplicativo da Lagoa."
        },
        access: { en: "Drive right up", pt: "Dá pra chegar de carro" },
        tags: ["surf", "championship", "dunes", "sandboarding"],
        vibe: "surf", effort: "drive", priority: "waves", practical: "parking",
        family: false
    },
    {
        id: "praia-mole",
        name: "Praia Mole",
        nickname: { en: "Where People Go to Be Seen", pt: "Onde Todo Mundo se Encontra" },
        type: { en: "Surf and Social Life", pt: "Surf e Movimento" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "The sand is soft, the waves are strong and a young crowd stays until late afternoon. LGBT+ visitors have long been welcome here. In 2009 Gabriel Medina won a pro contest on these waves, at age 15.",
            pt: "A areia é fofa, a onda é forte e a galera jovem fica até o fim da tarde. O público LGBT+ há muito tempo é bem recebido aqui. Em 2009, aos 15 anos, Gabriel Medina venceu um campeonato nessas ondas."
        },
        waves: 5, crowds: 5, infrastructure: 3.5,
        water: { en: "Strong surf. It gets deep fast near the edge", pt: "Ondas fortes. Fica fundo rápido perto da beira" },
        bestFor: { en: "Surfers, groups of friends, LGBT+ travelers", pt: "Surfistas, turma de amigos, viajantes LGBT+" },
        notIdealFor: { en: "Children, weak swimmers", pt: "Crianças, quem não nada bem" },
        parking: { en: "Paid, expensive and contested in summer", pt: "Pago, caro e disputado no verão" },
        food: { en: "Beach bars and chair rental. Check what's open, a 2025 court ruling ordered some removed", pt: "Bares e aluguel de cadeira. Confira o que está aberto, uma decisão de 2025 mandou retirar alguns" },
        bestTime: { en: "Morning for surf, afternoon for the crowd", pt: "Manhã pro surf, tarde pro movimento" },
        bestSeason: { en: "Summer for the scene, autumn and winter for waves", pt: "Verão pelo movimento, outono e inverno pelas ondas" },
        proTip: {
            en: "Swim only in front of a lifeguard post. For an easier dip, Barra da Lagoa is a short drive away.",
            pt: "Entre na água só na frente do posto de guarda-vidas. Pra um banho mais tranquilo, a Barra da Lagoa fica pertinho."
        },
        access: { en: "Short walk from the parking lots", pt: "Caminhada curta desde os estacionamentos" },
        tags: ["surf", "LGBT+", "party", "social"],
        vibe: "party", effort: "drive", priority: "waves", practical: "infrastructure",
        family: false
    },
    {
        id: "praia-da-galheta",
        name: "Praia da Galheta",
        nickname: { en: "Mole's Wild Neighbor", pt: "A Vizinha Selvagem da Mole" },
        type: { en: "Protected Beach", pt: "Praia em Área Protegida" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "A municipal natural monument, reached by a short trail from Praia Mole. A 1997 law allowed naturism here. The city says a 2016 law ended that, naturists dispute it, and some people still go nude.",
            pt: "Um monumento natural municipal, com acesso por trilha curta desde a Praia Mole. Uma lei de 1997 permitia o naturismo. A prefeitura diz que a lei de 2016 acabou com isso, naturistas contestam e ainda há quem pratique."
        },
        waves: 4, crowds: 2.5, infrastructure: 0.5,
        water: { en: "Open sea with good surf", pt: "Mar aberto, bom pra surf" },
        bestFor: { en: "Surfers, walkers, LGBT+ travelers", pt: "Surfistas, quem gosta de caminhar, viajantes LGBT+" },
        notIdealFor: { en: "Families with children, anyone uncomfortable with nudity", pt: "Famílias com crianças, quem não fica à vontade com nudez" },
        parking: { en: "None. Park at Praia Mole", pt: "Não tem. Estacione na Praia Mole" },
        food: { en: "Bring water and food", pt: "Leve água e comida" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Year-round, on dry days", pt: "O ano todo, em dias secos" },
        proTip: {
            en: "The rules on nudity are still in dispute, so check the current situation first. Stay on the main trail and go with company.",
            pt: "A regra sobre nudez segue em disputa, então confira a situação atual antes. Fique na trilha principal e vá acompanhado."
        },
        access: { en: "About 15 min on foot from the north end of Praia Mole", pt: "Cerca de 15 min a pé desde o canto norte da Praia Mole" },
        tags: ["LGBT+", "surf", "nature", "trail"],
        vibe: "hidden", effort: "walk", priority: "nature", practical: "surprise",
        family: false
    },
    {
        id: "barra-da-lagoa",
        name: "Barra da Lagoa",
        nickname: { en: "Barra", pt: "Barra" },
        type: { en: "Learn to Surf Here", pt: "Lugar de Aprender a Surfar" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "A fishing village at the mouth of the lagoon canal, with the gentlest waves on the east side and surf schools on the sand. Cross the footbridge for Prainha and the natural pools, or visit the turtles at Projeto Tamar.",
            pt: "Vila de pescadores na saída do canal da lagoa, com as ondas mais mansas do leste e escolinhas de surf na areia. Atravesse a ponte pra chegar na Prainha e nas piscinas naturais, ou veja as tartarugas do Projeto Tamar."
        },
        waves: 2.5, crowds: 4, infrastructure: 5,
        water: { en: "Gentlest by the canal, a bit stronger further along", pt: "Mais mansa perto do canal, um pouco mais forte adiante" },
        bestFor: { en: "Beginner surfers, families, backpackers", pt: "Surfistas iniciantes, famílias, mochileiros" },
        notIdealFor: { en: "Anyone who wants an empty beach in January", pt: "Quem quer praia vazia em janeiro" },
        parking: { en: "Hard in high season", pt: "Difícil na alta temporada" },
        food: { en: "Seafood by the canal, plus cafés and snack bars", pt: "Frutos do mar na beira do canal, cafés e lanchonetes" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Year-round for beginners", pt: "O ano todo pra iniciantes" },
        proTip: {
            en: "With kids, stay on the right side near the canal and in front of the lifeguards. Save the natural pools for a calm day.",
            pt: "Com criança, fique do lado direito, perto do canal e na frente dos guarda-vidas. Deixe as piscinas naturais pra dia de mar calmo."
        },
        access: { en: "Drive right up. Expect traffic in summer", pt: "Dá pra chegar de carro. No verão tem fila" },
        tags: ["beginner", "surf school", "family", "turtles", "village"],
        vibe: "surf", effort: "drive", priority: "waves", practical: "infrastructure",
        family: true
    },
    {
        id: "praia-do-mocambique",
        name: "Praia do Moçambique",
        nickname: { en: "Moçamba", pt: "Moçamba" },
        type: { en: "Long and Empty", pt: "Comprida e Vazia" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "The longest beach on the island, with a state park behind it and almost no buildings in sight. It became a National Surf Reserve in 2025 and has the Blue Flag for summer 2026/27.",
            pt: "A maior praia da ilha, com um parque estadual atrás e quase nenhuma construção à vista. Virou Reserva Nacional de Surf em 2025 e tem a Bandeira Azul no verão 2026/27."
        },
        waves: 5, crowds: 1.5, infrastructure: 1.5,
        water: { en: "Open sea, cold, with strong currents", pt: "Mar aberto, água fria e correntes fortes" },
        bestFor: { en: "Experienced surfers, long walks, nature", pt: "Surfistas experientes, caminhadas longas, natureza" },
        notIdealFor: { en: "Small children, anyone who wants a bar nearby", pt: "Crianças pequenas, quem quer bar por perto" },
        parking: { en: "Limited, at the entrances off the SC-406 road", pt: "Limitado, nas entradas pela SC-406" },
        food: { en: "Bring your own", pt: "Leve a sua" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Autumn and winter for bigger waves", pt: "Outono e inverno pras ondas maiores" },
        proTip: {
            en: "Hike the Morro das Aranhas trail from Santinho. It ends here and has the best view of the whole beach.",
            pt: "Faça a trilha do Morro das Aranhas saindo do Santinho. Ela termina aqui e tem a melhor vista da praia inteira."
        },
        access: { en: "By car to an entrance, then a short walk", pt: "De carro até uma das entradas, depois caminhada curta" },
        tags: ["empty", "surf", "nature", "walking", "Blue Flag"],
        vibe: "surf", effort: "walk", priority: "waves", practical: "surprise",
        family: false
    },

    // SOUTH
    {
        id: "praia-do-campeche",
        name: "Praia do Campeche",
        nickname: { en: "The South's Big Beach", pt: "A Grande Praia do Sul" },
        type: { en: "Surf, Kites and Whales", pt: "Surf, Kite e Baleias" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "A long open beach facing Ilha do Campeche. Surfers wait for a south swell and its long right-handers. On windy days you'll see a lot of kites, and in winter right whales sometimes pass close to shore.",
            pt: "Uma praia comprida e aberta, de frente pra Ilha do Campeche. Surfista espera a ondulação de sul e as direitas longas. Em dia de vento o céu enche de kite, e no inverno às vezes passa baleia-franca perto da areia."
        },
        waves: 4, crowds: 4, infrastructure: 4,
        water: { en: "Open, rough and cold", pt: "Mar aberto, agitado e frio" },
        bestFor: { en: "Surfers, kitesurfers, long walks", pt: "Surfistas, kitesurfistas, caminhadas longas" },
        notIdealFor: { en: "Small children, weak swimmers", pt: "Crianças pequenas, quem não nada bem" },
        parking: { en: "On the street. Fills up in summer", pt: "Na rua. Enche no verão" },
        food: { en: "Plenty of cafés and restaurants in the neighborhood", pt: "Muitos cafés e restaurantes no bairro" },
        bestTime: { en: "Morning, before the wind picks up", pt: "De manhã, antes do vento apertar" },
        bestSeason: { en: "Winter for waves, July to November for whales", pt: "Inverno pras ondas, julho a novembro pras baleias" },
        proTip: {
            en: "Take the currents seriously: no beach in the state had more drowning calls in January 2026. Swim by the lifeguards.",
            pt: "Leve as correntes a sério: em janeiro de 2026 foi a praia com mais casos de afogamento no estado. Fique perto dos guarda-vidas."
        },
        access: { en: "Drive right up. Traffic is heavy in high season", pt: "Dá pra chegar de carro. O trânsito pesa na temporada" },
        tags: ["surf", "kitesurf", "whales", "local favorite"],
        vibe: "surf", effort: "drive", priority: "waves", practical: "infrastructure",
        family: false
    },
    {
        id: "novo-campeche",
        name: "Praia do Novo Campeche",
        nickname: { en: "Coffee, Then Waves", pt: "Café, Depois Onda" },
        type: { en: "Beach Neighborhood", pt: "Bairro de Praia" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "The newer end of Campeche: wide streets, good cafés and low dune vegetation between the houses and the sand. The sea is the same open, cold one as next door, with a bit more room for your towel.",
            pt: "A ponta mais nova do Campeche: ruas largas, café bom e restinga entre as casas e a areia. O mar é o mesmo do vizinho, aberto e gelado, só que com mais espaço pra canga."
        },
        waves: 4, crowds: 3, infrastructure: 2.5,
        water: { en: "Open, rough and cold", pt: "Mar aberto, agitado e frio" },
        bestFor: { en: "Surfers, walkers, a slow morning", pt: "Surfistas, quem gosta de caminhar, manhã sem pressa" },
        notIdealFor: { en: "Small children in the water, nightlife", pt: "Banho com criança pequena, vida noturna" },
        parking: { en: "On the neighborhood streets", pt: "Nas ruas do bairro" },
        food: { en: "Good cafés and restaurants a few blocks back", pt: "Bons cafés e restaurantes a poucas quadras" },
        bestTime: { en: "Morning for surf, late afternoon for a walk", pt: "Manhã pro surf, fim de tarde pra caminhar" },
        bestSeason: { en: "Year-round. Winter has the best waves", pt: "O ano todo. No inverno as ondas são melhores" },
        proTip: {
            en: "When the sea is too rough, go to Lagoa Pequena, a freshwater lagoon behind the dunes. People go there to picnic and paddle.",
            pt: "Se o mar estiver bravo, vá até a Lagoa Pequena, de água doce, atrás das dunas. O pessoal vai lá pra piquenique e SUP."
        },
        access: { en: "Drive, then a short path through the dunes", pt: "De carro, depois um caminho curto pela restinga" },
        tags: ["cafés", "surf", "quiet", "walking"],
        vibe: "relaxation", effort: "drive", priority: "nature", practical: "parking",
        family: false
    },
    {
        id: "praia-da-armacao",
        name: "Praia da Armação",
        nickname: { en: "The Starting Point", pt: "O Ponto de Partida" },
        type: { en: "Old Whaling Village", pt: "Antiga Vila Baleeira" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "A fishing village that began as a whaling station, with a church from 1772 by the beach. The south corner is calm and shallow, the north side is open sea. Boats to Ilha do Campeche leave from here.",
            pt: "Vila de pescadores que nasceu como armação de baleias, com uma igreja de 1772 na beira da praia. O canto sul é calmo e raso, o lado norte é mar aberto. Daqui saem barcos pra Ilha do Campeche."
        },
        waves: 3, crowds: 3.5, infrastructure: 4,
        water: { en: "Calm and shallow in the south corner, rough to the north", pt: "Calma e rasa no canto sul, agitada pro norte" },
        bestFor: { en: "Families, history, boat trips and trails", pt: "Famílias, história, passeios de barco e trilhas" },
        notIdealFor: { en: "Anyone looking for an empty beach", pt: "Quem procura praia vazia" },
        parking: { en: "Streets near the church. Arrive early in summer", pt: "Ruas perto da igreja. Chegue cedo no verão" },
        food: { en: "Seafood places and snack bars by the south corner", pt: "Frutos do mar e lanches perto do canto sul" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Year-round", pt: "O ano todo" },
        proTip: {
            en: "With kids, stay in the south corner by the rocks. From there a footbridge takes you to Matadeiro in a few minutes.",
            pt: "Com criança, fique no canto sul, perto das pedras. Dali uma passarela leva pro Matadeiro em poucos minutos."
        },
        access: { en: "Drive right up. The road south gets slow in summer", pt: "Dá pra chegar de carro. A estrada do sul fica lenta no verão" },
        tags: ["history", "island trips", "family", "village"],
        vibe: "family", effort: "drive", priority: "restaurants", practical: "infrastructure",
        family: true
    },
    {
        id: "praia-do-matadeiro",
        name: "Praia do Matadeiro",
        nickname: { en: "Across the Footbridge", pt: "Do Outro Lado da Passarela" },
        type: { en: "Surf Between Green Hills", pt: "Surf Entre Morros" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "No cars, only a footbridge and a short path from Armação. The name comes from the days when whales were killed in this bay. Today it's surfers, a few simple bars and green hills on both sides.",
            pt: "Carro não entra: é uma passarela e um caminho curto desde a Armação. O nome vem do tempo em que se matavam baleias nesta enseada. Hoje tem surfista, uns barzinhos simples e morro verde dos dois lados."
        },
        waves: 4, crowds: 3, infrastructure: 2,
        water: { en: "Strong, steady waves. Cold and clear", pt: "Ondas fortes e constantes. Fria e clara" },
        bestFor: { en: "Surfers, couples, nature", pt: "Surfistas, casais, natureza" },
        notIdealFor: { en: "Small children, people with reduced mobility", pt: "Crianças pequenas, pessoas com mobilidade reduzida" },
        parking: { en: "None. Park in Armação, before 9am on summer weekends", pt: "Não tem. Estacione na Armação, antes das 9h em fim de semana de verão" },
        food: { en: "A few bars with snacks and seafood", pt: "Alguns bares com petiscos e frutos do mar" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Surf is best with an east swell and south wind", pt: "O surf rende mais com ondulação de leste e vento sul" },
        proTip: {
            en: "Use the footbridge instead of wading: the channel gets deep at high tide and after rain. Swim near the lifeguards.",
            pt: "Use a passarela em vez de atravessar pela água: o canal fica fundo na maré alta e depois de chuva. Nade perto dos guarda-vidas."
        },
        access: { en: "5 to 10 min on foot from Armação", pt: "5 a 10 min a pé desde a Armação" },
        tags: ["surf", "nature", "trail", "whaling history"],
        vibe: "surf", effort: "walk", priority: "waves", practical: "surprise",
        family: false
    },
    {
        id: "pantano-do-sul",
        name: "Pântano do Sul",
        nickname: { en: "The Fishermen's Beach", pt: "A Praia dos Pescadores" },
        type: { en: "Fishing Village", pt: "Vila de Pescadores" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "There are boats on the sand and nets out to dry, and you eat lunch almost with your feet in the water. People have fished here for some 5,000 years. At Bar do Arante, handwritten notes from visitors cover the walls.",
            pt: "Tem barco na areia, rede secando e almoço quase com o pé na água. Aqui se pesca há uns 5 mil anos. No Bar do Arante, as paredes são cobertas de bilhetes escritos à mão por quem passou por lá."
        },
        waves: 2.5, crowds: 3, infrastructure: 4,
        water: { en: "Cold. Usually calmer near the boats, rougher toward Açores", pt: "Fria. Em geral mais calma perto dos barcos, mais agitada pros lados dos Açores" },
        bestFor: { en: "Seafood lunches, families, village life", pt: "Almoço de frutos do mar, famílias, vida de vila" },
        notIdealFor: { en: "Nightlife", pt: "Vida noturna" },
        parking: { en: "Limited. Arrive before lunch", pt: "Limitado. Chegue antes do almoço" },
        food: { en: "Very good. Bar do Arante is the famous one", pt: "Muito boa. O Bar do Arante é o famoso" },
        bestTime: { en: "Late morning, then stay for lunch", pt: "Fim da manhã, já emendando no almoço" },
        bestSeason: { en: "May to July is mullet season", pt: "De maio a julho é época da tainha" },
        proTip: {
            en: "Write your own note at Bar do Arante. In season, ask on the beach about boats to Lagoinha do Leste, 10 to 15 minutes away.",
            pt: "Deixe seu bilhete no Bar do Arante. Na temporada, pergunte na praia sobre barco pra Lagoinha do Leste, a 10 ou 15 minutos."
        },
        access: { en: "Drive right up", pt: "Dá pra chegar de carro" },
        tags: ["seafood", "fishing village", "family", "gastronomy", "history"],
        vibe: "family", effort: "drive", priority: "restaurants", practical: "infrastructure",
        family: true
    },
    {
        id: "praia-dos-acores",
        name: "Praia dos Açores",
        nickname: { en: "Pântano's Open Side", pt: "O Lado Aberto do Pântano" },
        type: { en: "Open Beach, Few Tourists", pt: "Praia Aberta, Pouco Turista" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "The same strip of sand as Pântano do Sul, but with fewer people, few services and a stronger sea. It has the Blue Flag for summer 2026/27 and plenty of room to walk.",
            pt: "É a mesma faixa de areia do Pântano do Sul, só que com menos gente, pouco comércio e mar mais forte. Tem a Bandeira Azul no verão 2026/27 e espaço de sobra pra caminhar."
        },
        waves: 4, crowds: 2, infrastructure: 2,
        water: { en: "Choppy, with undertow and sudden holes", pt: "Mexida, com repuxo e buracos no fundo" },
        bestFor: { en: "Surfers, long walks, quiet days", pt: "Surfistas, caminhadas longas, dias tranquilos" },
        notIdealFor: { en: "Small children in the water, weak swimmers", pt: "Banho com criança pequena, quem não nada bem" },
        parking: { en: "On the neighborhood streets", pt: "Nas ruas do bairro" },
        food: { en: "Few options. Pântano do Sul is next door", pt: "Pouca opção. O Pântano do Sul fica ao lado" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Summer for the beach, winter for surf", pt: "Verão pra praia, inverno pro surf" },
        proTip: {
            en: "Don't trust a sea that looks calm. The bottom has holes, so go in only where there's a lifeguard.",
            pt: "Não confie no mar com cara de calmo. O fundo tem buracos, então só entre onde tiver guarda-vidas."
        },
        access: { en: "Drive right up, about 31 km from downtown", pt: "Dá pra chegar de carro, a uns 31 km do centro" },
        tags: ["quiet", "surf", "walking", "Blue Flag", "nature"],
        vibe: "relaxation", effort: "drive", priority: "nature", practical: "surprise",
        family: false
    },
    {
        id: "praia-da-solidao",
        name: "Praia da Solidão",
        nickname: { en: "The Last Beach by Car", pt: "A Última Praia de Carro" },
        type: { en: "Cove, River and Waterfall", pt: "Enseada, Rio e Cachoeira" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "A small cove where the southern road ends. The Rio das Pacas runs into the sea here, and an easy trail of about 15 minutes leads to a waterfall with a pool of cold, clear water.",
            pt: "Uma enseada pequena onde acaba a estrada do sul. O Rio das Pacas deságua na praia, e uma trilha fácil de uns 15 minutos leva a uma cachoeira com poço de água fria e clara."
        },
        waves: 3.5, crowds: 2, infrastructure: 2,
        water: { en: "Open sea with waves. The river is the calmer spot", pt: "Mar aberto com ondas. O rio é a parte mais calma" },
        bestFor: { en: "Quiet days, waterfall swims, surfers", pt: "Dias de sossego, banho de cachoeira, surfistas" },
        notIdealFor: { en: "Sea swimming with small children", pt: "Banho de mar com criança pequena" },
        parking: { en: "Paid parking near the beach", pt: "Estacionamento pago perto da praia" },
        food: { en: "One or two simple places. Bring snacks", pt: "Um ou dois lugares simples. Leve um lanche" },
        bestTime: { en: "Morning, with the waterfall after", pt: "De manhã, com a cachoeira depois" },
        bestSeason: { en: "Summer", pt: "Verão" },
        proTip: {
            en: "Do three in one day: beach in the morning, waterfall at noon, then the concrete path to Saquinho.",
            pt: "Faça três em um dia: praia de manhã, cachoeira ao meio-dia e depois o caminho de concreto até o Saquinho."
        },
        access: { en: "Drive to the end of the road", pt: "De carro até o fim da estrada" },
        tags: ["quiet", "waterfall", "nature", "river", "trail"],
        vibe: "relaxation", effort: "drive", priority: "nature", practical: "surprise",
        family: false
    },
    {
        id: "lagoa-do-peri",
        name: "Lagoa do Peri",
        nickname: { en: "The Freshwater Option", pt: "A Opção de Água Doce" },
        type: { en: "Freshwater Lagoon", pt: "Lagoa de Água Doce" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "This is the largest freshwater lagoon on the Santa Catarina coast, inside a protected park with trees down to the sand. There are no waves at all. It has the Blue Flag for summer 2026/27.",
            pt: "Sem sal e sem onda: a maior lagoa de água doce do litoral catarinense, dentro de um parque protegido e com árvore até perto da areia. Tem a Bandeira Azul no verão 2026/27."
        },
        waves: 1, crowds: 3, infrastructure: 3,
        water: { en: "Fresh, calm and shallow at the edge", pt: "Doce, calma e rasa na beira" },
        bestFor: { en: "Families with children, picnics, kayaking", pt: "Famílias com crianças, piquenique, caiaque" },
        notIdealFor: { en: "Anyone who came for the sea", pt: "Quem veio pelo mar" },
        parking: { en: "Parking lot at the park entrance", pt: "Estacionamento na entrada do parque" },
        food: { en: "Snack bar at the entrance, or bring a picnic", pt: "Lanchonete na entrada, ou leve piquenique" },
        bestTime: { en: "Morning. Shade goes first on hot days", pt: "De manhã. Em dia quente a sombra acaba logo" },
        bestSeason: { en: "Summer for swimming, all year for trails", pt: "Verão pra banho, o ano todo pra trilha" },
        proTip: {
            en: "Projeto Lontra, on the shore, runs guided visits about otters. Contact them first, then add the Gurita waterfall trail.",
            pt: "O Projeto Lontra, na beira da lagoa, tem visita guiada sobre as lontras. Fale com eles antes e emende na trilha da Cachoeira da Gurita."
        },
        access: { en: "Drive right up, just past Morro das Pedras", pt: "Dá pra chegar de carro, logo depois do Morro das Pedras" },
        tags: ["freshwater", "family", "Blue Flag", "kayak", "calm"],
        vibe: "family", effort: "drive", priority: "calm", practical: "parking",
        family: true
    },
    {
        id: "ribeirao-da-ilha",
        name: "Ribeirão da Ilha",
        nickname: { en: "Oyster Village", pt: "A Vila das Ostras" },
        type: { en: "Azorean Village", pt: "Vila Açoriana" },
        region: { en: "South Bay", pt: "Baía Sul" },
        description: {
            en: "Come hungry. Most of the oysters farmed in Florianópolis come from this village, and restaurants serve them on decks over the bay. Walk it off among colorful Azorean houses and the old Lapa church.",
            pt: "Venha com fome. A maior parte das ostras cultivadas em Florianópolis sai desta vila, e os restaurantes servem em decks sobre a baía. Depois caminhe entre as casinhas açorianas e a antiga igreja da Lapa."
        },
        waves: 1, crowds: 2.5, infrastructure: 3.5,
        water: { en: "Calm bay, narrow sand, muddy in places", pt: "Baía calma, areia estreita, com lodo em alguns pontos" },
        bestFor: { en: "Oysters, history, sunset", pt: "Ostras, história, pôr do sol" },
        notIdealFor: { en: "A classic beach day", pt: "Um dia clássico de praia" },
        parking: { en: "Along the main road and at restaurants", pt: "Ao longo da estrada e nos restaurantes" },
        food: { en: "Excellent. Ostradamus is the best known", pt: "Excelente. O Ostradamus é o mais conhecido" },
        bestTime: { en: "Lunch, or late afternoon for the sunset", pt: "Almoço, ou fim de tarde pelo pôr do sol" },
        bestSeason: { en: "Year-round. The Fenaostra festival is in October, downtown", pt: "O ano todo. A Fenaostra é em outubro, no centro" },
        proTip: {
            en: "If you've never had oysters, start with them gratinated, then try one raw with lime. Book ahead on weekends.",
            pt: "Se você nunca comeu ostra, comece pela gratinada e depois prove a crua com limão. Em fim de semana, reserve antes."
        },
        access: { en: "Drive right up on a slow, scenic road", pt: "Dá pra chegar de carro, por uma estrada lenta e bonita" },
        tags: ["oysters", "gastronomy", "history", "sunset", "Azorean"],
        vibe: "relaxation", effort: "drive", priority: "restaurants", practical: "infrastructure",
        family: false
    },

    // NORTH
    {
        id: "jurere-internacional",
        name: "Jurerê Internacional",
        nickname: { en: "The Fancy One", pt: "A Chique" },
        type: { en: "Beach Clubs", pt: "Beach Clubs" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "This is the one with the mansions without walls and the beach clubs, on a flat, warm sea. It came first among urban beaches in a 2025 Ibero-American ranking. New Year's and Carnival are loud. In May you'd hardly recognize it.",
            pt: "É a praia das mansões sem muro e dos beach clubs, com um mar morno que parece piscina. Ficou em primeiro entre as praias urbanas num ranking ibero-americano de 2025. No Réveillon e no Carnaval ferve. Em maio nem parece a mesma."
        },
        waves: 1, crowds: 5, infrastructure: 5,
        water: { en: "Calm, warm and shallow", pt: "Calma, morna e rasa" },
        bestFor: { en: "Parties, comfort, calm swimming", pt: "Festa, conforto, banho calmo" },
        notIdealFor: { en: "Tight budgets, anyone avoiding crowds", pt: "Orçamento apertado, quem foge de multidão" },
        parking: { en: "Contested in summer. Arrive early", pt: "Disputado no verão. Chegue cedo" },
        food: { en: "Beach clubs such as P12, plus upscale restaurants", pt: "Beach clubs como o P12 e restaurantes mais caros" },
        bestTime: { en: "Morning for swimming, late afternoon for the clubs", pt: "Manhã pra banho, fim de tarde pros clubes" },
        bestSeason: { en: "December to Carnival", pt: "De dezembro ao Carnaval" },
        proTip: {
            en: "The sand is public, so you can lay your towel down for free. If you want a club, ask what the entry price includes.",
            pt: "A areia é pública, então dá pra estender a canga de graça. Se quiser clube, pergunte antes o que a entrada inclui."
        },
        access: { en: "Drive right up. Expect queues in high season", pt: "Dá pra chegar de carro. Na temporada tem fila" },
        tags: ["luxury", "party", "beach clubs", "calm"],
        vibe: "party", effort: "drive", priority: "restaurants", practical: "infrastructure",
        family: true
    },
    {
        id: "jurere-tradicional",
        name: "Jurerê Tradicional",
        nickname: { en: "The Quieter Jurerê", pt: "O Jurerê Mais Sossegado" },
        type: { en: "Family Beach", pt: "Praia de Família" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "The same calm sea as Internacional, without the DJ. The neighborhood grew from a 1950s plan by Oscar Niemeyer, with paths only for pedestrians, the alamedas, linking the houses to the beach.",
            pt: "O mesmo mar calmo do Internacional, sem o DJ. O bairro nasceu de um projeto de Oscar Niemeyer dos anos 1950, com alamedas só pra pedestres ligando as casas à praia."
        },
        waves: 1, crowds: 3.5, infrastructure: 4,
        water: { en: "Calm, warm and shallow", pt: "Calma, morna e rasa" },
        bestFor: { en: "Families, easy swimming, slow days", pt: "Famílias, banho fácil, dias sem pressa" },
        notIdealFor: { en: "Surfers, party people", pt: "Surfistas, quem quer festa" },
        parking: { en: "On the streets behind the beach", pt: "Nas ruas atrás da praia" },
        food: { en: "Simple seafood places and snack bars", pt: "Restaurantes simples de frutos do mar e lanchonetes" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Summer, or March for fewer people", pt: "Verão, ou março pra pegar menos gente" },
        proTip: {
            en: "Walk to the beach through the alamedas instead of along the main street. They're green and there are no cars.",
            pt: "Vá pra praia pelas alamedas em vez da rua principal. São verdes e não passa carro."
        },
        access: { en: "Drive right up", pt: "Dá pra chegar de carro" },
        tags: ["family", "calm", "quiet", "Niemeyer"],
        vibe: "family", effort: "drive", priority: "calm", practical: "parking",
        family: true
    },
    {
        id: "praia-da-daniela",
        name: "Praia da Daniela",
        nickname: { en: "The Shallow One", pt: "A Rasinha" },
        type: { en: "Quiet Family Beach", pt: "Praia Sossegada de Família" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "About 2.5 km of sand facing the bay, with almost no waves and summer houses behind it. It ends in the Pontal, a sandbank next to the mangrove. First Blue Flag in summer 2026/27.",
            pt: "Uns 2,5 km de areia virada pra baía, quase sem onda e com casas de veraneio atrás. Termina no Pontal, um banco de areia ao lado do mangue. Ganhou a primeira Bandeira Azul no verão 2026/27."
        },
        waves: 1, crowds: 3, infrastructure: 2.5,
        water: { en: "Calm, warm and shallow. Strong currents at the Pontal", pt: "Calma, morna e rasa. Correnteza forte no Pontal" },
        bestFor: { en: "Small children, quiet days, long walks", pt: "Crianças pequenas, dias tranquilos, caminhadas" },
        notIdealFor: { en: "Surfers, nightlife", pt: "Surfistas, vida noturna" },
        parking: { en: "On the neighborhood streets", pt: "Nas ruas do bairro" },
        food: { en: "A few kiosks and small markets", pt: "Alguns quiosques e mercadinhos" },
        bestTime: { en: "Morning, or sunset at the Pontal", pt: "De manhã, ou pôr do sol no Pontal" },
        bestSeason: { en: "Summer", pt: "Verão" },
        proTip: {
            en: "Walk about 20 minutes to the Pontal for the sunset, but swim before you get there. Currents meet at the tip.",
            pt: "Caminhe uns 20 minutos até o Pontal pra ver o pôr do sol, mas tome banho antes de chegar lá. Na ponta as correntes se encontram."
        },
        access: { en: "Drive right up, about 10 min from Jurerê", pt: "Dá pra chegar de carro, a uns 10 min de Jurerê" },
        tags: ["family", "calm", "quiet", "Blue Flag", "sunset"],
        vibe: "family", effort: "drive", priority: "calm", practical: "surprise",
        family: true
    },
    {
        id: "praia-do-forte",
        name: "Praia do Forte",
        nickname: { en: "Below the Fortress", pt: "Ao Pé da Fortaleza" },
        type: { en: "Calm Water and a Fort", pt: "Mar Calmo e Fortaleza" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "A small, calm beach over the hill from Jurerê, right below the São José da Ponta Grossa fortress, begun in 1740. Swim, eat oysters with your feet in the sand, then climb up for the view.",
            pt: "Uma praia pequena e calma do outro lado do morro de Jurerê, bem embaixo da Fortaleza de São José da Ponta Grossa, de 1740. Dá pra nadar, comer ostra com o pé na areia e subir pra ver a vista."
        },
        waves: 1, crowds: 3, infrastructure: 3,
        water: { en: "Calm, warm and shallow", pt: "Calma, morna e rasa" },
        bestFor: { en: "Families, history, seafood lunches", pt: "Famílias, história, almoço de frutos do mar" },
        notIdealFor: { en: "Anyone arriving late on a summer Sunday", pt: "Quem chega tarde num domingo de verão" },
        parking: { en: "Few spaces. Arrive early in summer", pt: "Poucas vagas. Chegue cedo no verão" },
        food: { en: "Seafood restaurants on the beach", pt: "Restaurantes de frutos do mar na beira da praia" },
        bestTime: { en: "Morning, then the fortress", pt: "De manhã, depois a fortaleza" },
        bestSeason: { en: "Year-round", pt: "O ano todo" },
        proTip: {
            en: "The fortress is free on the last Sunday of the month from March to November. In low season, check hours on the UFSC site.",
            pt: "A fortaleza é de graça no último domingo do mês, de março a novembro. Fora da temporada, confira o horário no site da UFSC."
        },
        access: { en: "By car. The last stretch is steep and narrow", pt: "De carro. O último trecho é íngreme e estreito" },
        tags: ["history", "fort", "calm", "family", "seafood"],
        vibe: "hidden", effort: "drive", priority: "calm", practical: "surprise",
        family: true
    },
    {
        id: "canasvieiras",
        name: "Canasvieiras",
        nickname: { en: "Everything Within Walking Distance", pt: "Tudo a Pé" },
        type: { en: "Classic Summer Resort", pt: "Balneário Clássico" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "Calm, warm sea with hotels, ice cream shops and supermarkets a few steps from the sand. In January you'll hear plenty of Spanish. Pirate-themed boats leave the pier for Anhatomirim island and its fort.",
            pt: "Mar calmo e morno, com hotel, sorveteria e mercado a poucos passos da areia. Em janeiro se ouve muito espanhol. Do trapiche saem barcos de pirata pra Ilha de Anhatomirim e sua fortaleza."
        },
        waves: 1, crowds: 5, infrastructure: 5,
        water: { en: "Calm and warm, almost no waves", pt: "Calma e morna, quase sem onda" },
        bestFor: { en: "Families, trips without a car, boat rides", pt: "Famílias, viagem sem carro, passeio de barco" },
        notIdealFor: { en: "Surfers, anyone who wants quiet in January", pt: "Surfistas, quem quer sossego em janeiro" },
        parking: { en: "Hard in summer. Stay nearby and walk", pt: "Difícil no verão. Fique por perto e vá a pé" },
        food: { en: "Lots of restaurants, bars and ice cream", pt: "Muitos restaurantes, bares e sorveterias" },
        bestTime: { en: "Early morning, before the umbrellas", pt: "Cedinho, antes dos guarda-sóis" },
        bestSeason: { en: "December to March", pt: "De dezembro a março" },
        proTip: {
            en: "Calm water still needs attention. Drownings went up after the beach was widened in 2020, so keep kids within arm's reach.",
            pt: "Mar calmo também pede atenção. Os afogamentos aumentaram depois do alargamento de 2020, então fique grudado nas crianças."
        },
        access: { en: "Drive right up, about 27 km from downtown", pt: "Dá pra chegar de carro, a uns 27 km do centro" },
        tags: ["family", "calm", "boat", "shops", "town"],
        vibe: "family", effort: "drive", priority: "calm", practical: "infrastructure",
        family: true
    },
    {
        id: "lagoinha-do-norte",
        name: "Lagoinha do Norte",
        nickname: { en: "The Natural Pool", pt: "A Piscina do Norte" },
        type: { en: "Calm Family Beach", pt: "Praia Calma de Família" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "A short beach at the northern tip with calm water, shallow stretches and restaurants on the sand. A trail of about 3 km over Morro do Rapa links it to Praia Brava, with lookouts on the way.",
            pt: "Uma praia curtinha na ponta norte, com mar calmo, trechos rasos e restaurante na areia. Uma trilha de uns 3 km pelo Morro do Rapa liga até a Praia Brava, com mirantes no caminho."
        },
        waves: 1, crowds: 3.5, infrastructure: 3,
        water: { en: "Calm, warm, with shallow stretches", pt: "Calma, morna, com trechos rasos" },
        bestFor: { en: "Families, easy swimming, lunch by the sea", pt: "Famílias, banho tranquilo, almoço na beira" },
        notIdealFor: { en: "Surfers, nightlife", pt: "Surfistas, vida noturna" },
        parking: { en: "Contested in high season. Arrive early", pt: "Disputado na alta temporada. Chegue cedo" },
        food: { en: "Restaurants right on the beach", pt: "Restaurantes na beira da praia" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Summer for swimming. March has fewer people than January", pt: "Verão pra banho. Em março tem menos gente que em janeiro" },
        proTip: {
            en: "Start the Morro do Rapa trail on the Praia Brava side. You finish with a swim in calm water.",
            pt: "Comece a trilha do Morro do Rapa pelo lado da Praia Brava. Assim você termina com banho de mar calmo."
        },
        access: { en: "Drive right up", pt: "Dá pra chegar de carro" },
        tags: ["family", "calm", "hiking", "restaurants"],
        vibe: "family", effort: "drive", priority: "calm", practical: "surprise",
        family: true
    },
    {
        id: "praia-brava",
        name: "Praia Brava",
        nickname: { en: "Brava Means Fierce", pt: "Brava no Nome e no Mar" },
        type: { en: "Surf in the North", pt: "Surf no Norte" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "The exception in the calm north: a beach between green hills with strong waves and holes in the bottom. Stop at the free lookout at the top of the road before you drive down.",
            pt: "A exceção do norte calmo: uma praia entre morros verdes, com onda forte e buraco no fundo. Antes de descer, pare no mirante gratuito no alto da estrada."
        },
        waves: 4.5, crowds: 4, infrastructure: 4,
        water: { en: "Strong waves, currents and sudden holes", pt: "Ondas fortes, correntes e buracos" },
        bestFor: { en: "Surfers, bodyboarders, young groups", pt: "Surfistas, bodyboarders, turma jovem" },
        notIdealFor: { en: "Small children, weak swimmers", pt: "Crianças pequenas, quem não nada bem" },
        parking: { en: "Parking near the beach. The hill jams in summer", pt: "Estacionamento perto da praia. O morro trava no verão" },
        food: { en: "Bars and restaurants on the beach", pt: "Bares e restaurantes na beira da praia" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Year-round. Best with an east swell and west wind", pt: "O ano todo. Melhor com ondulação de leste e vento oeste" },
        proTip: {
            en: "Two trails leave from here: Morro do Rapa to Lagoinha do Norte (3 km) and Feiticeira to Ingleses (2 km).",
            pt: "Daqui saem duas trilhas: Morro do Rapa até a Lagoinha do Norte (3 km) e Feiticeira até os Ingleses (2 km)."
        },
        access: { en: "Drive over the hill from Ponta das Canas", pt: "De carro, pelo morro da Ponta das Canas" },
        tags: ["surf", "lookout", "hiking", "young crowd"],
        vibe: "surf", effort: "drive", priority: "waves", practical: "infrastructure",
        family: false
    },
    {
        id: "praia-dos-ingleses",
        name: "Praia dos Ingleses",
        nickname: { en: "The Busy North", pt: "O Norte Agitado" },
        type: { en: "Big Beach Town", pt: "Bairro Grande de Praia" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "A full beach town, with buffets, ice cream queues and dunes at the end. The right side has almost no waves and the left side has surf, so pick your corner. The name is said to come from an English ship that sank here.",
            pt: "Um bairro inteiro de praia, com buffet, fila de sorvete e dunas no fim. O canto direito quase não tem onda e o esquerdo tem surf, então escolha o seu. Dizem que o nome vem de um navio inglês que afundou aqui."
        },
        waves: 2.5, crowds: 5, infrastructure: 5,
        water: { en: "Warm. Calm on the right, stronger on the left", pt: "Morna. Calma no canto direito, mais forte no esquerdo" },
        bestFor: { en: "Families in the right corner, groups, sandboarding", pt: "Famílias no canto direito, grupos, sandboard" },
        notIdealFor: { en: "Anyone who wants space in January", pt: "Quem quer espaço em janeiro" },
        parking: { en: "Difficult in summer", pt: "Difícil no verão" },
        food: { en: "Seafood, buffets and a famous ice cream shop, Monte Pelmo", pt: "Frutos do mar, buffets e a sorveteria Monte Pelmo, famosa" },
        bestTime: { en: "Morning, or late afternoon on the dunes", pt: "De manhã, ou fim de tarde nas dunas" },
        bestSeason: { en: "December to March", pt: "De dezembro a março" },
        proTip: {
            en: "With kids, stay in the right corner near a lifeguard. This beach led the city in rescue calls in 2024.",
            pt: "Com criança, fique no canto direito e perto do guarda-vidas. Em 2024 foi a praia da cidade com mais ocorrências no mar."
        },
        access: { en: "Drive right up, about 35 km from downtown", pt: "Dá pra chegar de carro, a uns 35 km do centro" },
        tags: ["family", "dunes", "sandboarding", "shops", "town"],
        vibe: "family", effort: "drive", priority: "restaurants", practical: "infrastructure",
        family: true
    },
    {
        id: "praia-do-santinho",
        name: "Praia do Santinho",
        nickname: { en: "Rock Art Beach", pt: "A Praia das Inscrições" },
        type: { en: "Surf and Archaeology", pt: "Surf e Arqueologia" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "Open sea with good surf, and on the rocks at the right end, carvings left thousands of years ago by the island's first peoples. Visiting them is free, with signs to help you spot each one.",
            pt: "Mar aberto, bom de surf, e no costão direito gravuras feitas há milhares de anos pelos primeiros povos da ilha. A visita é gratuita e tem placas pra ajudar a achar cada desenho."
        },
        waves: 4, crowds: 3, infrastructure: 3,
        water: { en: "Open sea with strong waves", pt: "Mar aberto com ondas fortes" },
        bestFor: { en: "Surfers, hikers, archaeology fans", pt: "Surfistas, trilheiros, quem curte arqueologia" },
        notIdealFor: { en: "Small children in the water", pt: "Banho com criança pequena" },
        parking: { en: "Near the beach. Arrive early in summer", pt: "Perto da praia. Chegue cedo no verão" },
        food: { en: "A few options here, many more in Ingleses", pt: "Algumas opções aqui, muito mais nos Ingleses" },
        bestTime: { en: "Morning", pt: "De manhã" },
        bestSeason: { en: "Year-round", pt: "O ano todo" },
        proTip: {
            en: "After the carvings, keep going on the Morro das Aranhas trail. At the top you see Santinho, Ingleses and Moçambique.",
            pt: "Depois das inscrições, siga pela trilha do Morro das Aranhas. Lá de cima dá pra ver Santinho, Ingleses e Moçambique."
        },
        access: { en: "Drive right up, or walk 25 to 30 min over the dunes from Ingleses", pt: "Dá pra chegar de carro, ou a pé pelas dunas dos Ingleses em 25 a 30 min" },
        tags: ["surf", "archaeology", "rock art", "history", "hiking"],
        vibe: "surf", effort: "drive", priority: "waves", practical: "surprise",
        family: false
    },

    // LAGOON AND NORTH BAY
    {
        id: "lagoa-da-conceicao",
        name: "Lagoa da Conceição",
        nickname: { en: "The Island's Living Room", pt: "A Sala de Estar da Ilha" },
        type: { en: "Wind Sports and Dinner", pt: "Vela, SUP e Jantar" },
        region: { en: "Lagoon", pt: "Lagoa" },
        description: {
            en: "When it blows, the lagoon fills with kites and windsurfers. When it doesn't, people paddle. Schools and rentals line Avenida das Rendeiras, with lessons for beginners and dozens of restaurants for afterwards.",
            pt: "Quando venta, a lagoa enche de kite e windsurf. Quando não venta, o pessoal rema de SUP. As escolas e os aluguéis ficam na Avenida das Rendeiras, com aula pra iniciante e dezenas de restaurantes pra depois."
        },
        waves: 1, crowds: 4, infrastructure: 5,
        water: { en: "Flat and brackish. Some spots are often unfit for swimming", pt: "Parada e salobra. Alguns pontos costumam ficar impróprios pra banho" },
        bestFor: { en: "Windsurf, kitesurf, SUP, eating out", pt: "Windsurf, kitesurf, SUP, sair pra comer" },
        notIdealFor: { en: "A classic beach day", pt: "Um dia clássico de praia" },
        parking: { en: "Difficult in summer, and the hill road jams", pt: "Difícil no verão, e o morro da Lagoa trava" },
        food: { en: "Excellent, from seafood to pizza and brunch", pt: "Excelente, de frutos do mar a pizza e brunch" },
        bestTime: { en: "Morning for SUP, afternoon for wind, night for dinner", pt: "Manhã pro SUP, tarde pro vento, noite pro jantar" },
        bestSeason: { en: "Year-round", pt: "O ano todo" },
        proTip: {
            en: "Water quality changes from one spot to the next. Check the official bulletin before you swim, especially after rain.",
            pt: "A qualidade da água muda de um ponto pro outro. Veja o boletim oficial antes de entrar, principalmente depois de chuva."
        },
        access: { en: "Drive, but leave time for traffic", pt: "De carro, mas conte com o trânsito" },
        tags: ["SUP", "kitesurf", "windsurf", "dining", "nightlife"],
        vibe: "relaxation", effort: "drive", priority: "restaurants", practical: "infrastructure",
        family: false
    },
    {
        id: "santo-antonio-de-lisboa",
        name: "Santo Antônio de Lisboa",
        nickname: { en: "Sunset Village", pt: "A Vila do Pôr do Sol" },
        type: { en: "Azorean Village", pt: "Vila Açoriana" },
        region: { en: "North Bay", pt: "Baía Norte" },
        description: {
            en: "People come here to watch the sun go down over the bay with a plate of oysters in front of them. Before that, wander the old streets around the church, built between 1750 and 1756.",
            pt: "Aqui o programa é ver o sol se pôr na baía com um prato de ostras na mesa. Antes disso, passeie pelas ruas antigas em volta da igreja, construída entre 1750 e 1756."
        },
        waves: 1, crowds: 3, infrastructure: 4,
        water: { en: "Calm bay. Most people come for the view", pt: "Baía calma. A maioria vem pela vista" },
        bestFor: { en: "Sunset, seafood, couples", pt: "Pôr do sol, frutos do mar, casais" },
        notIdealFor: { en: "A classic beach day", pt: "Um dia clássico de praia" },
        parking: { en: "On the street. Tight on weekends", pt: "Na rua. Apertado no fim de semana" },
        food: { en: "Excellent seafood along the waterfront", pt: "Ótimos frutos do mar na beira da baía" },
        bestTime: { en: "From about 5pm until dark", pt: "Das 17h até escurecer" },
        bestSeason: { en: "Year-round", pt: "O ano todo" },
        proTip: {
            en: "Get a waterfront table at least an hour before sunset. On clear weekends they go fast.",
            pt: "Pegue uma mesa na beira d'água pelo menos uma hora antes do pôr do sol. Em fim de semana de céu limpo acaba rápido."
        },
        access: { en: "Drive right up", pt: "Dá pra chegar de carro" },
        tags: ["sunset", "gastronomy", "romantic", "history", "Azorean"],
        vibe: "relaxation", effort: "drive", priority: "sunset", practical: "infrastructure",
        family: false
    },
    {
        id: "sambaqui",
        name: "Sambaqui",
        nickname: { en: "One Village Further", pt: "Uma Vila Adiante" },
        type: { en: "Bayside Fishing Village", pt: "Vila de Pescadores na Baía" },
        region: { en: "North Bay", pt: "Baía Norte" },
        description: {
            en: "It's just past Santo Antônio and slower still. The bay water is shallow, there are seafood bars, and you can watch the sunset from a small park on the point. The name means shell mound, a trace of the first islanders.",
            pt: "Fica logo depois de Santo Antônio, e é mais devagar ainda. A água da baía é rasa, tem bares de frutos do mar e um parque na ponta pra ver o pôr do sol. O nome quer dizer monte de conchas, marca dos primeiros moradores."
        },
        waves: 1, crowds: 2, infrastructure: 3,
        water: { en: "Calm and shallow, with some mud and algae", pt: "Calma e rasa, com um pouco de lodo e algas" },
        bestFor: { en: "Sunset, seafood, small children paddling", pt: "Pôr do sol, frutos do mar, criança brincando na beira" },
        notIdealFor: { en: "Anyone who wants waves or clear water", pt: "Quem quer onda ou água transparente" },
        parking: { en: "Along the road. Arrive early on sunny days", pt: "Ao longo da rua. Chegue cedo em dia de sol" },
        food: { en: "Seafood bars on the waterfront, with local oysters", pt: "Bares de frutos do mar na orla, com ostra local" },
        bestTime: { en: "Late afternoon", pt: "Fim de tarde" },
        bestSeason: { en: "Year-round", pt: "O ano todo" },
        proTip: {
            en: "Walk out to the park at Ponta do Sambaqui before sunset. On a clear day you can see the Hercílio Luz bridge.",
            pt: "Vá até o parque da Ponta do Sambaqui antes do pôr do sol. Em dia limpo dá pra ver a Ponte Hercílio Luz."
        },
        access: { en: "Drive right up, 17 to 20 km from downtown", pt: "Dá pra chegar de carro, a 17 ou 20 km do centro" },
        tags: ["sunset", "seafood", "quiet", "village", "calm"],
        vibe: "relaxation", effort: "drive", priority: "sunset", practical: "surprise",
        family: true
    }
];
