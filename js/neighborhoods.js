// Neighborhood data for "Where to Stay" quiz
// Prices are rough guides, checked in December 2026. New Year and Carnival cost more.
const neighborhoods = [
    // NORTH
    {
        id: "jurere-internacional",
        name: "Jurerê Internacional",
        nickname: { en: "Brazilian Miami", pt: "Miami Brasileira" },
        type: { en: "Beach Clubs and Big Houses", pt: "Beach Clubs e Casarões" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "The streets are wide, the big houses have no walls and the sea is calm. In summer the beach clubs take over: places like P12 bring in big-name DJs and the party starts in the afternoon. Off season it's almost silent.",
            pt: "As ruas são largas, os casarões não têm muro e o mar é calminho. No verão quem manda são os beach clubs: casas como o P12 trazem DJ famoso e a festa começa de tarde. Fora de temporada fica quase em silêncio."
        },
        bestFor: {
            en: "People who came to party, groups of friends, couples who want comfort by the sea",
            pt: "Quem veio pra festa, grupos de amigos, casais que querem conforto perto do mar"
        },
        notIdealFor: {
            en: "Tight budgets, surfers, anyone looking for old fishing village Floripa",
            pt: "Quem tá com o orçamento apertado, surfistas, quem procura a Floripa de vila de pescador"
        },
        shortTermLow: { en: "R$350 to 1,000 a night", pt: "R$ 350 a 1.000 por noite" },
        shortTermHigh: { en: "R$900 to 3,000 a night", pt: "R$ 900 a 3.000 por noite" },
        longTerm: { en: "R$6,000 to 20,000 a month", pt: "R$ 6.000 a 20.000 por mês" },
        nearbyBeaches: ["Jurerê", "Praia do Forte", "Daniela"],
        proTip: {
            en: "P12 tickets start around R$150 and climb fast on big nights. For oysters, Puro Oyster Bar came 50th in Exame's 2026 list of Brazil's best restaurants.",
            pt: "Ingresso do P12 começa perto de R$ 150 e sobe rápido em noite grande. Pra ostra, o Puro Oyster Bar ficou em 50º na lista 2026 da Exame."
        },
        tags: ["luxury", "party", "beach clubs", "calm waters", "nightlife"],
        personality: "Beach Scene Star",
        trips: ["party", "beach"],
        nights: ["lively", "beach"],
        tripType: "party", budget: ["midrange", "luxury"], scene: "social", priority: "nightlife"
    },
    {
        id: "jurere-tradicional",
        name: "Jurerê Tradicional",
        nickname: { en: "The Original Jurerê", pt: "O Jurerê Original" },
        type: { en: "Calm Family Beach", pt: "Praia Calma de Família" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "It shares a beach with Internacional but skips the show. The sea is calm and shallow, and you stay in a simple guesthouse or a beach house. Oscar Niemeyer drew the original plan in 1958, with green lanes just for walking.",
            pt: "Divide a praia com o Internacional, mas sem a ostentação. O mar é calmo e raso, e a hospedagem é em pousada simples ou casa de praia. O Niemeyer desenhou o plano original em 1958, com alamedas só pra pedestre."
        },
        bestFor: {
            en: "Families with kids, couples who like it quiet, first visits to Floripa",
            pt: "Famílias com crianças, casais que gostam de sossego, primeira vez em Floripa"
        },
        notIdealFor: {
            en: "Surfers, night owls",
            pt: "Surfistas, quem quer balada na porta"
        },
        shortTermLow: { en: "R$250 to 500 a night", pt: "R$ 250 a 500 por noite" },
        shortTermHigh: { en: "R$500 to 1,100 a night", pt: "R$ 500 a 1.100 por noite" },
        longTerm: { en: "R$3,500 to 8,000 a month", pt: "R$ 3.500 a 8.000 por mês" },
        nearbyBeaches: ["Jurerê", "Praia do Forte", "Canasvieiras"],
        proTip: {
            en: "Walk to the sea along the alamedas, away from the cars. The São José da Ponta Grossa fort is past Internacional, on the way to Praia do Forte.",
            pt: "Vá pro mar pelas alamedas, longe dos carros. A Fortaleza de São José da Ponta Grossa fica depois do Internacional, a caminho da Praia do Forte."
        },
        tags: ["family", "calm waters", "quiet", "walkable"],
        personality: "Smart Beach Lover",
        trips: ["beach", "family"],
        nights: ["quiet", "beach"],
        tripType: "family", budget: ["midrange"], scene: "families", priority: "beach"
    },
    {
        id: "canasvieiras",
        name: "Canasvieiras",
        nickname: { en: "Little Argentina", pt: "Pedacinho da Argentina" },
        type: { en: "Beach Town with Everything", pt: "Praia com Tudo Perto" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "You can walk to everything here, from the pharmacy to dinner, and the sea is warm and calm. Argentines have been coming since the 1960s, so in summer the street speaks portuñol. January is packed.",
            pt: "Dá pra fazer tudo a pé, da farmácia ao jantar, e o mar é quentinho e calmo. Os argentinos vêm desde os anos 60, então no verão a rua fala portunhol. Em janeiro lota."
        },
        bestFor: {
            en: "Families with small kids, travelers without a car, Spanish speakers, smaller budgets",
            pt: "Famílias com criança pequena, quem tá sem carro, quem fala espanhol, quem quer gastar menos"
        },
        notIdealFor: {
            en: "Surfers, anyone who wants an empty beach in January",
            pt: "Surfistas, quem quer praia vazia em janeiro"
        },
        shortTermLow: { en: "R$110 to 300 a night", pt: "R$ 110 a 300 por noite" },
        shortTermHigh: { en: "R$300 to 700 a night", pt: "R$ 300 a 700 por noite" },
        longTerm: { en: "R$2,500 to 4,500 a month", pt: "R$ 2.500 a 4.500 por mês" },
        nearbyBeaches: ["Canasvieiras", "Jurerê", "Cachoeira do Bom Jesus"],
        proTip: {
            en: "If you don't have a car, stay near the TICAN bus terminal, the hub for buses in the north. If someone gets sick, UPA Norte is the public urgent care for this side of the island.",
            pt: "Se estiver sem carro, fique perto do TICAN, o terminal de ônibus do norte. Se alguém passar mal, a UPA Norte é o pronto atendimento público da região."
        },
        tags: ["infrastructure", "family", "budget", "international", "calm waters"],
        personality: "Practical Explorer",
        trips: ["beach", "family"],
        nights: ["lively", "central", "beach"],
        tripType: "family", budget: ["budget", "midrange"], scene: "families", priority: "central"
    },
    {
        id: "ingleses",
        name: "Ingleses",
        nickname: { en: "The Beach That Became a City", pt: "A Praia que Virou Cidade" },
        type: { en: "Big Beach Neighborhood", pt: "Bairrão de Praia" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "The beach is almost 5 km long and over 46,000 people live here, so it stays busy after summer. The south end is calmer and leads to the dunes, where you can sandboard. The north end gets stronger waves.",
            pt: "A praia tem quase 5 km e o bairro, mais de 46 mil moradores, então não para quando o verão acaba. O canto sul é mais calmo e dá nas dunas, boas pra sandboard. O norte pega onda mais forte."
        },
        bestFor: {
            en: "Families, long stays, anyone who wants a beach without paying Jurerê prices",
            pt: "Famílias, estadias longas, quem quer praia sem pagar preço de Jurerê"
        },
        notIdealFor: {
            en: "Quiet village seekers, people who need to be in Centro every day (it's about 30 km)",
            pt: "Quem procura vila sossegada, quem precisa ir ao Centro todo dia (são uns 30 km)"
        },
        shortTermLow: { en: "R$80 to 300 a night", pt: "R$ 80 a 300 por noite" },
        shortTermHigh: { en: "R$350 to 700 a night", pt: "R$ 350 a 700 por noite" },
        longTerm: { en: "R$2,000 to 4,000 a month", pt: "R$ 2.000 a 4.000 por mês" },
        nearbyBeaches: ["Ingleses", "Santinho", "Moçambique"],
        proTip: {
            en: "Rent per square meter here runs below the city average. With kids, Costa Norte Ingleses has an indoor pool for rainy days.",
            pt: "O aluguel por metro quadrado aqui fica abaixo da média da cidade. Com criança, o Costa Norte Ingleses tem piscina coberta pros dias de chuva."
        },
        tags: ["affordable", "infrastructure", "family", "budget", "long-term", "urban"],
        personality: "Value Seeker",
        trips: ["beach", "family"],
        nights: ["central", "beach"],
        tripType: "family", budget: ["budget", "midrange"], scene: "families", priority: "beach"
    },
    {
        id: "santinho",
        name: "Santinho",
        nickname: { en: "Resort and Rock Carvings", pt: "Resort e Arte na Pedra" },
        type: { en: "Resort Beach with Surf", pt: "Praia de Resort e Surf" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "It's open sea, with dunes and native forest behind. The Costão do Santinho resort takes up the south end (11 pools, all meals included), and out on the rocks there are carvings more than 5,000 years old.",
            pt: "É mar aberto, com duna e mata nativa atrás. O resort Costão do Santinho ocupa o canto sul (11 piscinas, comida incluída), e nas pedras ali do lado tem inscrições rupestres de mais de 5 mil anos."
        },
        bestFor: {
            en: "Families who want a resort, surfers, people who like trails and history",
            pt: "Famílias que querem resort, surfistas, quem gosta de trilha e história"
        },
        notIdealFor: {
            en: "Small kids in the sea (it's rough), nightlife, people without a car",
            pt: "Criança pequena no mar (é bravo), vida noturna, quem tá sem carro"
        },
        shortTermLow: { en: "Resort from about R$1,500 a night for two, all-inclusive. Guesthouses cost far less", pt: "Resort a partir de uns R$ 1.500 por noite o casal, tudo incluído. Pousada sai bem menos" },
        shortTermHigh: { en: "Resort from about R$2,500 a night for two, over R$3,000 at New Year", pt: "Resort a partir de uns R$ 2.500 por noite o casal, mais de R$ 3.000 no Réveillon" },
        longTerm: { en: "R$2,500 to 5,000 a month", pt: "R$ 2.500 a 5.000 por mês" },
        nearbyBeaches: ["Santinho", "Moçambique", "Ingleses"],
        proTip: {
            en: "The rock carvings are free to visit, even if you're not a resort guest. For supermarkets and more restaurants, Ingleses is 5 minutes away by car.",
            pt: "Ver as inscrições nas pedras é de graça, mesmo sem ser hóspede do resort. Pra mercado e mais restaurante, Ingleses fica a 5 minutos de carro."
        },
        tags: ["resort", "all-inclusive", "nature", "archaeology", "family", "surf"],
        personality: "Resort Retreater",
        trips: ["beach", "family", "surf"],
        nights: ["quiet", "beach"],
        tripType: "beach", budget: ["midrange", "luxury"], scene: "families", priority: "beach"
    },
    {
        id: "praia-brava",
        name: "Praia Brava",
        nickname: { en: "Surf Up North", pt: "O Surf do Norte" },
        type: { en: "Upscale Surf Beach", pt: "Praia de Surf Mais Chique" },
        region: { en: "North", pt: "Norte" },
        description: {
            en: "You come in over a hill, and the lookout at the top shows you the whole beach: strong waves between green hills, with apartment buildings close to the sand. In summer it fills up with surfers and young people.",
            pt: "Você chega por cima do morro, e o mirante lá no alto já mostra a praia inteira: onda forte entre morros verdes e prédio perto da areia. No verão enche de surfista e gente nova."
        },
        bestFor: {
            en: "Surfers, couples, groups of friends with a car, people who want to try paragliding",
            pt: "Surfistas, casais, grupos de amigos com carro, quem quer voar de parapente"
        },
        notIdealFor: {
            en: "Small kids (the sea is rough), tight budgets, anyone without a car",
            pt: "Criança pequena (o mar é bravo), orçamento apertado, quem tá sem carro"
        },
        shortTermLow: { en: "R$250 to 500 a night", pt: "R$ 250 a 500 por noite" },
        shortTermHigh: { en: "R$600 to 1,500 a night", pt: "R$ 600 a 1.500 por noite" },
        longTerm: { en: "R$3,500 to 12,000 a month", pt: "R$ 3.500 a 12.000 por mês" },
        nearbyBeaches: ["Praia Brava", "Lagoinha do Norte", "Ponta das Canas"],
        proTip: {
            en: "In summer the road back over the hill jams at the end of the day, so leave early or stay for dinner. The best waves come in winter.",
            pt: "No verão a volta pelo morro trava no fim do dia: saia cedo ou fique pra jantar. As melhores ondas vêm no inverno."
        },
        tags: ["surf", "upscale", "views", "paragliding", "young adults"],
        personality: "Wave Chaser",
        trips: ["surf", "beach"],
        nights: ["quiet", "beach"],
        tripType: "surf", budget: ["midrange", "luxury"], scene: "social", priority: "beach"
    },

    // EAST
    {
        id: "lagoa-da-conceicao",
        name: "Lagoa da Conceição",
        nickname: { en: "The Island's Meeting Point", pt: "O Ponto de Encontro da Ilha" },
        type: { en: "Bars, Laptops and Surf Nearby", pt: "Bar, Notebook e Surf Perto" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "At night people head to the Centrinho for bars, sushi and live music. By day it's people on laptops and a lagoon full of sails. Joaquina and Praia Mole are about 3 km away.",
            pt: "De noite todo mundo vai pro Centrinho, que tem bar, sushi e música ao vivo. De dia é gente de notebook e a lagoa cheia de vela. Joaquina e Praia Mole ficam a uns 3 km."
        },
        bestFor: {
            en: "Digital nomads, surfers, solo travelers, people who like going out on foot at night",
            pt: "Nômades digitais, surfistas, quem viaja sozinho, quem gosta de sair a pé de noite"
        },
        notIdealFor: {
            en: "Light sleepers, anyone who wants the ocean at the door",
            pt: "Quem tem sono leve, quem quer o mar na porta"
        },
        shortTermLow: { en: "R$100 to 400 a night", pt: "R$ 100 a 400 por noite" },
        shortTermHigh: { en: "R$250 to 1,000 a night", pt: "R$ 250 a 1.000 por noite" },
        longTerm: { en: "R$3,500 to 7,500 a month", pt: "R$ 3.500 a 7.500 por mês" },
        nearbyBeaches: ["Praia Mole", "Joaquina", "Galheta"],
        proTip: {
            en: "The new bridge opened in 2025 and helped a little, but summer weekends still jam. Go to the beach before 9 am or leave the car at home.",
            pt: "A ponte nova abriu em 2025 e ajudou um pouco, mas fim de semana de verão ainda trava. Vá pra praia antes das 9h ou deixe o carro em casa."
        },
        coworking: { en: "Casa Maré, a coliving with coworking. Ask about day passes first", pt: "Casa Maré, coliving com coworking. Pergunte antes se tem diária avulsa" },
        internet: { en: "Ask your host for a speed test before you book", pt: "Peça um teste de velocidade pro anfitrião antes de fechar" },
        tags: ["digital nomad", "nightlife", "bohemian", "coworking", "water sports", "surf"],
        personality: "Digital Nomad Pioneer",
        trips: ["remote", "party", "surf"],
        nights: ["lively", "central"],
        tripType: "remote", budget: ["budget", "midrange", "luxury"], scene: "social", priority: "nightlife"
    },
    {
        id: "barra-da-lagoa",
        name: "Barra da Lagoa",
        nickname: { en: "Learn to Surf Here", pt: "Aqui se Aprende a Surfar" },
        type: { en: "Fishing Village with Surf Schools", pt: "Vila de Pescador com Escola de Surf" },
        region: { en: "East", pt: "Leste" },
        description: {
            en: "Here the lagoon meets the sea through a channel full of fishing boats. The waves are gentle, which is why there are so many surf schools. You'll also find hostels, colivings and Projeto Tamar, with its sea turtles.",
            pt: "Aqui a lagoa encontra o mar por um canal cheio de barco de pesca. A onda é mansa, por isso tem tanta escolinha de surf. Tem hostel, coliving e o Projeto Tamar, com as tartarugas."
        },
        bestFor: {
            en: "Beginner surfers, solo travelers, families, remote workers who like a small place",
            pt: "Surfistas iniciantes, quem viaja sozinho, famílias, quem trabalha remoto e gosta de lugar pequeno"
        },
        notIdealFor: {
            en: "Nightlife (that's in Lagoa), experienced surfers after big waves",
            pt: "Quem quer balada (fica na Lagoa), surfista experiente atrás de onda grande"
        },
        shortTermLow: { en: "R$110 to 350 a night", pt: "R$ 110 a 350 por noite" },
        shortTermHigh: { en: "R$250 to 700 a night", pt: "R$ 250 a 700 por noite" },
        longTerm: { en: "R$2,500 to 5,000 a month", pt: "R$ 2.500 a 5.000 por mês" },
        nearbyBeaches: ["Barra da Lagoa", "Prainha", "Moçambique"],
        proTip: {
            en: "Sea Wolf has a hostel and surf lessons in the village. Check Tamar's opening days before you go, because they change with the season.",
            pt: "O Sea Wolf tem hostel e aula de surf na vila. Confira os dias do Tamar antes de ir, porque mudam conforme a época."
        },
        coworking: { en: "Nômades Adventure Hostel & Coworking", pt: "Nômades Adventure Hostel & Coworking" },
        internet: { en: "Ask your host for a speed test before you book", pt: "Peça um teste de velocidade pro anfitrião antes de fechar" },
        tags: ["surf", "beginner friendly", "fishing village", "turtles", "budget", "family"],
        personality: "Surf Village Seeker",
        trips: ["surf", "beach", "family", "remote"],
        nights: ["quiet", "beach"],
        tripType: "surf", budget: ["budget", "midrange"], scene: "solo", priority: "beach"
    },

    // SOUTH
    {
        id: "campeche",
        name: "Campeche",
        nickname: { en: "Surf Before Work", pt: "Surf Antes do Trabalho" },
        type: { en: "Laid-back Surf Neighborhood", pt: "Bairro de Surf Tranquilo" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "31,000 people live here, and Avenida Pequeno Príncipe has a bike lane and shops from end to end. The beach is long and the waves are good. The airport is about 10 km away.",
            pt: "Moram aqui 31 mil pessoas, e a Avenida Pequeno Príncipe tem ciclovia e comércio de ponta a ponta. A praia é comprida e a onda é boa. O aeroporto fica a uns 10 km."
        },
        bestFor: {
            en: "Surfers, remote workers who want calm, stays of a month or more",
            pt: "Surfistas, quem trabalha remoto e quer calma, estadias de um mês ou mais"
        },
        notIdealFor: {
            en: "Kids in the sea (it gets deep fast), nightlife",
            pt: "Criança no mar (afunda rápido), quem quer balada"
        },
        shortTermLow: { en: "R$150 to 400 a night", pt: "R$ 150 a 400 por noite" },
        shortTermHigh: { en: "R$350 to 800 a night", pt: "R$ 350 a 800 por noite" },
        longTerm: { en: "R$3,500 to 7,000 a month", pt: "R$ 3.500 a 7.000 por mês" },
        nearbyBeaches: ["Campeche", "Morro das Pedras", "Joaquina"],
        proTip: {
            en: "From July to November, keep an eye on the sea: southern right whales pass by with their calves. Morro das Pedras is a good place to look.",
            pt: "De julho a novembro, fique de olho no mar: a baleia-franca passa por aqui com filhote. O Morro das Pedras é um bom lugar pra procurar."
        },
        coworking: { en: "Mahalo Coworking, with day passes", pt: "Mahalo Coworking, com diária avulsa" },
        internet: { en: "Ask your host for a speed test before you book", pt: "Peça um teste de velocidade pro anfitrião antes de fechar" },
        tags: ["surf", "digital nomad", "whales", "airport proximity", "quiet"],
        personality: "Surf & Work Seeker",
        trips: ["surf", "remote", "beach"],
        nights: ["quiet", "beach"],
        tripType: "remote", budget: ["budget", "midrange"], scene: "solo", priority: "quiet"
    },
    {
        id: "armacao",
        name: "Armação",
        nickname: { en: "Boats to Ilha do Campeche", pt: "O Porto da Ilha do Campeche" },
        type: { en: "Historic Fishing Village", pt: "Vila de Pescadores Histórica" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "A fishing village with a church from 1772, from the whaling days. The south corner has calm, shallow sea; the north gets waves. Boats to Ilha do Campeche leave from here, and Matadeiro is a short walk.",
            pt: "Vila de pescador com igreja de 1772, do tempo da caça à baleia. O canto sul tem mar calmo e raso; o norte pega onda. Daqui sai o barco pra Ilha do Campeche, e o Matadeiro é logo ali a pé."
        },
        bestFor: {
            en: "Hikers, families who stay in the south corner, surfers, people who like a village pace",
            pt: "Trilheiros, famílias que ficam no canto sul, surfistas, quem gosta de ritmo de vila"
        },
        notIdealFor: {
            en: "Nightlife, anyone who needs a big supermarket or a bank next door",
            pt: "Vida noturna, quem precisa de mercado grande ou banco do lado"
        },
        shortTermLow: { en: "R$200 to 450 a night", pt: "R$ 200 a 450 por noite" },
        shortTermHigh: { en: "R$400 to 900 a night", pt: "R$ 400 a 900 por noite" },
        longTerm: { en: "Few options, mostly seasonal rentals", pt: "Poucas opções, quase tudo aluguel de temporada" },
        nearbyBeaches: ["Armação", "Matadeiro", "Lagoinha do Leste"],
        proTip: {
            en: "Ilha do Campeche takes only 800 people a day. Book the boat early, get the city's online permit and set aside R$35 for the entry fee.",
            pt: "A Ilha do Campeche só recebe 800 pessoas por dia. Reserve o barco cedo, emita o bilhete no site da Prefeitura e separe R$ 35 pra taxa."
        },
        tags: ["historic", "trails", "nature", "family", "surf", "photography"],
        personality: "Trail Explorer",
        trips: ["beach", "family", "surf"],
        nights: ["quiet", "beach"],
        tripType: "beach", budget: ["midrange"], scene: "couples", priority: "quiet"
    },
    {
        id: "pantano-do-sul",
        name: "Pântano do Sul",
        nickname: { en: "Fried Fish, Feet in the Sand", pt: "Peixe Frito e Pé na Areia" },
        type: { en: "Working Fishing Village", pt: "Vila de Pescador na Ativa" },
        region: { en: "South", pt: "Sul" },
        description: {
            en: "Fishing boats still sit on the sand and the local accent is strong. Bar do Arante opened in 1958, and its walls are covered in notes from visitors, a habit campers started in the 1970s.",
            pt: "Ainda tem barco de pesca na areia, e o sotaque é manezinho. O Bar do Arante abriu em 1958 e tem as paredes cobertas de bilhetinhos, mania que começou com os campistas nos anos 70."
        },
        bestFor: {
            en: "Seafood lovers, hikers, couples and families who want peace and quiet",
            pt: "Quem ama frutos do mar, trilheiros, casais e famílias que querem sossego"
        },
        notIdealFor: {
            en: "Nightlife, people without a car, anyone in a hurry (it's far from everything)",
            pt: "Vida noturna, quem tá sem carro, quem tem pressa (é longe de tudo)"
        },
        shortTermLow: { en: "R$200 to 400 a night", pt: "R$ 200 a 400 por noite" },
        shortTermHigh: { en: "R$400 to 700 a night", pt: "R$ 400 a 700 por noite" },
        longTerm: { en: "R$3,000 to 5,500 a month", pt: "R$ 3.000 a 5.500 por mês" },
        nearbyBeaches: ["Pântano do Sul", "Açores", "Lagoinha do Leste"],
        proTip: {
            en: "The shortest trail to Lagoinha do Leste starts here: just over 2 km, steep, 1 to 1.5 hours each way. Then have fish with pirão at Arante.",
            pt: "A trilha mais curta pra Lagoinha do Leste sai daqui: pouco mais de 2 km, íngreme, 1h a 1h30 só de ida. Na volta, peixe com pirão no Arante."
        },
        tags: ["seafood", "fishing village", "cultural", "trails", "family"],
        personality: "Culture & Cuisine Seeker",
        trips: ["beach", "family"],
        nights: ["quiet", "beach"],
        tripType: "beach", budget: ["midrange"], scene: "couples", priority: "quiet"
    },
    {
        id: "ribeirao-da-ilha",
        name: "Ribeirão da Ilha",
        nickname: { en: "Oyster Village", pt: "Terra da Ostra" },
        type: { en: "Azorean Village for a Long Lunch", pt: "Vila Açoriana pra Almoçar sem Pressa" },
        region: { en: "South Bay", pt: "Baía Sul" },
        description: {
            en: "The houses are Azorean and colorful, the little square has a church, and the restaurants sit right over the water. Floripa grows about 90% of Brazil's oysters, and most of the city's come from here. Lunch can easily last until sunset.",
            pt: "As casinhas são açorianas e coloridas, a pracinha tem igreja e os restaurantes ficam em cima da água. Floripa cria cerca de 90% das ostras do Brasil, e a maior parte sai daqui. O almoço vai fácil até o pôr do sol."
        },
        bestFor: {
            en: "Oyster lovers, couples, people who like old towns and slow afternoons",
            pt: "Quem ama ostra, casais, quem gosta de cidade antiga e tarde sem pressa"
        },
        notIdealFor: {
            en: "Beach holidays (the bay isn't great for swimming), nightlife, people without a car",
            pt: "Férias de praia (a baía não é boa pra banho), vida noturna, quem tá sem carro"
        },
        shortTermLow: { en: "Few guesthouses, R$250 to 500 a night", pt: "Poucas pousadas, R$ 250 a 500 por noite" },
        shortTermHigh: { en: "Few guesthouses, R$350 to 700 a night", pt: "Poucas pousadas, R$ 350 a 700 por noite" },
        longTerm: { en: "Few options, around R$2,500 to 4,500 a month", pt: "Poucas opções, uns R$ 2.500 a 4.500 por mês" },
        nearbyBeaches: ["Praia do Ribeirão", "Naufragados"],
        proTip: {
            en: "2026 was rough: some farms lost up to 90% of their oysters. Call Ostradamus, open since 1998, before you go. October's Fenaostra is in Centro, not here.",
            pt: "2026 foi difícil: teve fazenda que perdeu até 90% das ostras. Ligue pro Ostradamus, aberto desde 1998, antes de ir. A Fenaostra, em outubro, é no Centro."
        },
        tags: ["gastronomy", "oysters", "historic", "sunset", "Azorean"],
        personality: "Gastronomy Pilgrim",
        trips: [],
        nights: ["quiet"],
        tripType: null, budget: ["midrange"], scene: "couples", priority: "quiet"
    },

    // CENTER
    {
        id: "centro",
        name: "Centro",
        nickname: { en: "Where the Buses Meet", pt: "Onde os Ônibus se Encontram" },
        type: { en: "City Center", pt: "Centro da Cidade" },
        region: { en: "Center", pt: "Centro" },
        description: {
            en: "This is old Floripa, with the Mercado Público, the main square and the bars on the east side. Buses leave the TICEN terminal for the whole island. There's no beach for swimming, but it's the easiest base without a car.",
            pt: "É a Floripa antiga, com o Mercado Público, a praça e os bares do lado leste. Do TICEN sai ônibus pra ilha toda. Não tem praia pra banho, mas é a base mais fácil pra quem tá sem carro."
        },
        bestFor: {
            en: "Work trips, short stays, travelers without a car, people who like city life",
            pt: "Viagem de trabalho, estadia curta, quem tá sem carro, quem gosta de cidade"
        },
        notIdealFor: {
            en: "Beach holidays, families who want space to run around",
            pt: "Férias de praia, famílias que querem espaço pra correr"
        },
        shortTermLow: { en: "R$100 to 350 a night", pt: "R$ 100 a 350 por noite" },
        shortTermHigh: { en: "R$200 to 700 a night", pt: "R$ 200 a 700 por noite" },
        longTerm: { en: "R$2,500 to 5,000 a month", pt: "R$ 2.500 a 5.000 por mês" },
        nearbyBeaches: ["Beira-Mar Norte"],
        proTip: {
            en: "It's the neighborhood with the most police reports in the city, and the streets empty out when the shops close. At night, watch your phone and take a car.",
            pt: "É o bairro com mais ocorrências policiais da cidade, e a rua esvazia quando o comércio fecha. De noite, cuide do celular e volte de carro de app."
        },
        coworking: { en: "Impact Hub, on Rua Hermann Blumenau", pt: "Impact Hub, na Rua Hermann Blumenau" },
        internet: { en: "Ask your host for a speed test before you book", pt: "Peça um teste de velocidade pro anfitrião antes de fechar" },
        tags: ["urban", "transit hub", "budget", "business", "central"],
        personality: "Urban Practical",
        trips: ["remote"],
        nights: ["central", "lively"],
        tripType: "remote", budget: ["budget", "midrange"], scene: "solo", priority: "central"
    },
    {
        id: "trindade",
        name: "Trindade",
        nickname: { en: "The Student Neighborhood", pt: "O Bairro da UFSC" },
        type: { en: "University Neighborhood", pt: "Bairro Universitário" },
        region: { en: "Center", pt: "Centro" },
        description: {
            en: "The federal university, UFSC, sets the pace here. Rua Lauro Linhares has cheap lunches, bars and noise until late. It's lively during term and calmer in the summer break.",
            pt: "Quem dá o ritmo aqui é a UFSC. A Rua Lauro Linhares tem almoço barato, bar e barulho até tarde. No semestre ferve, nas férias de verão acalma."
        },
        bestFor: {
            en: "Students, young professionals, remote workers who want city life",
            pt: "Estudantes, quem tá começando a carreira, quem trabalha remoto e quer cidade"
        },
        notIdealFor: {
            en: "Beach holidays, light sleepers, families looking for quiet",
            pt: "Férias de praia, quem tem sono leve, famílias que querem sossego"
        },
        shortTermLow: { en: "R$100 to 250 a night", pt: "R$ 100 a 250 por noite" },
        shortTermHigh: { en: "R$150 to 350 a night", pt: "R$ 150 a 350 por noite" },
        longTerm: { en: "R$2,000 to 4,000 a month", pt: "R$ 2.000 a 4.000 por mês" },
        nearbyBeaches: ["Praia Mole", "Joaquina"],
        proTip: {
            en: "Rent isn't as cheap as people say: per square meter it's the third highest in the city. To save money, look for a room in a shared place near UFSC.",
            pt: "O aluguel não é barato como dizem: por metro quadrado, é o terceiro mais caro da cidade. Pra economizar, procure quarto em república perto da UFSC."
        },
        coworking: { en: "Vilaj Coworking, on Rua Lauro Linhares", pt: "Vilaj Coworking, na Rua Lauro Linhares" },
        internet: { en: "Ask your host for a speed test before you book", pt: "Peça um teste de velocidade pro anfitrião antes de fechar" },
        tags: ["student", "budget", "nightlife", "young", "central"],
        personality: "Budget Pioneer",
        trips: ["remote"],
        nights: ["lively", "central"],
        tripType: "remote", budget: ["budget", "midrange"], scene: "social", priority: "central"
    },
    {
        id: "santa-monica",
        name: "Santa Mônica",
        nickname: { en: "Eat Out on Madre Benvenuta", pt: "Comer Bem na Madre Benvenuta" },
        type: { en: "Flat, Walkable Residential Area", pt: "Bairro Residencial Plano" },
        region: { en: "Center", pt: "Centro" },
        description: {
            en: "It's flat, residential and easy to get around on foot. The restaurants, the bars and the Villa Romana mall are on Avenida Madre Benvenuta, and one street back it goes quiet. UFSC and UDESC are close by.",
            pt: "É plano, residencial e bom de andar a pé. Os restaurantes, os bares e o Villa Romana ficam na Avenida Madre Benvenuta, e uma rua pra trás já é sossego. A UFSC e a UDESC ficam perto."
        },
        bestFor: {
            en: "Families moving to the city, remote workers, people who like eating out",
            pt: "Famílias de mudança pra cidade, quem trabalha remoto, quem gosta de comer fora"
        },
        notIdealFor: {
            en: "Beach holidays, tight budgets, anyone who hates rush-hour traffic",
            pt: "Férias de praia, orçamento apertado, quem odeia trânsito na hora do rush"
        },
        shortTermLow: { en: "R$250 to 400 a night", pt: "R$ 250 a 400 por noite" },
        shortTermHigh: { en: "R$400 to 700 a night", pt: "R$ 400 a 700 por noite" },
        longTerm: { en: "R$3,000 to 6,500 a month", pt: "R$ 3.000 a 6.500 por mês" },
        nearbyBeaches: ["Praia Mole", "Joaquina"],
        proTip: {
            en: "Some streets have flooded in heavy rain, like in February 2024. Before you sign a lease, ask the neighbors what happens when it pours.",
            pt: "Tem rua que já alagou em chuva forte, como em fevereiro de 2024. Antes de assinar contrato, pergunte pros vizinhos como fica quando chove muito."
        },
        coworking: { en: "Cafés to work from: Pão à Mão and Café Madê", pt: "Cafés pra trabalhar: Pão à Mão e Café Madê" },
        internet: { en: "Ask your host for a speed test before you book", pt: "Peça um teste de velocidade pro anfitrião antes de fechar" },
        tags: ["family", "residential", "restaurants", "walkable", "central"],
        personality: "Family Settler",
        trips: ["family", "remote"],
        nights: ["quiet", "central"],
        tripType: "family", budget: ["midrange"], scene: "families", priority: "quiet"
    },

    // NORTH BAY
    {
        id: "santo-antonio-de-lisboa",
        name: "Santo Antônio de Lisboa",
        nickname: { en: "The Sunset Village", pt: "A Vila do Pôr do Sol" },
        type: { en: "Colonial Village by the Bay", pt: "Vila Colonial na Beira da Baía" },
        region: { en: "North Bay", pt: "Baía Norte" },
        description: {
            en: "The village has colonial houses, an old church and tables by the water that fill up for the sunset. On weekends there are craft stalls on Rua das Pedras. Order oysters and don't rush.",
            pt: "A vila tem casario colonial, uma igreja antiga e mesas na beira da água que enchem na hora do pôr do sol. No fim de semana tem feirinha na Rua das Pedras. Peça ostra e não tenha pressa."
        },
        bestFor: {
            en: "Couples, people who travel to eat, families who like a calm place, photographers",
            pt: "Casais, quem viaja pra comer, famílias que gostam de lugar calmo, quem fotografa"
        },
        notIdealFor: {
            en: "Beach holidays (it's a bay, better to look at than to swim in), surfers, parties",
            pt: "Férias de praia (é baía, melhor pra olhar que pra nadar), surfistas, festa"
        },
        shortTermLow: { en: "R$250 to 500 a night", pt: "R$ 250 a 500 por noite" },
        shortTermHigh: { en: "R$450 to 900 a night", pt: "R$ 450 a 900 por noite" },
        longTerm: { en: "Few options, from about R$2,500 a month", pt: "Poucas opções, a partir de uns R$ 2.500 por mês" },
        nearbyBeaches: ["Sambaqui", "Cacupé"],
        proTip: {
            en: "If you want a table by the water, get there about an hour before sunset. On weekends, even earlier.",
            pt: "Pra pegar mesa na beira da água, chegue uma hora antes do pôr do sol. No fim de semana, mais cedo ainda."
        },
        tags: ["gastronomy", "sunset", "historic", "romantic", "Azorean"],
        personality: "Sunset Gastronome",
        trips: ["family"],
        nights: ["quiet"],
        tripType: "family", budget: ["midrange"], scene: "couples", priority: "quiet"
    },
    {
        id: "sambaqui",
        name: "Sambaqui",
        nickname: { en: "End-of-the-Road Village", pt: "A Vila do Fim da Estrada" },
        type: { en: "Quiet Fishing Village", pt: "Vila de Pescador Sossegada" },
        region: { en: "North Bay", pt: "Baía Norte" },
        description: {
            en: "It's two kilometers past Santo Antônio and much quieter: a small bay beach with shallow water, fishing boats and seafood bars. The name comes from the shell mounds left by the island's first peoples.",
            pt: "Fica dois quilômetros depois de Santo Antônio e é bem mais quieto: uma prainha de baía, de água rasa, com barco de pesca e bar de frutos do mar. O nome vem dos montes de conchas dos primeiros povos da ilha."
        },
        bestFor: {
            en: "People who want silence, couples, families with small kids, sunset lovers",
            pt: "Quem quer silêncio, casais, famílias com criança pequena, quem ama pôr do sol"
        },
        notIdealFor: {
            en: "Surfers, nightlife, anyone who wants clear water (some spots are muddy)",
            pt: "Surfistas, vida noturna, quem quer água cristalina (tem trecho com lodo)"
        },
        shortTermLow: { en: "R$150 to 300 a night", pt: "R$ 150 a 300 por noite" },
        shortTermHigh: { en: "R$250 to 500 a night", pt: "R$ 250 a 500 por noite" },
        longTerm: { en: "Few options, ask around in the village", pt: "Poucas opções, pergunte pela vila" },
        nearbyBeaches: ["Sambaqui", "Santo Antônio de Lisboa"],
        proTip: {
            en: "Walk out to the Ponta do Sambaqui park in the late afternoon. You can see the Hercílio Luz bridge from there. Then have oysters by the water.",
            pt: "Vá até o parque da Ponta do Sambaqui no fim da tarde. De lá dá pra ver a ponte Hercílio Luz. Depois, ostra na beira da água."
        },
        tags: ["sunset", "seafood", "fishing village", "quiet"],
        personality: "Authenticity Seeker",
        trips: ["family"],
        nights: ["quiet"],
        tripType: "family", budget: ["budget", "midrange"], scene: "solo", priority: "quiet"
    },
    {
        id: "cacupe",
        name: "Cacupé",
        nickname: { en: "Quiet with a Bay View", pt: "Sossego com Vista pra Baía" },
        type: { en: "Quiet Upscale Residential Area", pt: "Residencial Calmo e Mais Caro" },
        region: { en: "North Bay", pt: "Baía Norte" },
        description: {
            en: "Upscale condos stand next to fishermen's houses, and all of it looks out on the bay. The sand is narrow and the sea has no waves. It's about 16 km from Centro, on the way to the northern beaches, and not much happens.",
            pt: "Tem condomínio caro do lado de casa de pescador, tudo de frente pra baía. A areia é estreita e o mar não tem onda. Fica a uns 16 km do Centro, no caminho das praias do norte, e quase nada acontece por lá."
        },
        bestFor: {
            en: "Families staying at the Sesc hotel, couples, people with a car who want quiet",
            pt: "Famílias que ficam no hotel do Sesc, casais, quem tem carro e quer sossego"
        },
        notIdealFor: {
            en: "Beach holidays, nightlife, anyone without a car",
            pt: "Férias de praia, vida noturna, quem tá sem carro"
        },
        shortTermLow: { en: "R$300 to 500 a night", pt: "R$ 300 a 500 por noite" },
        shortTermHigh: { en: "R$450 to 800 a night", pt: "R$ 450 a 800 por noite" },
        longTerm: { en: "R$3,300 to 6,000 a month, houses cost much more", pt: "R$ 3.300 a 6.000 por mês, casa sai bem mais" },
        nearbyBeaches: ["Cacupé", "Santo Antônio de Lisboa"],
        proTip: {
            en: "The Sesc hotel is great with kids: the pool is open from November to April and there are organized games. For seafood, go to Zé do Cacupé.",
            pt: "O hotel do Sesc é ótimo com criança: a piscina abre de novembro a abril e tem recreação. Pra frutos do mar, vá no Zé do Cacupé."
        },
        tags: ["family", "bay views", "residential", "quiet", "upscale"],
        personality: "Executive Retreater",
        trips: ["family"],
        nights: ["quiet"],
        tripType: "family", budget: ["midrange"], scene: "couples", priority: "quiet"
    }
];
