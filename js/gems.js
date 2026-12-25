// Secrets of Florianópolis: each entry is one light on the night map.
// coords are [lat, lng] in decimal degrees. Facts checked in December 2026.
const gems = [
    // ===== SECRET BEACHES =====
    {
        id: "praia-do-gravata",
        name: "Praia do Gravatá",
        coords: [-27.61342, -48.43361],
        category: { en: "Secret Beach", pt: "Praia Secreta" },
        nickname: { en: "The pocket beach", pt: "A praia de bolso" },
        description: {
            en: "A strip of sand about 75 m long between Praia Mole and Joaquina, with two fishing huts and grassy headlands. You get there by trail or boat, never by car.",
            pt: "Uma faixa de areia de uns 75 m entre a Praia Mole e a Joaquina, com dois ranchos de pesca e costões gramados. Só se chega por trilha ou de barco, nunca de carro."
        },
        theSecret: {
            en: "Partway along the trail, take the fork up to the big rock on top of the hill. You see the Lagoa, Mole and Galheta in one turn. Then go down for your swim.",
            pt: "No meio da trilha, pegue a bifurcação que sobe até a pedra grande no alto do morro. Dá pra ver a Lagoa, a Mole e a Galheta de uma vez. Depois desce pro banho."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "1.4 km, about 30 min, with a steep start", pt: "1,4 km, uns 30 min, com subida forte no começo" },
        bestTime: { en: "Morning", pt: "Manhã" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "No parking at the trailhead. Leave the car at the end of Avenida das Rendeiras.", pt: "Não tem onde parar no início da trilha. Deixe o carro no fim da Avenida das Rendeiras." },
        tags: ["trail", "fishing-huts", "small-beach"]
    },
    {
        id: "praia-do-saquinho",
        name: "Praia do Saquinho",
        coords: [-27.80392, -48.53692],
        category: { en: "Secret Beach", pt: "Praia Secreta" },
        nickname: { en: "Where the road ends", pt: "Onde a estrada acaba" },
        description: {
            en: "Tiny beach past Solidão, in the far south, with forest all around, a few houses and fishing huts. There is no road, so the people who live there walk in too.",
            pt: "Praia minúscula depois da Solidão, no extremo sul, cercada de mata, com poucas casas e ranchos de pesca. Não tem estrada: quem mora lá também chega a pé."
        },
        theSecret: {
            en: "The path starts at the end of Solidão beach, just past the little bridge over the stream. It is paved with concrete, so it is easier than it looks.",
            pt: "O caminho começa no fim da praia da Solidão, logo depois da pontezinha sobre o riacho. É calçado com concreto, então é mais fácil do que parece."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "About 1 km, 15 to 30 min on foot", pt: "Cerca de 1 km, 15 a 30 min a pé" },
        bestTime: { en: "Morning", pt: "Manhã" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Don't count on finding food there. Bring water and a snack.", pt: "Não conte com comida por lá. Leve água e um lanche." },
        tags: ["trail", "fishing-village", "far-south"]
    },
    {
        id: "naufragados",
        name: "Praia de Naufragados",
        coords: [-27.83402, -48.56335],
        category: { en: "Secret Beach", pt: "Praia Secreta" },
        nickname: { en: "Shipwreck beach", pt: "A praia do naufrágio" },
        description: {
            en: "The southern tip of the island, named after two Portuguese ships that sank here in 1753. There is a beach, a lighthouse from 1861 and old army cannons.",
            pt: "A ponta sul da ilha, com nome de naufrágio: dois navios portugueses afundaram aqui em 1753. Tem praia, um farol de 1861 e canhões antigos do Exército."
        },
        theSecret: {
            en: "Don't stop at the sand. Take the side path called Caminho do Farol up to the lighthouse and the cannons.",
            pt: "Não pare na areia. Pegue o desvio chamado Caminho do Farol e suba até o farol e os canhões."
        },
        effort: { en: "Moderate", pt: "Moderado" },
        effortDetail: { en: "2.3 km from Caieira da Barra do Sul, 45 to 60 min, or by boat", pt: "2,3 km desde a Caieira da Barra do Sul, 45 a 60 min, ou de barco" },
        bestTime: { en: "Morning", pt: "Manhã" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Bring food and water: a beach bar was torn down in 2026. Dogs are not allowed.", pt: "Leve comida e água: um bar da praia foi demolido em 2026. Cachorro não pode." },
        tags: ["lighthouse", "history", "trail"]
    },
    {
        id: "lagoinha-do-leste",
        name: "Lagoinha do Leste",
        coords: [-27.77390, -48.48549],
        category: { en: "Secret Beach", pt: "Praia Secreta" },
        nickname: { en: "Sea on one side, lagoon on the other", pt: "Mar de um lado, lagoa do outro" },
        description: {
            en: "A long beach with a lagoon behind the sand and no road in. The whole area has been a city park since 1992, so you walk, or go by boat when the sea allows.",
            pt: "Praia comprida, com uma lagoa atrás da areia e nenhuma estrada. A área é parque municipal desde 1992: ou você vai a pé, ou de barco quando o mar deixa."
        },
        theSecret: {
            en: "There are two trails, so do both. Go in from Pântano do Sul, short and steep, and come out through Matadeiro, about 4 km, if your legs agree.",
            pt: "São duas trilhas, então faça as duas. Entre pelo Pântano do Sul, curta e íngreme, e volte pelo Matadeiro, uns 4 km, se as pernas deixarem."
        },
        effort: { en: "Hard", pt: "Difícil" },
        effortDetail: { en: "2.2 km from Pântano do Sul, 50 to 90 min", pt: "2,2 km desde o Pântano do Sul, 50 a 90 min" },
        bestTime: { en: "Early morning", pt: "De manhã cedo" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Firefighters attend more accidents here than on any other trail in the area. Take plenty of water. No dogs.", pt: "É a trilha da região com mais acidentes atendidos pelos bombeiros. Leve bastante água. Cachorro não pode." },
        tags: ["hiking", "lagoon", "city-park"]
    },
    {
        id: "praia-da-galheta",
        name: "Praia da Galheta",
        coords: [-27.59348, -48.42451],
        category: { en: "Secret Beach", pt: "Praia Secreta" },
        nickname: { en: "Mole's wild neighbor", pt: "A vizinha selvagem da Mole" },
        description: {
            en: "A beach you reach only on foot, with low coastal scrub behind the sand. It sits right after Praia Mole, inside a city nature reserve.",
            pt: "Praia que só se alcança a pé, com restinga atrás da areia. Fica logo depois da Praia Mole, dentro de uma área de proteção do município."
        },
        theSecret: {
            en: "People will tell you it is an official nudist beach. It is not. The city says permission ended in 2016, and naturists still dispute that. Pack a swimsuit.",
            pt: "Vão te dizer que é praia oficial de nudismo. Não é. A prefeitura diz que a permissão acabou em 2016, e os naturistas contestam. Leve roupa de banho."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "Short walk from the north end of Praia Mole", pt: "Caminhada curta desde o canto norte da Praia Mole" },
        bestTime: { en: "Morning", pt: "Manhã" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Go with company and avoid the trails at dusk or after dark. There have been serious crimes there.", pt: "Vá acompanhado e evite as trilhas no fim do dia e à noite. Já houve crimes graves por ali." },
        tags: ["wild", "nature-reserve", "walk-in"]
    },

    // ===== EPIC VIEWPOINTS =====
    {
        id: "morro-da-coroa",
        name: "Morro da Coroa",
        coords: [-27.78122, -48.48840],
        category: { en: "Epic Viewpoint", pt: "Mirante Épico" },
        nickname: { en: "The top of Lagoinha", pt: "O topo da Lagoinha" },
        description: {
            en: "The rocky summit above Lagoinha do Leste. From up there you see the whole beach, the lagoon behind it and the open sea.",
            pt: "O topo de pedra em cima da Lagoinha do Leste. Lá do alto você vê a praia inteira, a lagoa atrás dela e o mar aberto."
        },
        theSecret: {
            en: "The rock from all the daredevil photos was closed for a few days in 2024 because it could topple. Take the picture of the view and stay off the edge.",
            pt: "A pedra das fotos radicais foi interditada por alguns dias em 2024 por risco de tombar. Faça a foto da vista e fique longe da beirada."
        },
        effort: { en: "Hard", pt: "Difícil" },
        effortDetail: { en: "About 1 km up from the beach, around 30 min", pt: "Cerca de 1 km de subida desde a praia, uns 30 min" },
        bestTime: { en: "Early morning", pt: "De manhã cedo" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Steep, with loose stones. Wear proper shoes and skip it after rain.", pt: "Íngreme e com pedra solta. Vá de tênis e não suba depois de chuva." },
        tags: ["hiking", "panorama", "challenging"]
    },
    {
        id: "morro-do-lampiao",
        name: "Morro do Lampião",
        coords: [-27.67124, -48.49245],
        category: { en: "Epic Viewpoint", pt: "Mirante Épico" },
        nickname: { en: "The airmail hill", pt: "O morro do correio aéreo" },
        description: {
            en: "A short, steep climb in Campeche. At the top is Pedra do Urubu, a rock with a view all the way around, over the island and part of the mainland.",
            pt: "Subida curta e forte no Campeche. Lá em cima fica a Pedra do Urubu, com vista pra todos os lados: a ilha e um pedaço do continente."
        },
        theSecret: {
            en: "The story goes that in the 1920s a lamp burned up here at night to guide the French airmail pilots who landed in Campeche. Lampião means lantern.",
            pt: "Contam que, nos anos 1920, um lampião ficava aceso aqui em cima à noite pra guiar os pilotos do correio aéreo francês que pousavam no Campeche."
        },
        effort: { en: "Moderate", pt: "Moderado" },
        effortDetail: { en: "30 to 40 min, starting on Rua Pau de Canela", pt: "30 a 40 min, saindo da Rua Pau de Canela" },
        bestTime: { en: "Sunrise", pt: "Nascer do sol" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Going up for sunrise? Take a flashlight.", pt: "Vai subir pro nascer do sol? Leve lanterna." },
        tags: ["sunrise", "panorama", "aviation-history"]
    },
    {
        id: "morro-das-aranhas",
        name: "Morro das Aranhas",
        coords: [-27.47187, -48.38023],
        category: { en: "Epic Viewpoint", pt: "Mirante Épico" },
        nickname: { en: "Spiders and engravings", pt: "Aranhas e gravuras" },
        description: {
            en: "The hill between Santinho and Moçambique beaches, in the north. The climb is a little over 1.4 km and ends at a lookout over the sea.",
            pt: "O morro entre as praias do Santinho e do Moçambique, no norte da ilha. A subida tem pouco mais de 1,4 km e termina num mirante pro mar."
        },
        theSecret: {
            en: "Before you climb, look at the rocks at the south end of Santinho. People carved figures into them thousands of years ago. The path is paved and free.",
            pt: "Antes de subir, olhe as pedras do canto sul do Santinho. Tem figuras gravadas ali há milhares de anos. O caminho é calçado e o acesso é livre."
        },
        effort: { en: "Moderate", pt: "Moderado" },
        effortDetail: { en: "1h to 1h30 from Praia do Santinho", pt: "1h a 1h30 desde a Praia do Santinho" },
        bestTime: { en: "Early morning", pt: "De manhã cedo" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Don't touch or trace the engravings. Some have already been vandalized.", pt: "Não toque nem risque as gravuras. Algumas já foram vandalizadas." },
        tags: ["rock-engravings", "history", "trail"]
    },
    {
        id: "santo-antonio-de-lisboa",
        name: { en: "Sunset in Santo Antônio de Lisboa", pt: "Pôr do sol em Santo Antônio de Lisboa" },
        coords: [-27.50747, -48.51956],
        category: { en: "Epic Viewpoint", pt: "Mirante Épico" },
        nickname: { en: "The village that faces the sunset", pt: "A vila virada pro pôr do sol" },
        description: {
            en: "Azorean village from the 1700s on the calm bay side of the island. Old houses, oyster farms in the water and restaurant decks facing the sunset.",
            pt: "Vila açoriana do século 18, no lado calmo da ilha. Casario antigo, fazendas de ostra na baía e decks de restaurante virados pro pôr do sol."
        },
        theSecret: {
            en: "Look at the ground on Rua das Pedras. It is known as the first paved street in Santa Catarina and recalls a visit by Emperor Pedro II. Stalls set up there on weekends.",
            pt: "Olhe pro chão na Rua das Pedras. É conhecida como a primeira rua calçada de Santa Catarina e lembra a visita de Dom Pedro II. Tem feirinha no fim de semana."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "About 17 km from downtown", pt: "Uns 17 km do Centro" },
        bestTime: { en: "Sunset", pt: "Pôr do sol" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Want a table on a deck at the weekend? Arrive well before sunset.", pt: "Quer mesa no deck no fim de semana? Chegue bem antes do pôr do sol." },
        tags: ["sunset", "azorean", "oysters"]
    },
    {
        id: "mirante-ponto-de-vista",
        name: "Mirante Ponto de Vista",
        coords: [-27.59749, -48.43690],
        category: { en: "Epic Viewpoint", pt: "Mirante Épico" },
        nickname: { en: "The view that comes with coffee", pt: "A vista que vem com café" },
        description: {
            en: "Lookout with a restaurant and café on the hill between Praia Mole and Barra da Lagoa. You see the lagoon, Costa da Lagoa and the Joaquina dunes.",
            pt: "Mirante com restaurante e cafeteria no morro entre a Praia Mole e a Barra da Lagoa. Dá pra ver a Lagoa, a Costa da Lagoa e as dunas da Joaquina."
        },
        theSecret: {
            en: "Parking is paid, but city buses go up there too. Once you are there, look for the old Lagoa church across the water.",
            pt: "O estacionamento é pago, mas também dá pra ir de ônibus. Chegando lá, procure a igreja antiga da Lagoa do outro lado da água."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "By car or bus, on SC-406", pt: "De carro ou ônibus, na SC-406" },
        bestTime: { en: "Late afternoon", pt: "Fim de tarde" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Check the closing time. It may shut before the late summer sunset.", pt: "Confira o horário. No verão, pode fechar antes de o sol se pôr." },
        tags: ["drive-up", "cafe", "lagoon-view"]
    },
    {
        id: "dolmen-da-oracao",
        name: "Dólmen da Oração",
        coords: [-27.59070, -48.42914],
        category: { en: "Epic Viewpoint", pt: "Mirante Épico" },
        nickname: { en: "The stones and the sun", pt: "As pedras e o sol" },
        description: {
            en: "Large granite blocks stacked on top of Morro da Galheta, between Praia Mole and Barra da Lagoa. People hike up for the sunrise and the photos.",
            pt: "Blocos enormes de granito empilhados no alto do Morro da Galheta, entre a Praia Mole e a Barra da Lagoa. O pessoal sobe pra ver o nascer do sol."
        },
        theSecret: {
            en: "Adnir Ramos, a fisherman and researcher, has tracked the sun here since 1988. He says the stones mark solstices and equinoxes. It is a theory, not settled science.",
            pt: "Adnir Ramos, pescador e pesquisador, acompanha o sol aqui desde 1988. Diz que as pedras marcam solstícios e equinócios. É teoria dele, não consenso."
        },
        effort: { en: "Moderate", pt: "Moderado" },
        effortDetail: { en: "About 1h. The way up from Barra da Lagoa is shorter", pt: "Cerca de 1h. Pela Barra da Lagoa é mais curto" },
        bestTime: { en: "Sunrise", pt: "Nascer do sol" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Don't go alone. A local guide helps, and also knows the stories.", pt: "Não vá sozinho. Um guia local ajuda, e ainda conta as histórias." },
        tags: ["standing-stones", "sunrise", "trail"]
    },

    // ===== HIDDEN EATS =====
    {
        id: "ponta-do-sambaqui",
        name: "Ponta do Sambaqui",
        coords: [-27.49081, -48.53882],
        category: { en: "Hidden Eat", pt: "Restaurante Secreto" },
        nickname: { en: "One village past Santo Antônio", pt: "Uma vila depois de Santo Antônio" },
        description: {
            en: "Fishing village just past Santo Antônio de Lisboa, with oyster farms in the bay and seafood restaurants by the water. Good for a long, late lunch.",
            pt: "Vila de pescadores logo depois de Santo Antônio de Lisboa, com cultivo de ostra na baía e restaurantes de frutos do mar na orla. Boa pra um almoço sem pressa."
        },
        theSecret: {
            en: "After lunch, walk to the little park at the tip. It was an islet until sand joined it to the shore, and you can see the Hercílio Luz bridge from there.",
            pt: "Depois do almoço, ande até o parque da ponta. Ali era uma ilhota, até a areia juntar com a terra. De lá dá pra ver a Ponte Hercílio Luz."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "17 to 20 km from downtown", pt: "17 a 20 km do Centro" },
        bestTime: { en: "Late lunch, then sunset", pt: "Almoço tarde, depois pôr do sol" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Some kitchens close in the late afternoon. Eat first, watch the sunset after.", pt: "Algumas cozinhas fecham no fim da tarde. Coma primeiro, veja o pôr do sol depois." },
        tags: ["oysters", "fishing-village", "sunset"]
    },
    {
        id: "box-32",
        name: "Box 32",
        coords: [-27.59741, -48.55307],
        category: { en: "Hidden Eat", pt: "Restaurante Secreto" },
        nickname: { en: "The bar with the wrong number", pt: "O bar do número errado" },
        description: {
            en: "Bar in the Mercado Público since 1984, opened by Beto Barreiros after he sold his gas station. Known for oysters and a pastel with 100 g of shrimp.",
            pt: "Bar do Mercado Público desde 1984, aberto por Beto Barreiros depois que ele vendeu o posto de gasolina. Famoso pela ostra e pelo pastel com 100 g de camarão."
        },
        theSecret: {
            en: "Don't go hunting for number 32. The name stayed, but the bar now sits at box 4 of the market.",
            pt: "Não adianta procurar o número 32. O nome ficou, mas hoje o bar está no box 4 do mercado."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "Mercado Público, downtown", pt: "Mercado Público, no Centro" },
        bestTime: { en: "Lunch or late afternoon", pt: "Almoço ou fim de tarde" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Listed as closed on Sundays. Check the hours before you go.", pt: "Consta como fechado aos domingos. Confira o horário antes de ir." },
        tags: ["market", "pastel", "oysters"]
    },
    {
        id: "costa-da-lagoa",
        name: "Costa da Lagoa",
        coords: [-27.54357, -48.46384],
        category: { en: "Hidden Eat", pt: "Restaurante Secreto" },
        nickname: { en: "Lunch by boat", pt: "Almoço de barco" },
        description: {
            en: "Fishing village on the lagoon that no road reaches. Boats from Lagoa da Conceição take 30 to 40 min and stop at numbered piers, with restaurants by the water.",
            pt: "Vila de pescadores na lagoa, sem estrada. O barco da Lagoa da Conceição leva 30 a 40 min e para em pontos numerados, com restaurantes na beira da água."
        },
        theSecret: {
            en: "Get off at stop 16. It is the one for the waterfall, 10 to 15 min on foot, and there are restaurants right there for lunch. The falls are better after rain.",
            pt: "Desça no ponto 16. É o da cachoeira, 10 a 15 min a pé, e tem restaurante ali do lado pro almoço. A queda fica mais bonita depois de chuva."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "By boat, or about 7 km on foot from Canto dos Araçás", pt: "De barco, ou uns 7 km a pé desde o Canto dos Araçás" },
        bestTime: { en: "Lunch", pt: "Almoço" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Ask about the last boat back before you order.", pt: "Pergunte o horário do último barco antes de pedir a comida." },
        tags: ["boat", "waterfall", "seafood"]
    },
    {
        id: "bar-do-arante",
        name: "Bar do Arante",
        coords: [-27.78182, -48.50811],
        category: { en: "Hidden Eat", pt: "Restaurante Secreto" },
        nickname: { en: "The walls that talk", pt: "As paredes que falam" },
        description: {
            en: "Seafood by the beach in Pântano do Sul. It began as a small family shop in 1958, and today handwritten notes cover the walls and ceiling.",
            pt: "Peixe e frutos do mar na beira da praia do Pântano do Sul. Começou como vendinha da família em 1958, e hoje os bilhetes cobrem as paredes e o teto."
        },
        theSecret: {
            en: "The notes started with campers. With no phones around, they left word here so friends arriving later could find their tent. Leave yours before you go.",
            pt: "Os bilhetes começaram com quem acampava. Sem telefone, a turma deixava recado aqui pra quem chegasse depois achar a barraca. Deixe o seu antes de ir."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "On the beach at Pântano do Sul, in the south", pt: "Na praia do Pântano do Sul, no sul da ilha" },
        bestTime: { en: "Lunch", pt: "Almoço" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "It is a long way south. Leave time for summer traffic.", pt: "É longe, no sul da ilha. No verão, conte com trânsito." },
        tags: ["seafood", "notes", "family-run"]
    },
    {
        id: "ostradamus",
        name: "Ostradamus",
        coords: [-27.72007, -48.56420],
        category: { en: "Hidden Eat", pt: "Restaurante Secreto" },
        nickname: { en: "From engine grease to oysters", pt: "Da graxa à ostra" },
        description: {
            en: "Oyster house in Ribeirão da Ilha with a pier over the bay, hand-painted tiles, a menu shaped like a treasure map and waiters dressed as sailors.",
            pt: "Casa de ostras no Ribeirão da Ilha, com trapiche na baía, azulejo pintado à mão, cardápio em forma de mapa do tesouro e garçom vestido de marinheiro."
        },
        theSecret: {
            en: "This was the owner's car repair shop. He switched to sugarcane juice in 1996 and to oysters in 1998. His advice: have them raw, with lemon.",
            pt: "Aqui era a oficina mecânica do dono. Em 1996 virou ponto de caldo de cana, e em 1998 vieram as ostras. A dica dele: crua, com limão."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "In the old village of Ribeirão da Ilha", pt: "Na freguesia do Ribeirão da Ilha" },
        bestTime: { en: "Lunch", pt: "Almoço" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "In early 2026, hot seawater killed around 90% of the city's farmed oysters, by growers' estimates. Call ahead and ask what they have.", pt: "No começo de 2026, o mar quente matou cerca de 90% das ostras de cultivo da cidade, segundo os produtores. Ligue antes e pergunte o que tem." },
        tags: ["oysters", "azorean", "pier"]
    },

    // ===== RARE EXPERIENCES =====
    {
        id: "baleias-no-morro-das-pedras",
        name: { en: "Right whales at Morro das Pedras", pt: "Baleias-francas no Morro das Pedras" },
        coords: [-27.72338, -48.50617],
        category: { en: "Rare Experience", pt: "Experiência Rara" },
        nickname: { en: "Whales from the roadside", pt: "Baleia vista da estrada" },
        description: {
            en: "In winter, southern right whales come to Santa Catarina with their calves. The sea is deep close to shore at this roadside lookout, so they pass near.",
            pt: "No inverno, as baleias-francas vêm pra Santa Catarina com os filhotes. Neste mirante de beira de estrada o mar é fundo perto da costa, e elas passam perto."
        },
        theSecret: {
            en: "Stay at the roadside lookout, where locals park and wait. The one inside the Vila Fátima retreat house has been closed to visitors, so don't count on it.",
            pt: "Fique no mirante da estrada, onde o pessoal para o carro e espera. O de dentro da casa de retiros Vila Fátima andou fechado pra visita, não conte com ele."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "By car, on SC-406", pt: "De carro, na SC-406" },
        bestTime: { en: "Morning, on a calm sea", pt: "Manhã, com mar calmo" },
        season: { en: "Jun to Nov, best from Jul to Sep", pt: "Jun a nov, melhor de jul a set" },
        seasonBadge: { en: "WHALE SEASON", pt: "TEMPORADA DE BALEIAS" },
        warning: { en: "Nobody can promise a whale. Bring binoculars and patience.", pt: "Ninguém garante baleia. Leve binóculo e paciência." },
        tags: ["whales", "winter", "wildlife"]
    },
    {
        id: "mar-que-brilha",
        name: { en: "Glowing waves at Praia da Solidão", pt: "O mar que brilha na Praia da Solidão" },
        coords: [-27.79431, -48.53344],
        category: { en: "Rare Experience", pt: "Experiência Rara" },
        nickname: { en: "Blue light in the surf", pt: "Luz azul na onda" },
        description: {
            en: "Some nights the waves flash blue. The light comes from Noctiluca, a tiny sea organism that glows when the water moves. It was seen here in December 2025.",
            pt: "Tem noite em que a onda acende azul. A luz vem da Noctiluca, um organismo minúsculo que brilha quando a água mexe. Foi vista aqui em dezembro de 2025."
        },
        theSecret: {
            en: "Nobody can predict it. Your best chance is a moonless night on a beach with few street lights, like this one. Give your eyes time to adjust.",
            pt: "Ninguém consegue prever. A melhor chance é numa noite sem lua, em praia com pouca luz na rua, como esta. Dê um tempo pro olho acostumar."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "Drive to Solidão, then wait for dark", pt: "De carro até a Solidão, depois é esperar escurecer" },
        bestTime: { en: "Moonless nights", pt: "Noites sem lua" },
        season: { en: "No fixed season", pt: "Sem época certa" },
        seasonBadge: { en: "RARE", pt: "RARO" },
        warning: { en: "During algae blooms, check for official alerts before eating oysters or mussels.", pt: "Em época de floração de algas, veja se há alerta oficial antes de comer ostra ou marisco." },
        tags: ["bioluminescence", "night", "luck"]
    },
    {
        id: "ilha-do-campeche",
        name: "Ilha do Campeche",
        coords: [-27.69786, -48.46471],
        category: { en: "Rare Experience", pt: "Experiência Rara" },
        nickname: { en: "The island of engravings", pt: "A ilha das gravuras" },
        description: {
            en: "Small island off Campeche beach, protected as national heritage since 2000. It has 167 recorded rock engravings and a limit of 800 visitors a day.",
            pt: "Ilha pequena em frente ao Campeche, tombada pelo Iphan em 2000. Tem 167 gravuras rupestres registradas e limite de 800 visitantes por dia."
        },
        theSecret: {
            en: "Don't spend the whole visit on the sand. Ask the guides for the Letreiro trail: that one site has 38 engravings, more than any other on the island.",
            pt: "Não passe a visita toda na areia. Peça aos guias a trilha do Letreiro: só ali são 38 gravuras, mais do que em qualquer outro ponto da ilha."
        },
        effort: { en: "Moderate", pt: "Moderado" },
        effortDetail: { en: "Boat from Campeche, Armação or Barra da Lagoa", pt: "Barco do Campeche, da Armação ou da Barra da Lagoa" },
        bestTime: { en: "Morning", pt: "Manhã" },
        season: { en: "Best from Nov to Mar", pt: "Melhor de nov a mar" },
        warning: { en: "You need a paid permit, issued online or through the boat association. No refund if bad weather cancels it.", pt: "Precisa de autorização paga, pela internet ou com a associação de barqueiros. Se o tempo fechar, não tem reembolso." },
        tags: ["rock-engravings", "boat", "guided-trail"]
    },
    {
        id: "boi-de-mamao",
        name: { en: "Boi de Mamão in Sambaqui", pt: "Boi de Mamão de Sambaqui" },
        coords: [-27.48924, -48.53084],
        category: { en: "Rare Experience", pt: "Experiência Rara" },
        nickname: { en: "The ox that comes back to life", pt: "O boi que ressuscita" },
        description: {
            en: "Street play with live singing, where an ox dies and comes back to life. There is a giant doll called Maricota and a cloth monster, the Bernunça.",
            pt: "Brincadeira de rua com cantoria, em que o boi morre e ressuscita. Tem a Maricota, uma boneca gigante, e a Bernunça, um bicho de pano sempre com fome."
        },
        theSecret: {
            en: "The Bernunça swallows children from the audience, and in the Sambaqui group it also gives birth in the ring. They perform about once a month, mostly for free.",
            pt: "A Bernunça engole as crianças da roda e, no grupo de Sambaqui, ainda dá cria ali no meio. Eles se apresentam mais ou menos todo mês, quase sempre de graça."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "Neighborhood fairs, holidays and street parties", pt: "Feiras, feriados e festas de bairro" },
        bestTime: { en: "When there is a show on the calendar", pt: "Quando tiver apresentação marcada" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "There is no fixed date or place, and the group performs all over the city. Check first.", pt: "Não tem data nem lugar fixo, e o grupo roda a cidade toda. Confira antes." },
        tags: ["folklore", "street-theater", "kids"]
    },
    {
        id: "fenaostra",
        name: "Fenaostra",
        coords: [-27.60203, -48.55211],
        category: { en: "Rare Experience", pt: "Experiência Rara" },
        nickname: { en: "The oyster party", pt: "A festa da ostra" },
        description: {
            en: "The city's festival of oysters and Azorean culture, at CentroSul downtown. Food, concerts, crafts and an oyster-eating contest called Papa Ostra.",
            pt: "A festa da ostra e da cultura açoriana, no CentroSul, no Centro. Tem comida, show, artesanato e um concurso de comer ostra chamado Papa Ostra."
        },
        theSecret: {
            en: "The date moves around: July in 2025, October in 2026. Check it before you plan a trip, and get your ticket online in advance.",
            pt: "A data muda: foi em julho em 2025 e em outubro em 2026. Confira antes de marcar viagem e retire o ingresso pela internet com antecedência."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "CentroSul convention center, downtown", pt: "Centro de eventos CentroSul, no Centro" },
        bestTime: { en: "Weekday afternoons", pt: "Tardes de dia de semana" },
        season: { en: "Once a year, date varies", pt: "Uma vez por ano, a data varia" },
        seasonBadge: { en: "ONCE A YEAR", pt: "UMA VEZ POR ANO" },
        warning: { en: "In 2026, parking was free only from Tuesday to Friday, until 6 pm.", pt: "Em 2026, o estacionamento só foi grátis de terça a sexta, até as 18h." },
        tags: ["festival", "oysters", "music"]
    },

    // ===== INSIDER SECRETS =====
    {
        id: "rendeiras-da-lagoa",
        name: { en: "The lacemakers of Lagoa", pt: "Rendeiras da Lagoa" },
        coords: [-27.60431, -48.46449],
        category: { en: "Insider Secret", pt: "Coisa de Manezinho" },
        nickname: { en: "Where there are nets, there is lace", pt: "Onde há rede, há renda" },
        description: {
            en: "Bobbin lace came with the Azoreans in the 1700s. The Casarão da Lagoa, a cultural center, has a lace exhibit and a small shop with local work.",
            pt: "A renda de bilro veio com os açorianos no século 18. O Casarão da Lagoa, um centro cultural, tem exposição de renda e uma lojinha com peças daqui."
        },
        theSecret: {
            en: "The nickname is an old saying from fishing villages. Buy from the lacemaker herself and ask how long the piece took. It can be weeks, or months.",
            pt: "O apelido é um ditado antigo das vilas de pescadores. Compre direto da rendeira e pergunte quanto tempo a peça levou. Pode ser semanas, ou meses."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "Centro Cultural Bento Silvério, in central Lagoa", pt: "Centro Cultural Bento Silvério, no centrinho da Lagoa" },
        bestTime: { en: "Weekday afternoons", pt: "Tardes de dia de semana" },
        season: { en: "Year-round. October is lacemakers' month", pt: "O ano todo. Outubro é o mês das rendeiras" },
        warning: { en: "Opening hours change. Check before you go.", pt: "O horário muda. Confira antes de ir." },
        tags: ["craft", "azorean", "lace"]
    },
    {
        id: "bruxas-de-itaguacu",
        name: { en: "The witches of Itaguaçu", pt: "Bruxas de Itaguaçu" },
        coords: [-27.61687, -48.59067],
        category: { en: "Insider Secret", pt: "Coisa de Manezinho" },
        nickname: { en: "The party that ended badly", pt: "A festa que acabou mal" },
        description: {
            en: "The rocks in the water at Itaguaçu beach, on the mainland side. Franklin Cascaes, who wrote down the island's witch stories, was born here in 1908.",
            pt: "As pedras dentro da água na praia de Itaguaçu, no continente. Franklin Cascaes, que registrou as histórias de bruxa da ilha, nasceu aqui em 1908."
        },
        theSecret: {
            en: "Legend says the witches threw a party and left out the devil, so he turned them to stone. Peninha, who worked with Cascaes, wrote the tale on the plaque.",
            pt: "Diz a lenda que as bruxas fizeram uma festa e não chamaram o diabo. Ele virou todas em pedra. O texto da placa é do Peninha, que trabalhou com Cascaes."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "On the seafront, on the mainland", pt: "Na orla, no continente" },
        bestTime: { en: "Late afternoon", pt: "Fim de tarde" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Check the water quality report before swimming here.", pt: "Veja o relatório de balneabilidade antes de entrar na água." },
        tags: ["legend", "witches", "folklore"]
    },
    {
        id: "safra-da-tainha",
        name: { en: "Mullet season", pt: "Safra da tainha" },
        coords: [-27.68922, -48.48256],
        category: { en: "Insider Secret", pt: "Coisa de Manezinho" },
        nickname: { en: "Everyone on the rope", pt: "Todo mundo na corda" },
        description: {
            en: "From May 1, lookouts on beaches like Campeche scan the sea for mullet. When a school shows up, rowers circle it and people on the sand haul in the net.",
            pt: "A partir de 1º de maio, vigias em praias como o Campeche procuram a tainha no mar. Quando o cardume aparece, a canoa cerca e o povo puxa a rede na areia."
        },
        theSecret: {
            en: "Locals who help haul the net get a share of the catch, called the quinhão. Ask at the fishing hut first, then grab the rope.",
            pt: "Quem é da comunidade e ajuda a puxar a rede ganha um quinhão, a sua parte do peixe. Pergunte no rancho antes, depois pegue na corda."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "On the sand, near the fishing huts", pt: "Na areia, perto dos ranchos de pesca" },
        bestTime: { en: "Cold mornings in May and June", pt: "Manhãs frias de maio e junho" },
        season: { en: "May to Jul", pt: "Mai a jul" },
        seasonBadge: { en: "SEASONAL", pt: "SAZONAL" },
        warning: { en: "In 2026 net fishing from the beach stopped on June 8, near the quota limit. Go early in the season.", pt: "Em 2026, o arrasto de praia parou em 8 de junho, perto do limite da cota. Vá no começo da safra." },
        tags: ["fishing", "tradition", "winter"]
    },
    {
        id: "cachaca-do-sertao",
        name: { en: "Cachaça from Sertão do Ribeirão", pt: "Cachaça do Sertão do Ribeirão" },
        coords: [-27.74975, -48.54754],
        category: { en: "Insider Secret", pt: "Coisa de Manezinho" },
        nickname: { en: "The countryside inside the island", pt: "A roça dentro da ilha" },
        description: {
            en: "A farming community of about 40 families in the hills between Ribeirão da Ilha and Pântano do Sul, with flour mills and family stills. No bus goes there.",
            pt: "Comunidade rural de umas 40 famílias no morro entre o Ribeirão da Ilha e o Pântano do Sul, com engenho de farinha e alambique de família. Ônibus não chega."
        },
        theSecret: {
            en: "At the Indaiá still, seven generations in the same family, ask for the consertada: cachaça spiced with clove, cinnamon and fennel.",
            pt: "No alambique Indaiá, há sete gerações na mesma família, peça a consertada: cachaça temperada com cravo, canela e erva-doce."
        },
        effort: { en: "Moderate", pt: "Moderado" },
        effortDetail: { en: "By car, uphill from Ribeirão da Ilha", pt: "De carro, subindo pelo Ribeirão da Ilha" },
        bestTime: { en: "Daytime", pt: "Durante o dia" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "People live and work here. Arrange your visit first, and bring a driver who isn't tasting.", pt: "É lugar de gente morando e trabalhando. Combine a visita antes e vá com motorista que não beba." },
        tags: ["cachaca", "rural", "family-run"]
    },
    {
        id: "fortaleza-da-ponta-grossa",
        name: "Fortaleza de São José da Ponta Grossa",
        coords: [-27.43154, -48.51790],
        category: { en: "Insider Secret", pt: "Coisa de Manezinho" },
        nickname: { en: "One corner of the triangle", pt: "Uma ponta do triângulo" },
        description: {
            en: "Portuguese fort from around 1740, above Praia do Forte and close to Jurerê. With two more forts on islands, it formed a triangle to guard the north bay.",
            pt: "Fortaleza portuguesa de cerca de 1740, em cima da Praia do Forte, perto de Jurerê. Com outras duas em ilhas, fechava um triângulo pra defender a Baía Norte."
        },
        theSecret: {
            en: "On the last Sunday of the month, from March to November, entry is free here and at the two island forts, Anhatomirim and Ratones.",
            pt: "No último domingo do mês, de março a novembro, a entrada é grátis aqui e nas duas fortalezas das ilhas, Anhatomirim e Ratones."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "By car or bus to Praia do Forte", pt: "De carro ou ônibus até a Praia do Forte" },
        bestTime: { en: "Late afternoon", pt: "Fim de tarde" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Buying online? Check the fort and the date, because tickets are not refunded.", pt: "Vai comprar pela internet? Confira a fortaleza e a data, porque não tem reembolso." },
        tags: ["fort", "history", "free-sunday"]
    },
    {
        id: "figueira-da-praca-xv",
        name: { en: "The fig tree on Praça XV", pt: "Figueira da Praça XV" },
        coords: [-27.59757, -48.54981],
        category: { en: "Insider Secret", pt: "Coisa de Manezinho" },
        nickname: { en: "Count your laps", pt: "Conte as voltas" },
        description: {
            en: "The old fig tree in the middle of the main square downtown. It was planted around 1870, near where the cathedral steps are now, and moved here in 1891.",
            pt: "A figueira antiga no meio da praça principal do Centro. Foi plantada por volta de 1870, perto de onde hoje fica a escadaria da catedral, e veio pra cá em 1891."
        },
        theSecret: {
            en: "Local superstition: walk around it once and you will come back to Florianópolis. Twice, you find love. Three times, you get married.",
            pt: "Superstição da terra: uma volta em torno dela e você volta pra Florianópolis. Duas, encontra um amor. Três, casa."
        },
        effort: { en: "Easy", pt: "Fácil" },
        effortDetail: { en: "Praça XV de Novembro, downtown", pt: "Praça XV de Novembro, no Centro" },
        bestTime: { en: "Daytime", pt: "Durante o dia" },
        season: { en: "Year-round", pt: "O ano todo" },
        warning: { en: "Single and happy? Stop at one.", pt: "Solteiro e feliz? Pare na primeira." },
        tags: ["superstition", "downtown", "history"]
    }
];
