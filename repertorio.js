// Cópia de musics.json para abrir o repertório offline, inclusive via file://.
const repertorioInicial = [
  {
    "id": "template-empty",
    "name": "",
    "artist": "",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "",
      ""
    ]
  },
  {
    "id": "ato-penitencial-natalino",
    "name": "Ato Penitencial Natalino",
    "artist": "",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Senhor, Filho de Deus, que, nascendo da Virgem Maria, vos fizestes nosso irmão, tende piedade de nós",
      "Senhor, tende piedade de nós",
      "Cristo, Filho do Homem, que conheceis e compreendeis nossa fraqueza,  tende piedade de nós",
      "Cristo, tende piedade de nós",
      "Senhor, Filho primogênito do Pai, que fazeis de nós uma só família, tende piedade de nós",
      "Senhor, tende piedade de nós"
    ]
  },
  {
    "id": "natal-noite-feliz",
    "name": "Noite Feliz",
    "artist": "Natal",
    "youtube_url": "https://www.youtube.com/watch?v=kI-8PJ_thcc",
    "cifra_url": "https://www.cifraclub.com.br/natal/noite-feliz/versao-2.html",
    "letra_url": "https://www.letras.mus.br/natal/509388/",
    "content": [
      "Noite feliz, noite feliz<br>Ó Senhor, Deus de amor<br>Pobrezinho nasceu em Belém<br>Eis na lapa Jesus, nosso bem",
      "Dorme em paz, ó Jesus<br>Dorme em paz, ó Jesus",
      "Noite feliz, noite feliz<br>Eis que, no ar, vêm cantar<br>Aos pastores, os anjos do céu<br>Anunciando a chegada de Deus",
      "De Jesus, Salvador<br>De Jesus, Salvador",
      "Noite feliz, noite feliz<br>Ó Jesus, Deus da luz<br>Quão afável é o Teu coração<br>Que quiseste nascer nosso irmão",
      "E a nós todos salvar<br>E a nós todos salvar"
    ],
    "hinario_numero": "217"
  },
  {
    "id": "jesse-o-noite-santa",
    "name": "Ó Noite Santa",
    "artist": "Jessé",
    "youtube_url": "https://www.youtube.com/watch?v=vkEPrmiQma0",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/jesse/1126678/",
    "content": [
      "Ó, noite santa de estrelas fulgurantes<br>Ó, linda noite em que o Cristo nasceu<br>Estava o mundo pecador errante<br>Até que o Cristo na terra apareceu",
      "As almas vivem nova esperança<br>Em clara aurora, a nova luz se ergueu",
      "Povos ajoelhai, ouvi a voz dos anjos<br>É noite divina em Belém, Jesus nasceu<br>Ó santa noite eis, Jesus nasceu",
      "Com os corações alegres nos curvamos<br>Aqui no berço de Cristo Jesus<br>Magos também do Oriente aqui chegam<br>Guiados por uma estrela de luz",
      "O grande Rei nascido pobremente<br>Eterno amigo vai se revelar",
      "Povos ajoelhai, ouvi a voz dos anjos<br>É noite divina em Belém, Jesus nasceu<br>Ó santa noite eis, Jesus nasceu"
    ]
  },
  {
    "id": "comunidade-recado-noite-excelsa",
    "name": "Noite Excelsa",
    "artist": "Comunidade Recado",
    "youtube_url": "https://www.youtube.com/watch?v=rAH_2CPPzMM",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/comunidade-recado/noite-excelsa/",
    "content": [
      "Alegremo-nos todos no Senhor<br>Hoje nasceu, do mundo, o Salvador<br>Desceu do céu, desceu do céu a verdadeira paz",
      "Noite excelsa, noite iluminada<br>Noite santa que nos trouxe o Salvador<br>Reis e pastores o adoram<br>Os anjos cantam glória<br>O menino Deus está entre nós",
      "Alegremo-nos todos no Senhor<br>Hoje nasceu, do mundo, o Salvador<br>Desceu do céu, desceu do céu a verdadeira paz"
    ]
  },
  {
    "id": "gloria-in-excelsius-deo",
    "name": "Glória In Excelsius Deo (Litúrgico)",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Glória a Deus nos altos céus, paz na terra aos seus amados<br>A vós louvam Rei celeste, os que foram libertados",
      "Glória in excelsius deo",
      "Deus e Pai nós vos louvamos, adoramos bendizemos<br>Damos glória ao vosso nome, vossos dons agradecemos",
      "Glória in excelsius deo",
      "Senhor nosso Jessus Cristo, unigênito do Pai<br>Vós de Deus, Cordeiro Santo, nossas culpas perdoai",
      "Glória in excelsius deo",
      "Vós que estais junto do Pai como nosso intercessor<br>Acolhei nossos pedidos, atendei nosso clamor",
      "Glória in excelsius deo",
      "Vós comento sois o Santo, o Altíssimo Senhor<br>Com o Espírito Divino de Deus Pai no esplendor"
    ]
  },
  {
    "id": "natal-e-vida-que-nasce",
    "name": "Natal é Vida que Nasce",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=pDQ_vTytj1k",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=46",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "NATAL É VIDA QUE NASCE.<br>NATAL É CRISTO QUE VEM.<br>NÓS SOMOS O SEU PRESÉPIO<br>E A NOSSA CASA É BELÉM.",
      "DEUS SE TORNOU NOSSA GRANDE ESPERANÇA.<br>E COMO CRIANÇA NO MUNDO NASCEU.<br>POR ISTO VAMOS ABRIR NOSSA PORTA,<br>A CRISTO O QUE IMPORTA É CONOSCO VIVER.",
      "NATAL É VIDA QUE NASCE.<br>NATAL É CRISTO QUE VEM.<br>NÓS SOMOS O SEU PRESÉPIO<br>E A NOSSA CASA É BELÉM.",
      "ELE ASSUMIU NOSSA VIDA TERRENA.<br>AO CÉU NOS ACENA COM GESTO DE AMOR.<br>VEIO A TODOS SALVAR IGUALMENTE.<br>QUERIA SOMENTE SER NOSSO PASTOR.",
      "NATAL É VIDA QUE NASCE.<br>NATAL É CRISTO QUE VEM.<br>NÓS SOMOS O SEU PRESÉPIO<br>E A NOSSA CASA É BELÉM.",
      "DEUS INFINITO AOS HOMENS SE IGUALA.<br>E A TODOS SÓ FALA PALAVRAS DE PAZ.<br>QUER SER O NOSSO IRMÃO MAIS FRATERNO.<br>DO SEU REINO ETERNO HERDEIROS NOS FAZ.",
      "NATAL É VIDA QUE NASCE.<br>NATAL É CRISTO QUE VEM.<br>NÓS SOMOS O SEU PRESÉPIO<br>E A NOSSA CASA É BELÉM."
    ]
  },
  {
    "id": "milton-nascimento-calix-bento",
    "name": "Calix Bento",
    "artist": "Padre Fábio De Melo",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/milton-nascimento/405853/",
    "content": [
      "Ó Deus, salve o oratório<br>Ó Deus, salve o oratório<br>Onde Deus fez a morada, oiá, meu Deus<br>Onde Deus fez a morada, oiá",
      "Onde mora o Calix Bento<br>Onde mora o Calix Bento<br>E a hóstia consagrada, oiá, meu Deus<br>E a hóstia consagrada, oiá",
      "De Jessé nasceu a vara<br>De Jessé nasceu a vara<br>E da vara nasceu a flor, oiá, meu Deus<br>Da vara nasceu a flor, oiá",
      "E da flor nasceu Maria<br>E da flor nasceu Maria<br>De Maria, o Salvador, oiá, meu Deus<br>De Maria, o Salvador, oiá",
      "Ó Deus, salve o oratório<br>Ó Deus, salve o oratório<br>Onde Deus fez a morada, oiá, meu Deus<br>Onde Deus fez a morada, oiá",
      "Onde mora o Calix Bento<br>Onde mora o Calix Bento<br>E a hóstia consagrada, oiá, meu Deus<br>E a hóstia consagrada, oiá",
      "De Jessé nasceu a vara<br>De Jessé nasceu a vara<br>E da vara nasceu a flor, oiá, meu Deus<br>Da vara nasceu a flor, oiá",
      "E da flor nasceu Maria<br>E da flor nasceu Maria<br>De Maria, o Salvador, oiá, meu Deus<br>De Maria, o Salvador, oiá"
    ]
  },
  {
    "id": "anjos-de-resgate-maria-da-eucaristia",
    "name": "Maria da Eucaristia",
    "artist": "Anjos de Resgate",
    "youtube_url": "https://www.youtube.com/watch?v=UMw17Rr1d1g",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=422",
    "letra_url": "https://www.letras.mus.br/anjos-de-resgate-musicas/244414/",
    "content": [
      "Quão grande graça após uma consagração<br>Feita por Pedro, por Tiago ou por João<br>A mãe que alimentou Jesus em seu ser<br>Comunga agora o Deus, comunhão",
      "Quanta alegria a de Maria<br>Receber Jesus na eucaristia<br>O corpo do Filho que um dia ela gerou<br>Foi ela quem primeiro o comungou",
      "Eu imagino que naquela refeição<br>Estava junto aquela que sempre O seguiu<br>A mãe que deu à luz o Cristo, meu Senhor<br>Comeu do pão que o Filho serviu",
      "Quanta alegria a de Maria<br>Receber Jesus na eucaristia<br>O corpo do Filho que um dia ela gerou<br>Foi ela quem primeiro o comungou",
      "Quanta alegria de Maria, que gerou<br>O Deus que em seu ventre um dia alimentou<br>Ser novamente sua morada<br>Por isso, és bendita e agraciada",
      "Quanta alegria a de Maria<br>Receber Jesus na eucaristia<br>O corpo do Filho que um dia ela gerou<br>Foi ela quem primeiro o comungou",
      "O corpo do Filho que um dia ela gerou<br>Foi ela quem primeiro o comungou"
    ]
  },
  {
    "id": "aline-barros-vem-chegando-o-natal",
    "name": "Vem Chegando o Natal",
    "artist": "Aline Barros",
    "youtube_url": "https://www.youtube.com/watch?v=YhOXnXyNl_I",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/aline-barros/547180/",
    "content": [
      "Vai começar, um brilho no ar<br>Que festa tão linda, você vai gostar<br>Vem, que está chegando o Natal<br>Vem, que está chegando o Natal<br>Pois nasceu Jesus, o Salvador",
      "Estrelas no céu a cintilar<br>Cores no ar, vamos celebrar<br>Vem, que está chegando o Natal<br>Vem, que está chegando o Natal<br>Pois nasceu Jesus, o Salvador",
      "Natal é alegria<br>É Jesus no coração<br>Por isso, noite e dia vou cantando essa canção",
      "Vai começar, um brilho no ar<br>Que festa tão linda, você vai gostar<br>Vem, que está chegando o Natal<br>Vem, que está chegando o Natal<br>Pois nasceu Jesus, o Salvador",
      "Meninos e meninas<br>De todas as nações<br>Comemoram esse dia, o Natal é muito bom",
      "Estrelas no céu a cintilar<br>Cores no ar, vamos celebrar<br>Vem, que está chegando o Natal<br>Vem, que está chegando o Natal<br>Pois nasceu Jesus<br>Pois nasceu Jesus<br>Pois nasceu Jesus, o Salvador"
    ]
  },
  {
    "id": "shalom-alma-de-cristo",
    "name": "Alma de Cristo",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/alma-de-cristo/",
    "content": [
      "Alma de Cristo, santificai-nos<br>Corpo de Cristo, salvai-nos<br>Sangue de Cristo, inebriai-nos<br>Água do lado de Cristo, lavai-nos<br>Paixão de Cristo, confortai-nos<br>Ó bom Jesus, ouvi-nos",
      "Adoramus te<br>Laudamos te, domine<br>Adoramus te<br>Laudamos te, domine",
      "Em vossas chagas, escondei-nos<br>Do inimigo, defendei-nos<br>Não permitais que nos separemos de vós<br>Na hora da nossa morte, chamai-nos<br>Para louvar-vos com vossos santos<br>Pela eternidade"
    ]
  },
  {
    "id": "anderson-freire-raridade",
    "name": "Raridade",
    "artist": "Anderson Freire",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/anderson-freire/raridade/",
    "content": [
      "Não consigo ir além do teu olhar<br>Tudo o que eu consigo é imaginar<br>A riqueza que existe dentro de você",
      "O ouro eu consigo só admirar<br>Mas te olhando eu posso a Deus adorar<br>Sua alma é um bem que nunca envelhecerá",
      "O pecado não consegue esconder<br>A marca de Jesus que existe em você<br>O que você fez ou deixou de fazer<br>Não mudou o início, Deus escolheu você",
      "Sua raridade não está naquilo que você possui<br>Ou que sabe fazer<br>Isso é mistério de Deus com você",
      "Você é um espelho<br>Que reflete a imagem do Senhor<br>Não chore se o mundo ainda não notou<br>Já é o bastante Deus reconhecer o seu valor",
      "Você é precioso<br>Mais raro que o ouro puro de Ofir<br>Se você desistiu, Deus não vai desistir<br>Ele está aqui pra te levantar se o mundo te fizer cair"
    ]
  },
  {
    "id": "flávio-vitor-jr.-enquanto-eu-te-adoro",
    "name": "Enquanto Eu Te Adoro",
    "artist": "Flávio Vitor Jr.",
    "youtube_url": "https://www.youtube.com/watch?v=3ynmTTyBg3w",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/flavio-vitor-jr/enquanto-eu-te-adoro/",
    "content": [
      "Eu vivo milagres todos os dias<br>Eu vivo promessas que eu nem mais pedia (2x)",
      "Enquanto eu Te adoro, Você vai me curando<br>Enquanto eu Te busco, Tua mão opera o que eu não consigo fazer<br>E sem eu perceber, vou sendo transformado (2x)",
      "Cura, Jesus<br>Cura, Jesus<br>Se o Senhor quiser<br>Se o Senhor quiser<br>Mas se não quiser, ainda assim Te adorarei (2x)",
      "Adorarei<br>Adorarei<br>Adorarei<br>Adorarei (2x)"
    ]
  },
  {
    "id": "fraternidade-o-caminho-pedi-e-vos-será-dado",
    "name": "Pedi e Vos Será Dado",
    "artist": "Fraternidade O Caminho",
    "youtube_url": "https://www.youtube.com/watch?v=vNZwH2lpXQA",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/fraternidade-caminho/1516847/",
    "content": [
      "Pedi e vos será dado<br>Buscai e encontrareis<br>Batei e vos será aberta<br>Pois todo aquele que pede, recebe<br>Quem busca, encontra<br>Quem bate, se abrirá",
      "Se abrirão as comportas do céu<br>E sobre ti a benção descerá"
    ]
  },
  {
    "id": "capella-piedade-de-nos",
    "name": "Piedade de Nós",
    "artist": "Capella",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/capella/piedade-de-nos/",
    "content": [
      "Senhor que viestes salvar<br>Os corações arrependidos<br>Piedade de nós, piedade de nós",
      "Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison",
      "Ó Cristo que viste chamar<br>Os pecadores humilhados<br>Piedade de nós, piedade de nós",
      "Criste Eleison<br>Criste Eleison<br>Criste Eleison<br>Criste Eleison",
      "Senhor que intercedeis por nós<br>Junto a Deus Pai que nos perdoa<br>Piedade de nós, piedade de nós",
      "Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison"
    ]
  },
  {
    "id": "frei-gilson-tu-és-o-centro",
    "name": "Tu És o Centro",
    "artist": "Frei Gilson",
    "youtube_url": "https://www.youtube.com/watch?v=FURNjcDNVd4",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/frei-gilson/tu-es-o-centro/",
    "content": [
      "Quero Te louvar, Te engrandecer<br>E proclamar Tua vitória em mim",
      "Ser todo Teu é o meu prazer<br>Te seguirei aonde fores, Senhor",
      "Tu és o centro da minha vida<br>És a razão da minha alegria<br>Não quero tirar os meus olhos de Ti<br>Quero que sejas o centro, Senhor",
      "Não vou mais tirar os meus olhos de Ti<br>Vou me apaixonar outra vez<br>Que o meu viver, Senhor, seja pra Te agradar<br>Nada mais vai ocupar meu coração"
    ]
  },
  {
    "id": "shalom-cordeiro-de-deus",
    "name": "Cordeiro de Deus",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/watch?v=janev45m3K4",
    "cifra_url": "https://www.moru.com.br/CIFRAS/cifras11.htm#_Toc186028251",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/cordeiro-de-jesus/",
    "content": [
      "Cordeiro de Deus que tirais o pecado do mundo<br>Tende Piedade!",
      "Cordeiro de Deus que tirais o pecado do mundo<br>Tende Piedade!",
      "Cordeiro de Deus que tirais o pecado do mundo",
      "Dai-nos a Paz! Dai-nos a Paz!<br>Dai-nos a vossa Paz! Dai-nos a Paz!<br>Dai-nos a Paz! Dai-nos a Paz!<br>Dai-nos a vossa Paz! Dai-nos a Paz!"
    ]
  },
  {
    "id": "catolicas-o-senhor-ressurgiu",
    "name": "O Senhor Ressurgiu!",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=pqw77Xaaedg",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/o-senhor-ressurgiu",
    "letra_url": "https://www.letras.mus.br/catolicas/o-senhor-ressurgiu",
    "content": [
      "O Senhor ressurgiu, aleluia, aleluia!<br>É o Cordeiro Pascal, aleluia, aleluia!<br>Imolado por nós, aleluia, aleluia!<br>É o Cristo, o Senhor, ele vive e venceu, aleluia!",
      "1. O Cristo, Senhor ressuscitou<br>A nossa esperança realizou<br>Vencida a morte para sempre<br>Triunfa a vida eternamente!",
      "2. O Cristo remiu a seus irmãos<br>Ao Pai os conduziu por sua mão<br>No Espírito Santo unida esteja<br>A família de Deus, que é a Igreja!",
      "3. O Cristo, nossa Páscoa, se imolou<br>Seu sangue da morte nos livrou<br>Incólumes o mar atravessamos<br>E à Terra prometida caminhamos!"
    ],
    "hinario_numero": "049"
  },
  {
    "id": "shalom-renova-o-mundo",
    "name": "Renova o Mundo",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/watch?v=H8JAvfoE7Nk",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-shalom/renova-o-mundo",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/renova-o-mundo",
    "content": [
      "Senhor, que Sois o caminho que conduz ao Pai<br>Tende piedade, tende piedade de nós",
      "Kyrie! Kyrie Eleison!<br>Kyrie Eleison!",
      "Cristo, que Sois a verdade que ilumina os povos<br>Tende piedade, tende piedade de nós",
      "Christe! Christe Eleison!<br>Christe Eleison!",
      "Senhor, que Sois a vida que renova o mundo<br>Tende piedade, tende piedade de nós",
      "Kyrie! Kyrie Eleison!<br>Kyrie Eleison!"
    ]
  },
  {
    "id": "este-e-o-dia-que-o-senhor-fez-para-nos",
    "name": "Salmo 117 - Este É o Dia Que o Senhor Fez Para Nós, Alegremo-nos e Nele Exultemos",
    "artist": "O Salmista",
    "youtube_url": "https://www.youtube.com/watch?v=9QRbFRGk02k",
    "cifra_url": "https://www.cifraclub.com.br/canal-salmodiai/este--o-dia-que-o-senhor-fez-para-nos-salmo-117-118-domingo-de-pascoa-ano-a",
    "letra_url": "https://www.letras.mus.br/o-salmista/salmo-117-este-e-o-dia-que-o-senhor-fez-para-nos-alegremo-nos-e-nele-exultemos",
    "content": [
      "Este é o dia que o Senhor fez para nós<br>Alegremo-nos e Nele exultemos!<br>Este é o dia que o Senhor fez para nós<br>Alegremo-nos e Nele exultemos!",
      "Dai graças ao Senhor, porque Ele é bom<br>Eterna é a sua misericórdia<br>A casa de Israel, agora, o diga<br>Eterna é a sua misericórdia",
      "Este é o dia que o Senhor fez para nós<br>Alegremo-nos e Nele exultemos!",
      "A mão direita do Senhor fez maravilhas<br>A mão direita do Senhor me levantou<br>Não morrerei, mas ao contrário, viverei<br>Para cantar as grandes obras do Senhor",
      "Este é o dia que o Senhor fez para nós<br>Alegremo-nos e Nele exultemos!",
      "A pedra que os pedreiros rejeitaram<br>Tornou-se agora a pedra angular<br>Pelo Senhor é que foi feito tudo isso<br>Que maravilhas ele fez a nossos olhos!",
      "Este é o dia que o Senhor fez para nós<br>Alegremo-nos e Nele exultemos!<br>Este é o dia que o Senhor fez para nós<br>Alegremo-nos e Nele exultemos!"
    ]
  },
  {
    "id": "fatima-souza-sequencia-pascal",
    "name": "Sequencia Pascal (part. Léo Mantovani)",
    "artist": "Fátima Souza",
    "youtube_url": "https://www.youtube.com/watch?v=iCLR06mIH0o",
    "cifra_url": "https://www.cifraclub.com.br/fatima-souza/sequencia-pascal-part-leo-mantovani",
    "letra_url": "https://www.letras.mus.br/fatima-souza/cantai-cristaos-afinal-sequencia-pascal-opcao-1/",
    "content": [
      "Cantai Cristãos, afinal<br>Salve, ó vítima pascal!<br>Cordeiro inocente, o Cristo<br>Abriu-nos do pai o aprisco",
      "Por toda ovelha imolado<br>Do mundo lava o pecado<br>Duelam forte e mais forte<br>É a vida que enfrenta a morte",
      "O Rei da vida, cativo<br>É morto, mas reina vivo!<br>Responde, pois, ó Maria<br>No teu caminho o que havia?",
      "Vi Cristo ressuscitado<br>O túmulo abandonado<br>Os anjos da cor do Sol<br>Dobrado ao chão o lençol",
      "O Cristo, que leva aos céus<br>Caminha à frente dos seus!<br>Ressuscitou de verdade<br>Ó Rei, ó Cristo, piedade",
      "O Cristo, que leva aos céus<br>Caminha à frente dos seus!<br>Ressuscitou de verdade<br>Ó Rei, ó Cristo, piedade"
    ],
    "hinario_numero": "273"
  },
  {
    "id": "shalom-ao-ouvir-tua-voz",
    "name": "Ao Ouvir Tua Voz",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/watch?v=Qc-nle3oT9o",
    "cifra_url": "https://www.cifraclub.com.br/missionario-shalom/ao-ouvir-tua-voz",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/1333296",
    "content": [
      "Aleluia! Aleluia!<br>Aleluia! Aleluia!",
      "Ao ouvir tua voz<br>Nosso coração se encheu de alegria<br>E com júbilo sem fim nós cantaremos<br>A tua paz!",
      "Aleluia! Aleluia!<br>Aleluia! Aleluia!",
      "Ao ouvir tua voz<br>Nosso coração se encheu de alegria<br>E com júbilo sem fim nós cantaremos<br>A tua paz!",
      "Aleluia! Aleluia!<br>Aleluia! Aleluia!"
    ]
  },
  {
    "id": "shalom-um-so-corpo",
    "name": "Um Só Corpo",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/watch?v=O3-HR7Pj48U",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-shalom/um-so-corpo",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/um-so-corpo",
    "content": [
      "Felizes os que vêm ao banquete do Senhor!<br>Em sua mesa somos irmãos<br>Um só corpo e coração",
      "O teu corpo é alimento<br>Repartido no meio de nós<br>O milagre que nos sustenta<br>Nos permite tocar o céu",
      "O teu sangue nos traz a vida<br>Que floresce no lenho da cruz<br>Sacrifício que nos transforma<br>Realiza em nós a paz",
      "Tua Igreja exultante espera<br>O banquete que não findará<br>No teu corpo e no teu sangue<br>O mistério do Amor se dá"
    ]
  },
  {
    "id": "marco-frisina-anima-christi",
    "name": "Anima Christi",
    "artist": "Marco Frisina",
    "youtube_url": "https://www.youtube.com/watch?v=cDxC1lk2Hx0",
    "cifra_url": "https://www.cifraclub.com.br/marco-frisina/anima-christi-alma-de-cristo",
    "letra_url": "https://www.letras.mus.br/marco-frisina/1270419",
    "content": [
      "Anima Christi, sanctifica me<br>Corpus Christi, salva me<br>Sanguis Christi, inebria me<br>Aqua lateris Christi, lava me",
      "Passio Christi, conforta me<br>O bone Iesu, exaudi me<br>Intra vulnera tua<br>Absconde, absconde me",
      "Anima Christi, sanctifica me<br>Corpus Christi, salva me<br>Sanguis Christi, inebria me<br>Aqua lateris Christi, lava me",
      "Ne permittas a te me separari<br>Ab hoste maligno defende me<br>In hora mortis meae<br>Voca me, voca me",
      "Anima Christi, sanctifica me<br>Corpus Christi, salva me<br>Sanguis Christi, inebria me<br>Aqua lateris Christi, lava me",
      "Et iube me venire ad te<br>Ut cum Sanctis tuis laudem te<br>Per infinita saecula<br>Saeculorum, amen",
      "Anima Christi, sanctifica me<br>Corpus Christi, salva me<br>Sanguis Christi, inebria me<br>Aqua lateris Christi, lava me"
    ],
    "hinario_numero": "207"
  },
  {
    "id": "shalom-ressuscitou",
    "name": "Ressuscitou",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/watch?v=G8pXfSVMBas",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-shalom/ressuscitou",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/1324388",
    "content": [
      "Novo dia surgiu<br>E o povo que andava nas trevas viu<br>Uma intensa luz, teu clarão<br>Tua glória a resplandecer<br>Novo povo a trilhar<br>Um caminho aberto por tuas mãos<br>Obra nova enfim<br>Já podemos ver, nova criação<br>Somos nós este povo alcançado por tua luz<br>Fruto da tua obra na cruz",
      "O Senhor, nosso Deus<br>Que merece o louvor, todo nosso amor<br>É o Rei que venceu<br>Ao Cordeiro a vitória, o poder, honra e glória",
      "O Senhor, nosso Deus<br>Que merece o louvor, todo nosso amor<br>É o Rei que venceu<br>Ao Cordeiro a vitória, o poder, honra e glória<br>Ressuscitou<br>Ressuscitou",
      "Um só povo, um só corpo, um só canto pra Teu louvor<br>Tua Igreja, tua esposa celebra o Teu amor<br>Soberano<br>Majestoso<br>Glorioso<br>Vencedor!<br>Todos juntos<br>Povo em festa<br>Num banquete que não findará",
      "O Senhor, nosso Deus<br>Que merece o louvor, todo nosso amor<br>É o Rei que venceu<br>Ao Cordeiro a vitória, o poder, honra e glória",
      "O Senhor, nosso Deus<br>Que merece o louvor, todo nosso amor<br>É o Rei que venceu<br>Ao Cordeiro a vitória, o poder, honra e glória<br>Ressuscitou!<br>Ressuscitou!",
      "Um só povo, um só corpo, um só canto pra Teu louvor<br>(Teu louvor)<br>Tua Igreja, tua esposa celebra o Teu amor<br>(Teu amor, Teu amor, Teu amor)<br>Soberano! (Soberano)<br>Majestoso! (Majestoso)<br>Glorioso! Vencedor! (Vencedor)<br>Todos juntos<br>Povo em festa<br>Num banquete que não findará<br>(Que não findará)",
      "O Senhor, nosso Deus<br>Que merece o louvor, todo nosso amor<br>É o Rei que venceu<br>Ao Cordeiro a vitória, o poder, honra e glória",
      "O Senhor, nosso Deus<br>Que merece o louvor, todo nosso amor (que merece todo louvor)<br>É o Rei que venceu<br>Ao Cordeiro a vitória, o poder, honra e glória",
      "Ressuscitou!<br>(Ressuscitou, ressuscitou, ressuscitou)<br>Ressuscitou!<br>(Ressuscitou, ressuscitou)"
    ]
  },
  {
    "id": "padre-reginaldo-manzotti-pelo-nome-(as-muralhas-vão-cair)",
    "name": "Pelo Nome (As Muralhas Vão Cair)",
    "artist": "Padre Reginaldo Manzotti",
    "youtube_url": "https://www.youtube.com/watch?v=jWo0hu6ljWM",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/padre-reginaldo-manzotti/pelo-nome-as-muralhas-vao-cair",
    "content": [
      "O mar vai se abrir pelo nome<br>A igreja atravessar pelo nome<br>De pés enxutos vão estar pelo nome<br>Pelo nome de Jesus",
      "As muralhas vão cair pelo nome<br>O inferno estremecer pelo nome<br>Todo mal vai sucumbir pelo nome<br>Pelo nome de Jesus, pelo nome de Jesus",
      "Canta Igreja, uma nova canção<br>E recebe do Espírito uma Nova Unção<br>Canta Igreja, uma nova canção<br>E recebe do Espírito uma Nova Unção",
      "Os Milagres vão surgir pelo nome<br>O Cego enxergar pelo nome<br>O Paralítico vai andar pelo nome<br>Pelo nome de Jesus",
      "O Leproso vai sarar pelo nome<br>Todo sangue estancar pelo nome<br>Toda igreja vai louvar pelo nome<br>Pelo nome de Jesus, pelo nome de Jesus",
      "Canta Igreja, uma nova canção<br>E recebe do Espírito uma Nova Unção<br>Canta Igreja, uma nova canção<br>E recebe do Espírito uma Nova Unção"
    ]
  },
  {
    "id": "eliana-ribeiro-enviai",
    "name": "Enviai",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/watch?v=qBpYmwwGSVI",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/eliana-ribeiro/1601964/",
    "content": [
      "Vem, Espírito de amor<br>Reacender a chama que se apagou<br>Reinflamar os corações com línguas de fogo",
      "Vem, Espírito de amor<br>Recriar o que o mundo destruiu<br>Reavivar em nós o primeiro amor",
      "Como em Pentecostes, vem viver em nós<br>Nos unindo à criação<br>A Deus clamaremos",
      "Enviai Teu Santo Espírito, Senhor<br>E renovai a face da Terra<br>Enviai Teu Santo Espírito, Senhor<br>E renovai a face da Terra",
      "Vem, Espírito de amor<br>Recriar o que o mundo destruiu<br>Reavivar em nós o primeiro amor",
      "Como em Pentecostes, vem viver em nós<br>Nos unindo à criação<br>A Deus clamaremos",
      "Enviai Teu Santo Espírito, Senhor<br>E renovai a face da Terra<br>Enviai Teu Santo Espírito, Senhor<br>E renovai a face da Terra",
      "Enviai Teu Santo Espírito, Senhor<br>E renovai a face da Terra<br>Enviai Teu Santo Espírito, Senhor<br>E renovai a face da Terra"
    ]
  },
  {
    "id": "diante-do-trono-águas-purificadoras",
    "name": "Águas Purificadoras",
    "artist": "Diante do Trono",
    "youtube_url": "https://www.youtube.com/watch?v=e-QIQWy43wk",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/diante-do-trono/80790/",
    "content": [
      "Existe um rio, Senhor<br>Que flui do Teu grande amor<br>Águas que correm do trono<br>Águas que curam, que limpam",
      "Por onde o rio passar<br>Tudo vai transformar<br>Pois leva a vida do próprio Deus<br>E este rio está neste lugar",
      "Quero beber do Teu rio, Senhor<br>Sacia a minha sede<br>Lava o meu interior<br>Eu quero fluir em Tuas águas<br>Eu quero beber da Tua fonte<br>Fonte de águas vivas",
      "Tu és a fonte, Senhor"
    ]
  },
  {
    "id": "suely-façanha-com-poesia",
    "name": "Com Poesia",
    "artist": "Suely Façanha",
    "youtube_url": "https://www.youtube.com/watch?v=CoQZPTlAimI",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/suely-facanha/804207/",
    "content": [
      "Ah quem dera com palavras explicar o amor<br>Ah quisera com poesia comparar seu valor",
      "É como as águas da chuva caindo ao encontro do mar<br>Tornando-se um só<br>Como a águia nos braços do vento vai<br>Ou a rosa e os raios de sol<br>Nosso amor assim será",
      "Deus é nosso horizonte nós dois o céu e a terra<br>Ele uniu nossas vidas e fez sagrada nossa família<br>Mais que a glória de um homem<br>Bem mais que as dores e o que vier<br>Deus será nossa força nossa alegria<br>Sustento da nossa fé",
      "E pra sempre eu serei tua Maria<br>E para mim serás meu José"
    ]
  },
  {
    "id": "mensagem-brasil-laços-de-amor",
    "name": "Laços de Amor",
    "artist": "Mensagem Brasil",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=30",
    "letra_url": "https://www.letras.mus.br/mensagem-brasil/475582/",
    "content": [
      "Senhor, nos escolheste desde sempre<br>E conduziste o nosso caminhar<br>Com laços de amor nos envolveste<br>Criaste-nos somente para amar",
      "Pois somos Teus, sim, somos Teus<br>Nossas vidas Te entregamos, ó Senhor<br>Pois somos Teus, somente Teus<br>Abençoai hoje e sempre o nosso amor",
      "Cuidaste dos detalhes com carinho<br>Em cada passo, em cada decisão<br>Senhor, Tu és presença no caminho<br>A Ti nosso louvor, nossa canção",
      "Pois somos Teus, sim, somos Teus<br>Nossas vidas Te entregamos, ó Senhor<br>Pois somos Teus, somente Teus<br>Abençoai hoje e sempre o nosso amor, hoo"
    ]
  },
  {
    "id": "voz-da-verdade-o-escudo",
    "name": "O Escudo",
    "artist": "Voz da Verdade",
    "youtube_url": "https://www.youtube.com/watch?v=9GMkZ3FX2sI",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/voz-da-verdade/192851/",
    "content": [
      "Por toda a minha vida<br>Ó Senhor, Te louvarei<br>Pois meu fôlego é a Tua vida<br>E nunca me cansarei",
      "Posso ouvir a Tua voz<br>É mais doce do que o mel<br>Que me tira desta cova<br>E me leva até o céu",
      "Já vi fogo e terremotos<br>Vento forte que passou<br>Já vivi tantos perigos<br>Mas Tua voz me acalmou",
      "Tu dás ordem às estrelas<br>E ao mar, os seus limites<br>Eu me sinto tão seguro<br>No teu colo, ó Altíssimo",
      "Não há ferrolhos, nem portas<br>Que se fechem diante da Tua voz<br>Não há doenças, nem culpa<br>Que fiquem de pé diante de nós<br>E a tempestade se acalma<br>Na voz Daquele que tudo criou<br>Pois Tua palavra é pura<br>Escudo para os que n'Ele creem",
      "Não há ferrolhos, nem portas<br>Que se fechem diante da Tua voz<br>Não há doenças, nem culpa<br>Que fiquem de pé diante de nós<br>E a tempestade se acalma<br>Na voz Daquele que tudo criou<br>Pois Sua palavra é pura<br>Escudo para os que n'Ele creem"
    ]
  },
  {
    "id": "músicas-católicas-tão-sublime-sacramento",
    "name": "Tão Sublime Sacramento",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=wox-PHXYnoo",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=266",
    "letra_url": "https://www.letras.mus.br/catolicas/1169086",
    "content": [
      "Tão sublime sacramento<br>Adoremos neste altar<br>Pois o Antigo Testamento<br>Deu ao Novo seu lugar<br>Venha a fé, por suplemento<br>Os sentidos completar",
      "Ao eterno Pai cantemos<br>E a Jesus, o Salvador<br>Ao Espírito exaltemos<br>Na Trindade eterno amor<br>Ao Deus uno e trino demos<br>A alegria do louvor",
      "Amém! Amém!"
    ],
    "hinario_numero": "227"
  },
  {
    "id": "músicas-católicas-agora-o-tempo-se-cumpriu",
    "name": "Agora o Tempo Se Cumpriu",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=Gq0bmEXYWFY",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/agora-o-tempo-se-cumpriu",
    "content": [
      "Agora o tempo se cumpriu<br>O reino já chegou<br>Irmãos, convertam-se<br>E creiam firmes no evangelho!",
      "Feliz aquele homem que não anda<br>Conforme os conselhos dos perversos",
      "Agora o tempo se cumpriu<br>O reino já chegou<br>Irmãos, convertam-se<br>E creiam firmes no evangelho!",
      "Quem não entra no caminho dos malvados<br>Nem junto aos zombadores vai sentar-se",
      "Agora o tempo se cumpriu<br>O reino já chegou<br>Irmãos, convertam-se<br>E creiam firmes no evangelho!",
      "Mas encontra seu prazer na lei de Deus<br>E a medita, dia e noite, sem cessar",
      "Agora o tempo se cumpriu<br>O reino já chegou<br>Irmãos, convertam-se<br>E creiam firmes no evangelho!",
      "Eis que ele é semelhante a uma árvore<br>Que à beira da torrente está plantada",
      "Agora o tempo se cumpriu<br>O reino já chegou<br>Irmãos, convertam-se<br>E creiam firmes no evangelho!",
      "Ela sempre dá seus frutos a seu tempo<br>E jamais as suas folhas vão murchar",
      "Agora o tempo se cumpriu<br>O reino já chegou<br>Irmãos, convertam-se<br>E creiam firmes no evangelho!",
      "Pois Deus vigia o caminho dos eleitos<br>Mas a estrada dos malvados leva à morte",
      "Agora o tempo se cumpriu<br>O reino já chegou<br>Irmãos, convertam-se<br>E creiam firmes no evangelho!"
    ],
    "hinario_numero": "119"
  },
  {
    "id": "músicas-católicas-consagração-à-nossa-senhora",
    "name": "Consagração À Nossa Senhora",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=Xy6haZelsn0",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=133",
    "letra_url": "https://www.letras.mus.br/catolicas/1169030",
    "content": [
      "Ó, minha Senhora e também minha Mãe<br>Eu me ofereço inteiramente, todo a Vós<br>E em prova da minha devoção<br>Eu hoje Vos dou meu coração",
      "Consagro a Vós meus olhos, meus ouvidos, minha boca<br>Tudo o que sou desejo que a Vós pertença<br>Incomparável Mãe, guardai-me e defendei-me<br>Como coisa e propriedade Vossa, amém<br>Como coisa e propriedade Vossa, amém",
      "Ó, minha Senhora e também minha Mãe<br>Eu me ofereço inteiramente, todo a Vós<br>E em prova da minha devoção<br>Eu hoje Vos dou meu coração",
      "Consagro a Vós meus olhos, meus ouvidos, minha boca<br>Tudo o que sou desejo que a Vós pertença<br>Incomparável mãe, guardai-me e defendei-me<br>Como coisa e propriedade Vossa, amém<br>Como coisa e propriedade Vossa, amém"
    ]
  },
  {
    "id": "músicas-católicas-teu-sou",
    "name": "Teu Sou",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=hTHYLvHMn7E",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/1233477",
    "content": [
      "Eu não sou nada e do pó nasci<br>Mas Tu me amas e morrestes por mim<br>Diante da cruz, só posso exclamar<br>Teu sou, Teu sou",
      "Toma minhas mãos, Te peço<br>Toma meus lábios, Te amo<br>Toma minha vida, ó Pai<br>Teu sou, Teu sou",
      "Quando de joelhos, te olho ó Jesus<br>Vejo tua grandeza e minha pequenez<br>Que posso dar-Te eu? Só meu ser<br>Teu sou, Teu sou",
      "Toma minhas mãos, Te peço<br>Toma meus lábios, Te amo<br>Toma minha vida, ó Pai<br>Teu sou",
      "Toma minhas mãos, Te peço<br>Toma meus lábios, Te amo<br>Toma minha vida, ó Pai<br>Teu sou, Teu sou<br>Teu sou, Teu sou<br>Teu sou, Teu sou",
      "Teu sou"
    ]
  },
  {
    "id": "músicas-católicas-desamarrem-as-sandálias",
    "name": "Desamarrem As Sandálias",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/1831900",
    "content": [
      "Ao recebermos, Senhor<br>Tua presença sagrada<br>Pra confirmar Teu amor<br>Faz de nós Tua morada",
      "Surge um sincero louvor<br>Brota a semente plantada<br>Faz-nos seguir Teu caminho<br>Sempre trilhar Tua estrada",
      "Desamarrem as sandálias e descansem<br>Este chão é terra santa, irmãos meus<br>Venham, orem, comam, cantem, venham todos<br>E renovem a esperança no Senhor",
      "O Filho de Deus com o Pai<br>E o Espírito Santo<br>Nesta trindade, um só ser<br>Que pede a nós sermos santos",
      "Dai-nos, Jesus, Teu poder<br>De se doar sem medidas<br>Deixa que compreendamos<br>Que este é o sentido da vida",
      "Desamarrem as sandálias e descansem<br>Este chão é terra santa, irmãos meus<br>Venham, orem, comam, cantem, venham todos<br>E renovem a esperança no Senhor",
      "Ao virmos Te receber, nós Te pedimos, ó Cristo<br>Fazes vibrar nosso ser, indo ao encontro ao Pai Santo<br>Sem descuidar dos irmãos<br>Mil faces da Tua face, fazes que o coração sinta<br>A força da caridade",
      "Desamarrem as sandálias e descansem<br>Este chão é terra santa, irmãos meus<br>Venham, orem, comam, cantem, venham todos<br>E renovem a esperança no Senhor"
    ]
  },
  {
    "id": "cassiane-com-muito-louvor",
    "name": "Com Muito Louvor",
    "artist": "Cassiane",
    "youtube_url": "https://www.youtube.com/watch?v=6qmmG7v1eSk",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/cassiane/1247638",
    "content": [
      "Deus não rejeita oração, oração é alimento<br>Nunca vi um justo sem resposta ou ficar no sofrimento<br>Basta somente esperar o que Deus irá fazer<br>Quando Ele estende Suas mãos, é a hora de vencer",
      "Então, louve<br>Simplesmente louve<br>Tá chorando, louve<br>Precisando, louve<br>Tá sofrendo, louve<br>Não importa, louve<br>Seu louvor invade o céu",
      "Deus vai na frente abrindo o caminho<br>Quebrando as correntes, tirando os espinhos<br>Ordena aos anjos pra contigo lutar<br>Ele abre as portas pra ninguém mais fechar<br>Ele trabalha pra o que Nele confia<br>Caminha contigo de noite ou de dia<br>Erga suas mãos, sua bênção chegou<br>Comece a cantar com muito louvor<br>Com muito louvor, com muito louvor<br>Com muito louvor",
      "A gente precisa entender o que Deus está falando<br>Quando Ele fica em silêncio é porque está trabalhando<br>Basta somente esperar o que Deus irá fazer<br>Quando Ele estende Suas mãos, é a hora de vencer",
      "Então, louve (louve)<br>Simplesmente louve (louve)<br>Tá chorando, louve (louve)<br>Precisando, louve (louve)<br>Tá sofrendo, louve (louve)<br>Não importa, louve<br>Seu louvor invade o céu",
      "Deus vai na frente abrindo o caminho<br>Quebrando as correntes, tirando os espinhos<br>Ordena aos anjos pra contigo lutar<br>Ele abre as portas pra ninguém mais fechar<br>Ele trabalha pra o que Nele confia<br>Caminha contigo de noite ou de dia<br>Erga suas mãos, sua bênção chegou<br>Comece a cantar com muito louvor<br>Com muito louvor, com muito louvor<br>Com muito louvor",
      "Com muito louvor, com muito louvor<br>Com muito louvor, com muito louvor<br>Com muito louvor, com muito louvor<br>Com muito louvor, com muito louvor<br>(Com muito louvor, com muito louvor) adore ao Senhor<br>(Com muito louvor) exalte o Senhor<br>Cante ao Senhor com muito louvor"
    ]
  },
  {
    "id": "músicas-católicas-a-bíblia-é-a-palavra-de-deus",
    "name": "A Bíblia É a Palavra de Deus",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=4u93vTqze44",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=216",
    "letra_url": "https://www.letras.mus.br/catolicas/1893778",
    "content": [
      "A bíblia é a palavra de Deus<br>Semeada no meio do povo<br>Que cresceu e cresceu e nos transformou<br>Ensinando-nos viver num mundo novo",
      "Deus é bom, nos ensina a viver<br>Nos revela o caminho a seguir",
      "Só no amor partilhando seus dons<br>Sua presença iremos sentir",
      "A bíblia é a palavra de Deus<br>Semeada no meio do povo<br>Que cresceu e cresceu e nos transformou<br>Ensinando-nos viver num mundo novo",
      "Somos povo, o povo de Deus, e formamos<br>O reino de irmãos",
      "E a palavra que viva<br>Nos guia e alimenta<br>A nossa união",
      "A bíblia é a palavra de Deus<br>Semeada no meio do povo<br>Que cresceu e cresceu e nos transformou<br>Ensinando-nos viver num mundo novo"
    ]
  },
  {
    "id": "músicas-católicas-a-ele-a-glória",
    "name": "A Ele a Glória",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=8Z4RxbpT8aw",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=117",
    "letra_url": "https://www.letras.mus.br/catolicas/1109358",
    "content": [
      "Alfa, ômega, princípio e fim<br>Sim ele é, sim ele é<br>Sim ele é, sim ele é",
      "Lírio do vale, estrela da manhã<br>Para sempre cantarei o seu louvor<br>Lírio do vale, estrela da manhã",
      "A ele a glória, a ele o louvor<br>A ele o domínio, ele é o Senhor",
      "A ele a glória, a ele o louvor<br>A ele o domínio, ele é o Senhor",
      "A ele a glória, a ele o louvor<br>A ele o domínio, ele é o Senhor",
      "A ele a glória, a ele o louvor<br>A ele o domínio, ele é o Senhor"
    ]
  },
  {
    "id": "músicas-católicas-a-viagem",
    "name": "A Viagem",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=1ODIN9pdRHo",
    "cifra_url": "https://www.moru.com.br/CIFRAS/cifras11.htm#_Toc186028195",
    "letra_url": "https://www.letras.mus.br/catolicas/1109385",
    "content": [
      "A viagem",
      "Eu vim de longe pra encontrar o meu caminho<br>Tinha um sorriso e o sorriso ainda valia<br>Achei difícil a viagem até aqui, mas eu cheguei, mas eu cheguei",
      "Eu vim depressa, eu não vim de caminhão<br>Eu vim a jato neste asfalto e nesse chão<br>Achei difícil a viagem até aqui, mas eu cheguei, mas eu cheguei",
      "Eu vim por causa daquilo que não se vê<br>Vim nu, descalço, sem dinheiro e o pior<br>Achei difícil a viagem até aqui, mas eu cheguei, mas eu cheguei",
      "Eu tive ajuda de quem você não acredita<br>Tive a esperança de chegar até aqui<br>Vim caminhando, aqui estou, me decidi: Eu vou ficar, eu vou ficar"
    ]
  },
  {
    "id": "músicas-católicas-abraço-de-pai",
    "name": "Abraço de Pai",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=Tnm0TwM8TCo",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=26",
    "letra_url": "https://www.letras.mus.br/catolicas/1265638",
    "content": [
      "Quanto eu esperei, ansioso queria te ver<br>E te falar o que há em mim, já não podia me conter.<br>Me decidi, Senhor, hoje quero rasgar meu viver<br>E te mostrar meu coração, tudo o que tenho e sou.",
      "E por mais que me falem, não vou desistir<br>Eu sei que nada sou, por isso estou aqui.<br>Mas eu sei que o amor que o Senhor tem por mim<br>É muito mais que o meu, sou gota derramada no mar.",
      "Quanto tempo também o Senhor me esperou<br>Nas tardes encontrou saudade em meu lugar.<br>Mas ao me ver na estrada ao longe voltar<br>Num salto se alegrou e foi correndo me encontrar.",
      "E não me perguntou nem por onde eu andei<br>Dos bens que eu gastei, mais nada me restou.<br>Mas olhando em meus olhos somente me amou<br>E ao me beijar, me acolheu num abraço de pai."
    ]
  },
  {
    "id": "músicas-católicas-alegres-vamos-à-casa-do-pai",
    "name": "Alegres Vamos À Casa do Pai",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=37",
    "letra_url": "https://www.letras.mus.br/catolicas/1893775",
    "content": [
      "Alegres vamos à casa do Pai<br>E na alegria cantar Seu louvor!<br>Em sua casa, somos felizes<br>Participamos da ceia do amor",
      "A alegria nos vem do Senhor<br>Seu amor nos conduz pela mão<br>Ele é luz que ilumina o seu povo<br>Com segurança lhe dá a salvação",
      "O Senhor nos concede os seus bens<br>Nos convida à sua mesa sentar<br>E partilha conosco o seu Pão<br>Somos irmãos ao redor deste altar",
      "Voltarei sempre à casa do Pai<br>De meu Deus cantarei o louvor<br>Só será bem feliz uma vida<br>Que busque a Deus como fonte de amor"
    ]
  },
  {
    "id": "músicas-católicas-aleluia,-ponho-me-a-ouvir",
    "name": "Aleluia, Ponho-me a Ouvir",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=l_XTo_ydR84",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/aleluia-ponho-me-a-ouvir",
    "content": [
      "Aleluia, aleluia, aleluia, aleluia<br>Ponho-me a ouvir o que o senhor dirá<br>Ele vai falar, vai falar de paz<br>Pela minha voz e pelas minhas mãos<br>Jesus Cristo vai, vai falar de paz!"
    ]
  },
  {
    "id": "músicas-católicas-amar-te-mais",
    "name": "Amar-te Mais",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=HY-hISwSkBc",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=89",
    "letra_url": "https://www.letras.mus.br/catolicas/1109399",
    "content": [
      "Amar-te mais que a mim mesmo<br>Amar-te mais que tudo que há aqui<br>Amar-te mais que aos mais queridos<br>Amar-te e dar a vida só por ti",
      "Amar-te mais que a mim mesmo<br>Amar-te mais que tudo que há aqui<br>Amar-te mais que aos mais queridos<br>Amar-te e dar a vida só por ti",
      "Com minhas forças<br>Com minha alma, de todo coração<br>Viverei eu, só pra te amar<br>Amar-te, amar-te<br>Amar-te e dar a vida só por ti"
    ]
  },
  {
    "id": "músicas-católicas-antes-da-morte-e-ressurreição",
    "name": "Antes da Morte e Ressurreição",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=Ll9b6ODrVsA",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/1704938",
    "content": [
      "Antes da morte e ressurreição de Jesus<br>Ele, na ceia, quis se entregar<br>Deu-se em comida e bebida pra nos salvar",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "Para lembrarmos a morte, a cruz do Senhor<br>Nós repetimos, como Ele fez<br>Gestos, palavras, até que volte outra vez",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "Este banquete alimenta o amor dos irmãos<br>E nos prepara pra glória do céu<br>Ele é força na caminhada pra Deus",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "Eis o pão vivo mandado a nós por Deus Pai<br>Quem o recebe, não morrerá<br>No último dia, vai ressurgir, viverá",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "Cristo está vivo, ressuscitou para nós<br>Esta verdade vai anunciar<br>A toda Terra, com alegria, cantar",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão",
      "E quando amanhecer<br>O dia eterno, a plena visão<br>Ressurgiremos por crer<br>Nesta vida escondida no pão"
    ],
    "hinario_numero": "122"
  },
  {
    "id": "músicas-católicas-bendito-és-tu",
    "name": "Bendito És Tu",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=8P2WP27YuMQ",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/bendito-es-tu-o-deus-criador",
    "content": [
      "Bendito és tu, ó, Deus criador<br>Revestes o mundo da mais fina flor<br>Restauras o fraco que a Ti se confia<br>E junto aos irmãos, em paz o envias",
      "Ó, Deus do universo, és Pai e Senhor<br>Por Tua bondade, recebe o louvor<br>Ó, Deus do universo, és Pai e Senhor<br>Por Tua bondade, recebe o louvor",
      "Bendito és tu, ó, Deus Criador<br>Por quem aprendeu o gesto de amor<br>Colher a fartura e ter a beleza<br>De ser a partilha dos frutos na mesa",
      "Ó, Deus do universo, és Pai e Senhor<br>Por Tua bondade, recebe o louvor<br>Ó, Deus do universo, és Pai e Senhor<br>Por Tua bondade, recebe o louvor"
    ],
    "hinario_numero": "081"
  },
  {
    "id": "canção-nova-tão-perto-de-mim",
    "name": "Tão Perto de Mim",
    "artist": "Canção Nova",
    "youtube_url": "https://www.youtube.com/watch?v=niw1I7lplhU",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/cancao-nova/423919",
    "content": [
      "Tão perto de mim<br>Tão perto de mim<br>Que até o posso tocar<br>Jesus está aqui",
      "Falarei sem medo ao ouvido<br>E contarei as coisas que há em mim<br>E que só a ele interessarão<br>Ele é o mais bonito para mim",
      "Tão perto de mim<br>Tão perto de mim<br>Que até o posso tocar<br>Jesus está aqui",
      "Não busque a Cristo lá no alto<br>Nem o busque na escuridão<br>Bem perto de ti, em teu coração<br>Podes adorar a teu Senhor",
      "Tão perto de mim<br>Tão perto de mim<br>Que até o posso tocar<br>Jesus está aqui",
      "Olha a teu lado caminhando<br>Passeando entre a multidão<br>Muitos cegos são, porque não o vêem<br>Cegos de cegueira espiritual",
      "Tão perto de mim<br>Tão perto de mim<br>Que até o posso tocar<br>Jesus está aqui"
    ]
  },
  {
    "id": "músicas-católicas-caminhando-com-maria",
    "name": "Caminhando Com Maria",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=DCU6Q0vSpwc",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/1609909",
    "content": [
      "Santa Mãe Maria, nessa travessia<br>Cubra-nos teu manto cor de anil<br>Guarda nossa vida, Mãe Aparecida<br>Santa Padroeira do Brasil",
      "Ave, Maria! Ave, Maria!<br>Ave, Maria! Ave, Maria!",
      "Com amor divino guarda os peregrinos<br>Nesta caminhada para o além<br>Dá-lhes companhia, pois também um dia foste<br>Peregrina de Belém",
      "Ave, Maria! Ave, Maria!<br>Ave, Maria! Ave, Maria!",
      "Mulher peregrina, força feminina<br>A mais importante que existiu<br>Com justiça, queres que nossas mulheres<br>Sejam construtoras do Brasil",
      "Ave, Maria! Ave, Maria!<br>Ave, Maria! Ave, Maria!",
      "Com seus passos lentos<br>Enfrentando os ventos quando sopram noutra direção<br>Toda a mãe Igreja pede que tu sejas<br>Companheira de libertação",
      "Ave, Maria! Ave, Maria!<br>Ave, Maria! Ave, Maria!"
    ]
  },
  {
    "id": "músicas-católicas-como-são-belos",
    "name": "Como São Belos",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=jkKHldH9aqg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=127",
    "letra_url": "https://www.letras.mus.br/catolicas/1169029",
    "content": [
      "Como são belos os pés do mensageiro que anuncia a paz<br>Como são belos os pés do mensageiro que anuncia o Senhor<br>Ele vive, Ele reina, Ele é Deus e Senhor<br>Ele vive, Ele reina, Ele é Deus e Senhor<br>O meu Senhor chegou com toda Glória, vivo Ele está, Ele está<br>Bem junto a nós, Seu Corpo Santo a nos tocar. E vivo eu sei, Ele está<br>Ele vive, Ele reina, Ele é Deus e Senhor<br>Ele vive, Ele reina, Ele é Deus e Senhor",
      "Como são belos os pés do mensageiro que anuncia a paz<br>Como são belos os pés do mensageiro que anuncia o Senhor<br>Ele vive, Ele reina, Ele é Deus e Senhor<br>Ele vive, Ele reina, Ele é Deus e Senhor<br>O meu Senhor chegou com toda Glória, vivo Ele está, Ele está<br>Bem junto a nós, Seu Corpo Santo a nos tocar. E vivo eu sei, Ele está<br>Ele vive, Ele reina, Ele é Deus e Senhor<br>Ele vive, Ele reina, Ele é Deus e Senhor"
    ]
  },
  {
    "id": "músicas-católicas-cristãos,-vinde-todos",
    "name": "Cristãos, Vinde Todos",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=PoE_NK-bRDM",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/1332909",
    "content": [
      "Cristãos, vinde todos, com alegres cantos<br>Oh! Vinde, oh! Vinde até Belém<br>Vede nascido, vosso Rei eterno",
      "Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>O Salvador!",
      "Humildes pastores deixam seus rebanhos<br>E alegres acorrem ao Rei dos céus<br>Nós, igualmente, cheios de alegria",
      "Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>O Salvador!",
      "O Deus invisível de eternal grandeza<br>Sob véus de humildade, podemos ver<br>Deus pequenino, Deus envolto em faixas!",
      "Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>O Salvador!",
      "Nasceu em pobreza, repousando em palhas<br>O nosso afeto lhe vamos dar<br>Tanto amou-nos! Quem não há de amá-lo?",
      "Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>O Salvador!",
      "A estrela do Oriente conduziu os Magos<br>E a este Mistério envolve em luz<br>Tal claridade, também, seguiremos",
      "Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>Oh! Vinde, adoremos!<br>O Salvador!"
    ],
    "hinario_numero": "134"
  },
  {
    "id": "músicas-católicas-deus-existe",
    "name": "Deus Existe",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=64",
    "letra_url": "https://www.letras.mus.br/catolicas/1169036",
    "content": [
      "Deus existe e eu o posso tocar, se a ele entregar o meu<br>coração pois e nele que se encontra a Salvação",
      "Quero saber porque não acreditas quero saber porque não o<br>tens como teu Senhor porque não aceitas que existe uma força<br>que move-nos para o bem que fé você tem? a fé que<br>convém! Mas não é de conveniência que vive o cristão sua<br>vivência está naquele que morreu por nós irmão",
      "Deus existe e Ele está no meio de nós e por nós se deu numa<br>cruz pra pagar os nossos pecados de incrédulos cristãos<br>Deus existe e eu o posso tocar, se a ele entregar o meu<br>coração pois e nele que se encontra a Salvação",
      "SOLO:",
      "Mas não é de conveniência que vive o cristão sua vivência<br>está naquele que morreu por nós irmão<br>REPETE Refrão 2 VEZES<br>SOLO FINAL:",
      "DEUS EXISTE",
      "Deus existe e eu o posso tocar, se a ele entregar o meu<br>coração pois e nele que se encontra a Salvação",
      "Quero saber porque não acreditas quero saber porque não o<br>tens como teu Senhor porque não aceitas que existe uma força<br>que move-nos para o bem que fé você tem? a fé que<br>convém! Mas não é de conveniência que vive o cristão sua<br>vivência está naquele que morreu por nós irmão",
      "Deus existe e Ele está no meio de nós e por nós se deu numa<br>cruz pra pagar os nossos pecados de incrédulos cristãos<br>Deus existe e eu o posso tocar, se a ele entregar o meu<br>coração pois e nele que se encontra a Salvação",
      "SOLO:",
      "Mas não é de conveniência que vive o cristão sua vivência<br>está naquele que morreu por nós irmão<br>REPETE Refrão 2 VEZES"
    ]
  },
  {
    "id": "músicas-católicas-deus-do-impossível",
    "name": "Deus do Impossível",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=217",
    "letra_url": "https://www.letras.mus.br/catolicas/1896996",
    "content": [
      "O meu Deus é o Deus do impossível.<br>Iavé, Jireh.<br>O grande El Shadday,<br>Que abriu o mar vermelho e ao seu povo fez passar.<br>Que da rocha água limpa fez brotar.",
      "O meu Deus é o Deus do impossível.<br>Que liberta encarcerados das prisões, faz da estéril mãe de filhos, restaura a alma dos feridos e dilata o amor nos corações.",
      "Que dá vista aos cegos e aos surdos faz ouvir.<br>Faz a tempestade se acalmar.<br>Andou por sobre o mar e aos mudos fez falar,<br>Paralíticos e coxos fez andar.",
      "O meu Deus é o Deus do impossível.<br>É o mesmo hoje.<br>E sempre há de ser.<br>O meu Deus é o Deus do impossível.<br>E fará o impossível pra você.<br>E fará o impossível por você."
    ]
  },
  {
    "id": "músicas-católicas-deus-trino",
    "name": "Deus Trino",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=255",
    "letra_url": "https://www.letras.mus.br/catolicas/1931846",
    "content": [
      "Em nome do Pai<br>em nome do Filho<br>do Espírito Santo é que estamos aqui",
      "Em nome do Pai<br>em nome do Filho<br>do Espírito Santo é que estamos aqui.",
      "Para louvar agradecer, te bem dizer e adorar<br>estamos aqui ao seu dispor<br>te aclamamos Deus Trino de amor !",
      "Lá,lálá,láia..."
    ]
  },
  {
    "id": "músicas-católicas-diante-do-rei",
    "name": "Diante do Rei",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=Or_b6_s_k0M",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=23",
    "letra_url": "https://www.letras.mus.br/catolicas/1930365",
    "content": [
      "Vem, senhor jesus<br>O coração já bate forte ao te ver<br>A tua graça hoje quero receber<br>Sem a benção do senhor não sei viver",
      "Vem, senhor jesus<br>Olhar o povo ao teu redor me faz lembrar<br>A multidão la no caminho a te esperar<br>Vem ó santo de israel<br>Passar também neste lugar",
      "(refrão)<br>É o rei! à nossa frente está<br>É feliz quem o adorar<br>É jesus, o nosso mestre,e rei<br>Bem aqui, tão perto se deixa encontrar<br>Diante do rei dos reis todo joelho se dobrará"
    ]
  },
  {
    "id": "músicas-católicas-eis-o-tempo-de-conversão",
    "name": "Eis o Tempo de Conversão",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=gzw4OxGVGoI",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=32",
    "letra_url": "https://www.letras.mus.br/catolicas/eis-o-tempo-de-conversao",
    "content": [
      "Eis o tempo de conversão<br>Eis o dia da salvação<br>Ao Pai voltemos, juntos andemos<br>Eis o tempo de conversão!",
      "Eis o tempo de conversão<br>Eis o dia da salvação<br>Ao Pai voltemos, juntos andemos<br>Eis o tempo de conversão!",
      "Os caminhos do Senhor<br>São verdade, são amor<br>Dirigi os passos meus<br>Em vós espero, oh Senhor!",
      "Ele guia ao bom caminho<br>Quem errou e quer voltar<br>Ele é bom, fiel e justo<br>Ele busca e vem salvar",
      "Eis o tempo de conversão<br>Eis o dia da salvação<br>Ao Pai voltemos, juntos andemos<br>Eis o tempo de conversão!",
      "Viverei com o Senhor<br>Ele é o meu sustento<br>Eu confio, mesmo quando<br>Minha dor não mais aguento",
      "Tem valor aos olhos Seus<br>Meu sofrer e meu morrer<br>Libertai o vosso servo<br>E fazei-o reviver!",
      "Eis o tempo de conversão<br>Eis o dia da salvação<br>Ao Pai voltemos, juntos andemos<br>Eis o tempo de conversão!"
    ],
    "hinario_numero": "023"
  },
  {
    "id": "músicas-católicas-estás-entre-nós",
    "name": "Estás Entre Nós",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=EWDYdJSLT_o",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=159",
    "letra_url": "https://www.letras.mus.br/catolicas/1212899",
    "content": [
      "Tu és minha vida, outro Deus não há<br>Tu és minha estrada, a minha verdade<br>Em tua Palavra eu caminharei, enquanto eu viver<br>E até quando tu quiseres<br>Já não sentirei temor, pois estás aqui<br>Tu estás no meio de nós",
      "Creio em ti, Senhor, vindo de Maria<br>Filho eterno e Santo, homem como nós<br>Tu morreste por amor, vivo estás em nós<br>Unidade Trina com o Espírito e o Pai<br>E um dia eu bem sei, tu retornarás<br>E abrirás o Reino dos Céus!",
      "Tu és minha força, outro Deus não há<br>Tu és minha paz, minha liberdade<br>Nada nessa vida nos separará<br>Em tuas mãos seguras minha vida guardarás<br>Eu não temerei o mal, tu me livrarás<br>E no teu perdão viverei!",
      "Ó Senhor da vida, creio sempre em ti!<br>Filho Salvador, eu espero em ti!<br>Santo Espírito de Amor, desce sobre nós<br>Tu de mil caminhos nos conduzes a uma fé<br>E por mil estradas onde andarmos nós<br>Qual semente nos levarás!"
    ]
  },
  {
    "id": "músicas-católicas-flor-do-carmelo",
    "name": "Flor do Carmelo",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/flor-do-carmelo",
    "content": [
      "Ó vinde, cristãos, louvar a Maria<br>Com um hino singelo e terna alegria!",
      "Flor do Carmelo, nossa alegria<br>Salve, salve Maria! Salve, salve Maria!",
      "Foi lá no Carmelo que a Virgem surgiu<br>Do mar numa nuvem Elias a viu",
      "Em chuva de graças a Mãe se mostrou<br>E todo o Carmelo feliz exultou!",
      "Agora o Bentinho que pende em sua mão<br>Conforta o caminho do meu coração!",
      "Vós todos que aflitos e tristes viveis<br>Na Virgem do Carmo consolo achareis!",
      "Valente marujo não vás soçobrar<br>Invoca a Maria, a Estrela do mar!"
    ]
  },
  {
    "id": "músicas-católicas-imaculada,-maria-de-deus",
    "name": "Imaculada, Maria de Deus",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=Ry0iQs39wIs",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/catolicas/imaculada",
    "content": [
      "Imaculada, Maria de Deus<br>Coração pobre acolhendo Jesus<br>Imaculada, Maria do povo<br>Mãe dos aflitos que estão junto à cruz",
      "Um coração que era sim para a vida<br>Um coração que era sim para o irmão<br>Um coração que era sim para Deus<br>Reino de Deus renovando este chão",
      "Imaculada, Maria de Deus<br>Coração pobre acolhendo Jesus<br>Imaculada, Maria do povo<br>Mãe dos aflitos que estão junto à cruz",
      "Olhos abertos pra sede do povo<br>Passo bem firme que o medo desterra<br>Mãos estendidas que os tronos renegam<br>Reino de Deus que renova esta terra",
      "Imaculada, Maria de Deus<br>Coração pobre acolhendo Jesus<br>Imaculada, Maria do povo<br>Mãe dos aflitos que estão junto à cruz",
      "Faça-se, ó Pai, Vossa plena vontade<br>Que os nossos passos se tornem memória<br>Do amor fiel que Maria gerou<br>Reino de Deus atuando na história",
      "Imaculada, Maria de Deus<br>Coração pobre acolhendo Jesus<br>Imaculada, Maria do povo<br>Mãe dos aflitos que estão junto à cruz"
    ],
    "hinario_numero": "242"
  },
  {
    "id": "adriana-arydes-colo-de-mãe",
    "name": "Colo de Mãe",
    "artist": "Adriana Arydes",
    "youtube_url": "https://www.youtube.com/watch?v=KqMqqFEDlQc",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=57",
    "letra_url": "https://www.letras.mus.br/adriana/219368",
    "content": [
      "Ave cheia de graça, bendita sejas mãe<br>Te amo com amor eterno, singelo de coração<br>Quero então colocar minha vida em tuas mãos<br>Sentir que podes ninar-me, mãezinha, com tua proteção",
      "Eu quero deixar que o teu plano em mim<br>Possa realizar sem limitações<br>E quero tentar, sem porém saber<br>Ser um pouquinho do que tu és",
      "Eu quero deixar que o teu plano em mim<br>Possa realizar sem limitações<br>E quero tentar, sem porém saber<br>Ser um pouquinho do que tu és"
    ]
  },
  {
    "id": "adriana-arydes-lindo-céu",
    "name": "Lindo Céu",
    "artist": "Adriana Arydes",
    "youtube_url": "https://www.youtube.com/watch?v=RaCbRfReXXk",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=396",
    "letra_url": "https://www.letras.mus.br/adriana/178755",
    "content": [
      "Por sobre as nuvens<br>Existe um lindo céu<br>Maravilhoso céu<br>Morada dos anjos",
      "Por sobre as nuvens<br>Existe um trono<br>Cujo rei está assentado<br>À direita de Deus",
      "Céu, lindo céu<br>É o lugar<br>Onde eu quero viver<br>Pra sempre",
      "Céu, lindo céu<br>É o lugar<br>Que o meu Deus preparou<br>Pra mim",
      "Céu, lindo céu<br>Onde com os anjos<br>Eu cantarei<br>Adorando ao Senhor",
      "Por sobre as nuvens<br>Existe um lindo céu<br>Maravilhoso céu<br>Morada dos anjos",
      "Por sobre as nuvens<br>Existe um trono<br>Cujo rei está assentado<br>À direita de Deus",
      "Céu, lindo céu<br>É o lugar<br>Onde eu quero viver<br>Pra sempre",
      "Céu, lindo céu<br>É o lugar<br>Que o meu Deus preparou<br>Pra mim",
      "Céu, lindo céu<br>Onde com os anjos<br>Eu cantarei<br>Adorando ao Senhor",
      "Oh, céu, lindo céu<br>É o lugar<br>Onde eu quero viver<br>Pra sempre",
      "Céu, lindo céu<br>É o lugar<br>Que o meu Deus preparou<br>Pra mim",
      "Céu, lindo céu<br>Onde com os anjos<br>Eu cantarei<br>Adorando ao Senhor"
    ]
  },
  {
    "id": "adriana-arydes-quem-perde-a-sua-vida-a-encontrará",
    "name": "Quem Perde a Sua Vida a Encontrará",
    "artist": "Adriana Arydes",
    "youtube_url": "https://www.youtube.com/watch?v=rBa6XUA_F3I",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=68",
    "letra_url": "https://www.letras.mus.br/adriana/178756",
    "content": [
      "Quem perde a sua vida por mim<br>A encontrará, a encontrará, a encontrará",
      "Quem deixa seu pai por mim<br>Sua mãe por mim<br>Me encontrará, me encontrará",
      "Não tenhas medo<br>Não tenhas medo<br>Eu estou aqui, eu estou aqui",
      "Quem deixa sua terra por mim<br>Seus bens por mim<br>Seus filhos por mim<br>Me encontrará",
      "Não tenhas medo<br>Eu conheço aqueles que elegi<br>Aqueles que elegi",
      "Não tenhas medo<br>Não tenhas medo<br>Eu estou aqui, eu estou aqui",
      "Quem perde a sua vida por mim<br>A encontrará, a encontrará, a encontrará"
    ]
  },
  {
    "id": "adriana-arydes-se-compreendesses-o-dom-de-deus",
    "name": "Se Compreendesses o Dom de Deus",
    "artist": "Adriana Arydes",
    "youtube_url": "https://www.youtube.com/watch?v=ri0wtLrEqy4",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=28",
    "letra_url": "https://www.letras.mus.br/adriana/205610",
    "content": [
      "Se compreendesses o Dom de Deus<br>Se compreendesses o amor que Deus tem por Ti<br>Se descobrisses o que Ele quer te presentear",
      "Se compreendesses como te amo<br>Se compreendesses como te amo<br>Deixarias de viver sem amor<br>Se compreendesses como te amo<br>Se compreendesses como te amo<br>Deixarias de mendigar qualquer amor<br>Se compreendesses como te amo, como te amo<br>Serias mais feliz",
      "Se compreendesses como te busco<br>Se compreendesses como te busco<br>Deixarias minha voz te alcançar<br>Se compreendesses como te busco<br>Se compreendesses como te busco<br>Deixarias que te falasse ao coração<br>Se compreendesses como te busco, como te busco<br>Escutarias mais minha voz",
      "Se compreendesses como te sonho<br>Pensarias mais em mim<br>Se compreendesses como te sonho<br>Buscarias o que tenho pensado para Ti<br>Se compreendesses como te sonho, como te sonho<br>Pensarias mais em mim"
    ]
  },
  {
    "id": "adriana-arydes-pra-te-louvar",
    "name": "Pra Te Louvar",
    "artist": "Adriana Arydes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=58",
    "letra_url": "https://www.letras.mus.br/adriana/221024",
    "content": [
      "Pra te louvar foi que eu nasci Senhor, eu sei<br>Pra te louvar um novo canto entoarei",
      "Minha canção será para exaltar teu Santo Nome<br>O meu viver será acorde Teu Senhor meu Deus",
      "Pra te louvar foi que eu nasci Senhor, eu sei<br>Pra te louvar um novo canto entoarei",
      "Minha canção será para exaltar Teu Santo Nome<br>O meu viver será acorde Teu Senhor meu Deus"
    ]
  },
  {
    "id": "adriana-arydes-nada-é-impossivel-para-ti",
    "name": "Nada É Impossivel Para Ti",
    "artist": "Adriana Arydes",
    "youtube_url": "https://www.youtube.com/watch?v=vFY6QVtM8AM",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=400",
    "letra_url": "https://www.letras.mus.br/adriana/409739",
    "content": [
      "Por que tenho medo<br>Se nada é impossível para ti?<br>Por que tenho medo<br>Se nada é impossível para ti?",
      "Por que tenho medo<br>Se nada é impossível para ti?<br>Por que tenho medo<br>Se nada é impossível para ti?",
      "Por que ficar triste<br>Se nada é impossível para ti?<br>Por que ficar triste<br>Se nada é impossível para ti?",
      "Por que ficar triste<br>Se nada é impossível para ti?<br>Por que ficar triste<br>Se nada é impossível para ti?",
      "Nada é impossível para ti<br>Nada é impossível para ti",
      "Por que duvidar<br>Se nada é impossível para ti?<br>Por que duvidar<br>Se nada é impossível para ti?",
      "Por que duvidar<br>Se nada é impossível para ti?<br>Por que duvidar<br>Se nada é impossível para ti?",
      "Nada é impossível para ti<br>Nada é impossível para ti",
      "Venceste a morte<br>Pois, nada é impossível para ti<br>Venceste a morte<br>Pois, nada é impossível para ti",
      "Venceste a morte<br>Pois, nada é impossível para ti<br>Venceste a morte<br>Pois, nada é impossível para ti",
      "Estás entre nós<br>E nada é impossível para ti<br>Estás entre nós<br>E nada é impossível para ti",
      "Estás entre nós<br>E nada é impossível para ti<br>Estás entre nós<br>E nada é impossível para ti",
      "Nada é impossível para ti<br>Nada é impossível para ti"
    ]
  },
  {
    "id": "adriana-arydes-glória-e-majestade",
    "name": "Glória e Majestade",
    "artist": "Adriana Arydes",
    "youtube_url": "https://www.youtube.com/watch?v=Elg1AVu3F98",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=399",
    "letra_url": "https://www.letras.mus.br/adriana/200874",
    "content": [
      "Deus criou o céu<br>Criou o mar, criou a terra<br>Tudo o que há",
      "Levantemos nossas mãos<br>Em louvor<br>Porque grande obra<br>Fez o senhor<br>Nos criou para adorar<br>E para sempre exaltar seu poder",
      "Quero render-te glória<br>A tua destra me conduz<br>Glória e majestade<br>Ao deus fiel<br>Glória, tua bondade cantarei!<br>Glória, eternamente renderei!"
    ]
  },
  {
    "id": "adriana-arydes-pacto-de-esperança",
    "name": "Pacto de Esperança",
    "artist": "Adriana Arydes",
    "youtube_url": "https://www.youtube.com/watch?v=0Wuv3ngH0Zg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=56",
    "letra_url": "https://www.letras.mus.br/adriana/221023",
    "content": [
      "Me surpreende Senhor<br>Achar-te tão pequeno em um humilde pão<br>Que minha boca pode triturar<br>E poder sentir dentro de mim um amigo de verdade",
      "Me surpreende Senhor<br>Que sendo Tu o maior possas aí estar<br>Demonstrando o quanto humilde és<br>Demonstrando como és capaz de amar",
      "Me alegra Senhor<br>Saber que sou chamado a tua celebração<br>Sentar-me à Tua mesa, e de coração<br>Selar contigo um pacto de esperança<br>De levar aos outros o teu pão da vida<br>E alegrar o coração que triste está"
    ]
  },
  {
    "id": "comunidade-católica-shalom-fogo-abrasador",
    "name": "Fogo Abrasador",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/1331909",
    "content": [
      "Se Tu inflamas o meu coração<br>Se Tu somente és a minha razão<br>De viver e amar<br>Em Tuas mãos minha vida está<br>Teu coração é onde quero morar<br>E unir-me em amor",
      "Como um fogo abrasador inflama<br>Faz subir Tuas centelhas de amor em chamas<br>Do Teu coração aberto meu Senhor",
      "Seja adorado pra sempre Senhor<br>Quero Te amar como amado eu sou<br>Em louvor me darei<br>Tua vontade e a minha uma só<br>Teu coração e o meu sejam um só<br>Movimento de amor",
      "Como um fogo abrasador inflama<br>Faz subir Tuas centelhas de amor em chamas<br>Do Teu coração aberto meu Senhor"
    ]
  },
  {
    "id": "jotta-a-descansarei",
    "name": "Descansarei",
    "artist": "Jotta A",
    "youtube_url": "https://www.youtube.com/watch?v=92jOsWJtU7w",
    "cifra_url": "https://www.cifraclub.com.br/jotta-a/descansarei",
    "letra_url": "https://www.letras.mus.br/jotta-a/1975981",
    "content": [
      "Cobre-me<br>Com Tuas mãos<br>Com poder<br>Vem me esconder, Senhor",
      "Se o trovão e o mar se erguendo vêm<br>Sobre a tempestade eu voarei<br>Sobre as águas Tu também és Rei<br>Descansarei, pois sei que és Deus",
      "Minh'alma está<br>Segura em Ti<br>Sabes bem<br>Que em Cristo firme estou",
      "Se o trovão e o mar se erguendo vêm<br>Sobre a tempestade eu voarei<br>Sobre as águas Tu também és Rei<br>Descansarei, pois sei que és Deus",
      "Se o trovão e o mar se erguendo vêm<br>Sobre a tempestade eu voarei<br>Sobre as águas Tu também és Rei<br>Descansarei, pois sei que és Deus",
      "Minh'alma está<br>Segura em Ti<br>Sabes bem<br>Que em Cristo firme estou",
      "Se o trovão e o mar se erguendo vêm<br>Sobre a tempestade eu voarei<br>Sobre as águas Tu também és Rei<br>Descansarei, pois sei que és Deus",
      "Se o trovão e o mar se erguendo vêm<br>Sobre a tempestade eu voarei<br>Sobre as águas Tu também és Rei<br>Descansarei, pois sei que és Deus",
      "Se o trovão e o mar se erguendo vêm<br>Sobre a tempestade eu voarei<br>Sobre as águas Tu também és Rei<br>Descansarei, pois sei que és Deus"
    ]
  },
  {
    "id": "pe.-fábio-de-melo-vou-cantar-teu-amor",
    "name": "Vou Cantar Teu Amor",
    "artist": "Pe. Fábio de Melo",
    "youtube_url": "https://www.youtube.com/watch?v=hTK6dAAde9w",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/vou-cantar-teu-amor",
    "letra_url": "https://www.letras.mus.br/pe-fabio-de-melo/1194764/",
    "content": [
      "Vou cantar Teu amor<br>Ser no mundo um farol<br>Eis-me aqui, Senhor<br>Vem abrir as janelas do meu coração",
      "E então falarei, imitando Tua voz<br>Creio em Ti, Senhor<br>Nas pegadas deixadas por Ti<br>Vou andar",
      "Vou falar do Teu coração<br>Com ternura nas mãos e na voz<br>Proclamar que a vida é bem mais<br>Do que aquilo que o mundo ensina, e cantar",
      "Cantar um canto ensinado por Deus<br>Com poesia, ensinar nossa fé<br>Plantar o chão, cultivar o amor<br>Como poetas que querem sonhar",
      "Pra realizar o que o Mestre ensinou<br>Viemos cear, restaurar o coração<br>Fonte de vida no altar a brotar<br>A nos alimentar",
      "Celebrar meu viver<br>Pra no mundo ser mais<br>Faz de mim, Senhor<br>Aprendiz da verdade, justiça e da paz",
      "Comungar Teu viver<br>Neste vinho, neste pão<br>Quero ser, Senhor<br>Novo homem nascido do Teu coração",
      "Vou falar do Teu coração<br>Com ternura nas mãos e na voz<br>Proclamar que a vida é bem mais<br>Do que aquilo que o mundo ensina, e cantar",
      "Cantar um canto ensinado por Deus<br>Com poesia, ensinar nossa fé<br>Plantar o chão, cultivar o amor<br>Como poetas que querem sonhar",
      "Pra realizar o que o Mestre ensinou<br>Viemos cear, restaurar o coração<br>Fonte de vida no altar a brotar<br>A nos alimentar"
    ]
  },
  {
    "id": "agnus-dei-o-senhor-necessitou-de-braços",
    "name": "O Senhor Necessitou de Braços",
    "artist": "Agnus Dei",
    "youtube_url": "https://www.youtube.com/embed/XJOdr7NbSxI",
    "cifra_url": "https://www.cifraclub.com.br/agnus-dei/o-senhor-necessitou-de-bracos",
    "letra_url": "https://www.letras.mus.br/agnus-dei/o-senhor-necessitou-de-bracos/",
    "content": [
      "O Senhor necessitou de braços<br>Para ajudar a ceifar a messe<br>E eu ouvi seus apelos de amor<br>Então respondi: aqui estou! Aqui estou!",
      "Eu vim para dizer que eu quero te seguir<br>Eu quero viver com muito amor o que aprendi",
      "Eu vim para dizer que eu quero te ajudar<br>Eu quero assumir a tua cruz e carregar",
      "Eu vim para dizer que eu vou profetizar<br>Eu quero ouvir a tua voz e propagar.",
      "Eu vim para dizer que eu vou te acompanhar<br>E com meus irmãos um mundo novo edificar"
    ]
  },
  {
    "id": "canção-nova-glória-a-deus-nas-alturas",
    "name": "Glória a Deus Nas Alturas",
    "artist": "Canção Nova",
    "youtube_url": "https://www.youtube.com/watch?v=RNKE7A2CKFM",
    "cifra_url": "https://www.cifraclub.com.br/cancao-nova/gloria-a-deus-nas-alturas",
    "letra_url": "https://www.letras.mus.br/cancao-nova/728256",
    "content": [
      "Glória a Deus nas alturas<br>E paz na terra aos homens por Ele amados<br>Senhor Deus, Rei dos céus, Deus Pai, Todo-Poderoso<br>Nós Vos louvamos, Vos bendizemos<br>Vos adoramos, Vos glorificamos<br>Nós Vos damos graças por Vossa imensa glória",
      "Senhor Jesus Cristo, Filho unigênito<br>Senhor Deus, Cordeiro de Deus, Filho de Deus Pai<br>Vós que tirais o pecado do mundo<br>Tende piedade de nós<br>Vós que tirais o pecado do mundo<br>Acolhei a nossa súplica<br>Vós que estais à direita do Pai<br>Tende piedade de nós",
      "Só Vós sois o Santo, só Vós o Senhor<br>Só Vós o Altíssimo, Jesus Cristo<br>Com o Espírito Santo, na glória de Deus Pai<br>Amém!"
    ]
  },
  {
    "id": "ofertório-quero-ofertar",
    "name": "Quero Ofertar",
    "artist": "Ofertório",
    "youtube_url": "",
    "cifra_url": "https://www.cifraclub.com.br/ofertorio/quero-ofertar/",
    "letra_url": "https://www.letras.mus.br/ofertorio/1235896/",
    "content": [
      "Quero ofertar, quero devolver<br>Quero entregar tudo enfim, de coração<br>Este é o meu louvor, minha gratidão<br>Quero ofertar e devolver a Jesus.",
      "Bênçãos sem medidas, bênçãos de amor.<br>Quero entregar tudo enfim de coração<br>Este é o meu louvor, minha gratidão<br>Quero ofertar e devolver a Jesus.",
      "Quero receber o Espírito em mim<br>Posso ver o céu a chover bênçãos sem fim."
    ]
  },
  {
    "id": "padre-zezinho-oracao-pela-familia",
    "name": "Oração Pela Família",
    "artist": "Padre Zezinho",
    "youtube_url": "https://www.youtube.com/watch?v=0XNZXgt3NrE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=193",
    "letra_url": "https://www.letras.mus.br/padre-zezinho/205789/",
    "content": [
      "Que nenhuma família comece em qualquer de repente<br>Que nenhuma família termine por falta de amor<br>Que o casal seja um para o outro de corpo e de mente<br>E que nada no mundo separe um casal sonhador!",
      "Que nenhuma família se abrigue debaixo da ponte<br>Que ninguém interfira no lar e na vida dos dois<br>Que ninguém os obrigue a viver sem nenhum horizonte<br>Que eles vivam do ontem, do hoje em função de um depois",
      "Que a família comece e termine sabendo onde vai<br>E que o homem carregue nos ombros a graça de um pai<br>Que a mulher seja um céu de ternura, aconchego e calor<br>E que os filhos conheçam a força que brota do amor!",
      "Abençoa, Senhor, as famílias! Amém!<br>Abençoa, Senhor, a minha também",
      "Abençoa, Senhor, as famílias! Amém!<br>Abençoa, Senhor, a minha também",
      "Que marido e mulher tenham força de amar sem medida<br>Que ninguém vá dormir sem pedir ou sem dar seu perdão<br>Que as crianças aprendam no colo, o sentido da vida<br>Que a família celebre a partilha do abraço e do pão!",
      "Que marido e mulher não se traiam, nem traiam seus filhos<br>Que o ciúme não mate a certeza do amor entre os dois<br>Que no seu firmamento a estrela que tem maior brilho<br>Seja a firme esperança de um céu aqui mesmo e depois",
      "Que a família comece e termine sabendo onde vai<br>E que o homem carregue nos ombros a graça de um pai<br>Que a mulher seja um céu de ternura, aconchego e calor<br>E que os filhos conheçam a força que brota do amor!",
      "Abençoa, Senhor, as famílias! Amém!<br>Abençoa, Senhor, a minha também",
      "Abençoa, Senhor, as famílias! Amém!<br>Abençoa, Senhor, a minha também",
      "Abençoa, Senhor, a minha também"
    ],
    "hinario_numero": "253"
  },
  {
    "id": "vida-reluz-gratidao",
    "name": "Gratidão",
    "artist": "Vida Reluz",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "https://www.letras.mus.br/vida-reluz/192184",
    "content": [
      "Eu encontrei um amor perfeito<br>Um tesouro escondido diante desse altar<br>Seu valor é maior que tudo, nada poderá se igualar",
      "Te adorarei com todo meu ser<br>Quando estou mais perto de Ti, fortaleces o meu viver<br>Te exaltarei com meu coração<br>Majestade, estou aqui para Te render meu amor, minha gratidão",
      "A quem irei se tua voz é vida<br>Tua presença é tão clara, é tão forte como o Sol<br>Sou feliz porque sei que vivo estás<br>Tudo o que me resta é Te amar",
      "Te adorarei com todo meu ser<br>Quando estou mais perto de Ti, fortaleces o meu viver<br>Te exaltarei com meu coração<br>Majestade, estou aqui para Te render meu amor, minha gratidão",
      "Levantarei minhas mãos<br>Minha adoração irá tocar o céu<br>Forte cantarei, Te adorarei<br>Pão da Vida",
      "Te adorarei com todo meu ser<br>Quando estou mais perto de Ti, fortaleces o meu viver<br>Te exaltarei com meu coração<br>Majestade, estou aqui para Te render meu amor, minha gratidão"
    ]
  },
  {
    "id": "juninho-cassimiro-teus-planos",
    "name": "Teus Planos",
    "artist": "Juninho Cassimiro",
    "youtube_url": "https://www.youtube.com/watch?v=1PcgVTOhOEM",
    "cifra_url": "https://www.cifraclub.com.br/juninho-cassimiro/teus-planos",
    "letra_url": "https://www.letras.mus.br/juninho-cassimiro/teus-planos",
    "content": [
      "Eu me abro ao Teu querer<br>Eu me rendo a Tua voz<br>Quero me submeter<br>Quero conhecer Teus planos",
      "Os passos que dei sem Você<br>Só me fizeram fracassar<br>O tanto que eu já chorei<br>Me arrependo dos meus planos",
      "Sem Ti nada posso fazer<br>Onde eu posso ir, se o céu que eu procuro<br>Só virá por Tua voz?",
      "Os meus passos são Teus<br>O meu próximo minuto é Teu<br>Se não for assim, não me deixe ir<br>Dou minha mão para Ti<br>Fecho os olhos e confio em Ti<br>Leva-me, Senhor<br>Oh, oh, oh",
      "Sem Ti nada posso fazer<br>Onde eu posso ir, se o céu que eu procuro<br>Só virá por Tua voz?",
      "Os meus passos são Teus<br>O meu próximo minuto é Teu<br>Se não for assim, não me deixe ir<br>Dou minha mão para Ti<br>Fecho os olhos e confio em Ti<br>Leva-me, Senhor",
      "Os meus passos são Teus<br>O meu próximo minuto é Teu<br>Se não for assim, não me deixe ir<br>Dou minha mão para Ti<br>Fecho os olhos e confio em Ti<br>Leva-me, Senhor<br>Oh, oh, oh",
      "Quero me submeter<br>Quero conhecer Teus planos"
    ]
  },
  {
    "id": "anderson-freire-acalma-o-meu-coracao",
    "name": "Acalma o Meu Coração",
    "artist": "Anderson Freire",
    "youtube_url": "https://www.youtube.com/watch?v=4NBmNvqmnqg",
    "cifra_url": "https://www.cifraclub.com.br/anderson-freire/acalma-o-meu-coracao",
    "letra_url": "https://www.letras.mus.br/anderson-freire/acalma-o-meu-coracao",
    "content": [
      "Não quero interromper o Teu silêncio, ó Pai<br>Mas é só orando que eu encontro paz<br>O vento da aflição quer apagar a chama<br>Da minha adoração",
      "O mundo é um oceano, minha carne é um furacão<br>Minha vida é um barquinho buscando direção<br>Descansa em minha alma e acalma a tempestade<br>Que agita o meu coração",
      "Acalma o meu coração<br>Acalma o meu coração<br>O vento está soprando<br>Mas é Te adorando que venço o mar da aflição",
      "Acalma o meu coração<br>Acalma o meu coração<br>Só venço esse mundo se for em Tua presença<br>Acalma o meu coração",
      "O barulho do mar vem pra me confundir<br>Ó Pai, não deixe as ondas minha fé diminuir<br>Perdoa se pensei que, em meio ao Teu silêncio<br>Não estivesse aqui",
      "Viver na superfície sem poder respirar<br>É o mesmo que morrer por não Te adorar<br>És meu oxigênio, Senhor, sem Tua presença<br>Minha fé vai naufragar",
      "Acalma o meu coração<br>Acalma o meu coração<br>O vento está soprando<br>Mas é Te adorando que venço o mar da aflição",
      "Acalma o meu coração<br>Acalma o meu coração<br>Só venço esse mundo se for em Tua presença<br>Acalma o meu coração",
      "Acalma o meu coração<br>Acalma o meu coração<br>O vento está soprando<br>Mas é Te adorando que venço o mar da aflição",
      "Acalma o meu coração, Senhor<br>Acalma o meu coração<br>Só venço esse mundo se for em Tua presença<br>Acalma o meu coração"
    ]
  },
  {
    "id": "davi-sacer-tua-graca-me-basta",
    "name": "Tua Graça Me Basta",
    "artist": "Davi Sacer",
    "youtube_url": "https://www.youtube.com/watch?v=4y0_rOSnb_g",
    "cifra_url": "https://www.cifraclub.com.br/davi-sacer/tua-graca-me-basta",
    "letra_url": "https://www.letras.com/davi-sacer/1984483/",
    "content": [
      "Eu não preciso ser reconhecido por ninguém<br>A minha glória é fazer com que conheçam a Ti<br>E que diminua eu pra que Tu cresças, Senhor, mais e mais",
      "E como os serafins que cobrem o rosto ante a Ti<br>Escondo o rosto pra que vejam Tua face em mim<br>E que diminua eu, pra que Tu cresças Senhor, mais e mais",
      "No Santo dos santos a fumaça me esconde<br>Só Teus olhos me veem<br>Debaixo de Tuas asas<br>É o meu abrigo, meu lugar secreto<br>Só Tua graça me basta<br>E Tua presença é o meu prazer",
      "Eu não preciso ser reconhecido por ninguém<br>A minha glória é fazer com que conheçam a Ti<br>E que diminua eu pra que Tu cresças, Senhor, mais e mais",
      "E como os serafins que cobrem o rosto ante a Ti<br>Escondo o rosto pra que vejam Tua face em mim<br>E que diminua eu, pra que Tu cresças Senhor, mais e mais",
      "No Santo dos santos a fumaça me esconde<br>Só Teus olhos me veem<br>Debaixo de Tuas asas<br>É o meu abrigo, meu lugar secreto<br>Só Tua graça me basta<br>E Tua presença é o meu prazer",
      "No Santo dos santos a fumaça me esconde<br>Só Teus olhos me veem<br>Debaixo de Tuas asas<br>É o meu abrigo, meu lugar secreto<br>Só Tua graça me basta<br>E Tua presença é o meu prazer",
      "No Santo dos santos a fumaça me esconde<br>Só Teus olhos me veem<br>Debaixo de Tuas asas<br>É o meu abrigo, meu lugar secreto<br>Só Tua graça me basta<br>E Tua presença é o meu prazer<br>É o meu prazer, é o meu prazer",
      "Tua presença é o meu prazer<br>Tua presença, Tua presença é o meu prazer<br>Tua presença, Tua presença é o meu prazer",
      "Tua presença, Tua presença é o meu prazer<br>Tua presença, Tua presença é o meu prazer<br>Tua presença, Tua presença é o meu prazer",
      "Tua presença, Tua presença é o meu prazer<br>Tua presença, Tua presença é o meu prazer",
      "No Santo dos santos a fumaça me esconde<br>Só Teus olhos me veem<br>Debaixo de Tuas asas<br>É o meu abrigo, meu lugar secreto<br>Só Tua graça me basta<br>E Tua presença é o meu prazer",
      "Só Tua graça me basta<br>E Tua presença é o meu prazer",
      "Só Tua graça me basta<br>E Tua presença é o meu prazer"
    ]
  },
  {
    "id": "davi-sacer-te-louvarei",
    "name": "Te Louvarei (part. Veronica Sacer)",
    "artist": "Davi Sacer",
    "youtube_url": "https://www.youtube.com/watch?v=1S0NMgqipV4",
    "cifra_url": "https://www.cifraclub.com.br/davi-sacer/perto-quero-estar",
    "letra_url": "https://www.letras.com/davi-sacer/1619367/",
    "content": [
      "Perto quero estar, junto aos Teus pés<br>Pois prazer maior não há<br>Que me render e Te adorar",
      "Tudo que há em mim quero Te ofertar<br>Mas ainda é pouco, eu sei<br>Se comparado ao que ganhei<br>Não sou apenas servo, Teu amigo me tornei",
      "Te louvarei, não importam as circunstâncias<br>Adorarei somente a Ti, Jesus",
      "Eu quero<br>Perto quero estar, junto aos Teus pés<br>Pois prazer maior não há<br>Que me render e Te adorar",
      "Tudo que há em mim eu quero, quero Te ofertar<br>Mas ainda é pouco, eu sei<br>Se comparado ao que ganhei<br>Não sou apenas servo, Teu amigo me tornei",
      "Te louvarei, não importam as circunstâncias<br>Adorarei somente a Ti, Jesus<br>Eu Te louvarei<br>Te louvarei, não importam as circunstâncias<br>Adorarei somente a Ti, Jesus",
      "Te louvarei, não importam as circunstâncias<br>Adorarei somente a Ti, Jesus<br>Somente a Ti, Jesus<br>Somente a Ti, Jesus"
    ]
  },
  {
    "id": "aos-pes-da-cruz-eli-soares",
    "name": "Aos Pés da Cruz",
    "artist": "Eli Soares",
    "youtube_url": "https://www.youtube.com/embed/ixPpw8OiKJo",
    "cifra_url": "https://www.cifraclub.com.br/eli-soares/aos-pes-da-cruz",
    "letra_url": "https://www.letras.mus.br/eli-soares/aos-pes-da-cruz",
    "content": [
      "Meu Jesus, maravilhoso és<br>Minha inspiração a prosseguir<br>E mesmo quando tudo não vai bem<br>Eu continuo olhando para Ti<br>Pois sei que Tu tens o melhor pra mim<br>Há um segredo no meu coração<br>Oh, dá-me forças pra continuar<br>Guardando a promessa em oração",
      "Firme, oh, Deus está o meu coração<br>Firme nas promessas do Senhor<br>Eu continuo olhando para Ti<br>E assim eu sei que posso prosseguir",
      "E mesmo quando eu chorar<br>As minhas lágrimas serão<br>Para regar a minha fé<br>E consolar meu coração<br>Pois o que chora aos pés da cruz<br>Clamando em nome de Jesus<br>Alcançará de Ti, Senhor<br>Misericórdia, graça e luz",
      "Teu grande amor não cessa<br>Eterno não tem fim<br>Quão grande és Tu Senhor<br>Quão grande és pra mim<br>Tua graça é o meu refúgio<br>Descanso em Teu poder<>brMaravilhoso és, maravilhoso és pra mim",
      "Firme, oh, Deus está o meu coração<br>Firme nas promessas do Senhor<br>Eu continuo olhando para Ti<br>E assim eu sei que posso prosseguir",
      "E mesmo quando eu chorar<br>As minhas lágrimas serão<br>Para regar a minha fé<br>E consolar meu coração<br>Pois o que chora aos pés da cruz<br>Clamando em nome de Jesus<br>Alcançará de Ti, Senhor<br>Misericórdia, graça e luz"
    ]
  },
  {
    "id": "ele-nao-desiste-de-voce",
    "name": "Ele Não Desiste de Você",
    "artist": "Marquinhos Gomes",
    "youtube_url": "https://www.youtube.com/embed/qLVoXfQtums",
    "cifra_url": "https://www.cifraclub.com.br/marquinhos-gomes/ele-nao-desiste-de-voce",
    "letra_url": "https://www.letras.mus.br/marquinhos-gomes/1656922",
    "content": [
      "Não importa quem você é<br>Não importa o que você fez<br>Jesus conhece o seu interior também<br>Quantas vezes você caiu<br>Tentando acertar<br>Mas a tristeza e o desespero te fizeram chorar",
      "Não importa pra onde você foi<br>Se na escuridão da noite<br>Ele apaga o seu passado<br>E não desiste de você",
      "Ele não desiste de você<br>Ele se importa com você<br>Ele compreende o seu caminhar<br>Nunca vi um amor tão grande assim"
    ]
  },
  {
    "id": "coracao-de-mae",
    "name": "Coração de Mãe",
    "artist": "Mariani",
    "youtube_url": "https://www.youtube.com/embed/0rUM9eQc1T4",
    "cifra_url": "https://www.cifraclub.com.br/mariani/coracao-de-mae",
    "letra_url": "https://www.letras.mus.br/mariani/coracao-de-mae",
    "content": [
      "O peso da cruz derrubou o rei Jesus<br>Só um coração de mãe pra compreender tamanha dor<br>Como é difícil ser fiel e carregar a minha cruz<br>Mesmo fraca, ferida, o Teu olhar me mostra o amor",
      "Caminhaste até o calvário com Teu filho<br>Te convido a caminhar também comigo",
      "Ó, Mãe, levanta-me do chão<br>Acolhe-me em Teus braços e intercede pelas lutas do meu coração<br>Ó, Mãe, carrega-me em Teu colo<br>Educa-me como educaste o Cristo<br>Pra que eu possa entender que o calvário me ensinará a viver",
      "Caminhaste até o calvário com Teu filho<br>Te convido a caminhar também comigo",
      "Ó, Mãe, levanta-me do chão<br>Acolhe-me em Teus braços e intercede pelas lutas do meu coração<br>Ó, Mãe, carrega-me em Teu colo<br>Educa-me como educaste o Cristo<br>Pra que eu possa entender que o calvário me ensinará a viver"
    ]
  },
  {
    "id": "como-es-lindo",
    "name": "Como És Lindo",
    "artist": "Vida Reluz",
    "youtube_url": "https://www.youtube.com/embed/TTJLNXfJlIQ",
    "cifra_url": "https://www.cifraclub.com.br/vida-reluz/como-es-lindo",
    "letra_url": "https://www.letras.mus.br/vida-reluz/69617",
    "content": [
      "Que bom, senhor, ir ao teu encontro<br>Poder chegar e adentrar a tua casa<br>Sentar-me contigo e partilhar da mesma mesa",
      "Te olhar, te tocar<br>E te dizer: meu Deus, como és lindo<br>Te olhar, te tocar<br>E te dizer: meu Deus, como és lindo",
      "Oh, meu senhor, sei que não sou nada<br>Sem merecer fizeste em mim tua morada<br>Mais ao receber-te perfeita comunhão se cria",
      "Sou em ti, és em mim<br>Minha alma diz: meu Deus, como és lindo<br>Sou em ti, és em mim<br>Minha alma diz: meu Deus, como és lindo"
    ]
  },
  {
    "id": "em-teu-altar-walmir-alencar",
    "name": "Em Teu Altar",
    "artist": "Walmir Alencar",
    "youtube_url": "https://www.youtube.com/embed/5YH0VlUB_c8",
    "cifra_url": "https://www.cifraclub.com.br/walmir-alencar/em-teu-altar",
    "letra_url": "https://www.letras.mus.br/walmir-alencar/138547",
    "content": [
      "Diante de tua presença me encontro, Senhor, Deus infinito<br>O teu olhar me acompanha e sabes quem sou<br>Ao enxergar tua grandeza e minha pequenez<br>Eu reconheço que minha história é nada sem o teu amor",
      "Por isso venho te buscar<br>Porque eu preciso, meu Deus, em teus braços estar<br>Morar em teu coração e entregar-me a ti, inteiramente",
      "Me abandonarei em ti, Senhor<br>Em ti repousarei<br>A tua ternura me acolhe<br>Um refúgio seguro encontrei",
      "O meu coração venho a ti render<br>Toma meu ser, meu querer<br>Recebe, Senhor, minha vida<br>Como prova viva de amor<br>Em teu altar, Senhor"
    ]
  },
  {
    "id": "a-noite-bela",
    "name": "A Noite Bela",
    "artist": "Ministério Adoração e Vida",
    "youtube_url": "https://www.youtube.com/embed/g03Gz9ZDtp4",
    "cifra_url": "https://www.cifraclub.com.br/ministerio-adoracao-vida/a-noite-bela",
    "letra_url": "https://www.letras.mus.br/ministerio-adoracao-vida/a-noite-bela",
    "content": [
      "Eis que uma grande luz resplandece<br>Na noite escura, esperança<br>Homens e anjos cantam<br>Nasceu o Salvador",
      "O Seu nome será Grandioso<br>Maravilhoso, Conselheiro<br>Deus Forte, Pai Eterno<br>O Príncipe da paz",
      "Emanuel<br>Paz na terra, glória no céu<br>Deus entre nós<br>O Menino, o Cristo Senhor<br>A noite bela iluminou, ô, ô",
      "A singela Belém foi abrigo<br>A manjedoura, aconchego<br>Envolvendo seu Filho<br>Maria e José",
      "Pelos campos se ouviu maravilhas<br>Sobre os pastores com os anjos<br>Todos se impressionavam<br>Glorificando a Deus",
      "Emanuel<br>Paz na terra, glória no céu<br>Deus entre nós<br>O Menino, o Cristo Senhor<br>A noite bela iluminou, ô, ô",
      "Brilha a estrela no céu do Oriente<br>Guiando os magos ao Menino<br>Ouro, incenso e mirra<br>Vieram ofertar",
      "O Seu reino será glorioso<br>Paz infinita em Seu trono<br>Santidade e justiça<br>Pra sempre irão reinar",
      "Emanuel<br>Paz na terra, glória no céu<br>Deus entre nós<br>O Menino, o Cristo Senhor<br>A noite bela iluminou, ô, ô"
    ]
  },
  {
    "id": "alma-missionaria-reginaldo-manzotti",
    "name": "Alma Missionária",
    "artist": "Reginaldo Manzotti",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.moru.com.br/CIFRAS/cifras11.htm#_Toc186028219",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Senhor, toma minha vida nova<br>Antes que a espera<br>Desgaste anos em mim",
      "Estou disposto ao que queiras<br>Não importa o que seja<br>Tu chamas-me a servir",
      "Leva-me aonde os homens<br>Necessitem tua palavra<br>Necessitem, de força de viver",
      "Onde falte a esperança<br>Onde tudo seja triste<br>Simplesmente, por não saber de ti",
      "Te dou meu coração sincero<br>Para gritar sem medo<br>Tua grandeza senhor",
      "Tereis, minhas mãos sem cansaço<br>Tua história em meus lábios<br>E força na oração",
      "Leva-me aonde os homens<br>Necessitem tua palavra<br>Necessitem, de força de viver",
      "Onde falte a esperança<br>Onde tudo seja triste<br>Simplesmente, por não saber de ti",
      "E, assim eu partirei cantando<br>Por Terras anunciando tão belo é teu amor",
      "Senhor, tenho alma missionária<br>Conduza-me à Terra<br>Que tenha sede de ti",
      "Leva-me aonde os homens<br>Necessitem tua palavra<br>Necessitem, de força de viver",
      "Onde falte a esperança<br>Onde tudo seja triste<br>Simplesmente, por não saber de ti"
    ]
  },
  {
    "id": "vejam-eu-andei-pelas-vilas",
    "name": "Vejam Eu Andei Pelas Vilas",
    "artist": "Católicas",
    "youtube_url": "https://www.youtube.com/embed/mCNJ15I1Z-g",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/vejam-eu-andei-pelas-vilas",
    "letra_url": "https://www.letras.mus.br/catolicas/1611530",
    "content": [
      "Vejam: Eu andei pelas vilas<br>Apontei as saídas, como o Pai me pediu<br>Portas, eu cheguei para abri-las<br>Eu curei as feridas como nunca se viu",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!",
      "Vejam: Fiz de novo a leitura<br>Das raízes da vida que meu Pai vê melhor<br>Luzes, acendi com brandura<br>Para a ovelha perdida não medi meu suor",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!",
      "Vejam: Procurei bem aqueles<br>Que ninguém procurava e falei de meu Pai<br>Pobres, a esperança que é deles<br>Eu não quis ser escrava de um poder que retrai",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!",
      "Vejam: Semeei consciência<br>Nos caminhos do povo, pois o Pai quer assim<br>Tramas, enfrentei prepotência dos que temem o novo<br>Qual perigo sem fim",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!",
      "Vejam: Eu quebrei as algemas<br>Levantei os caídos, do meu Pai, fui as mãos<br>Laços, recusei os esquemas<br>Eu não quero oprimidos, quero um povo de irmãos",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!",
      "Vejam: Procurei ser bem claro<br>O meu reino é diverso, não precisa de rei<br>Tronos, outro jeito mais raro<br>De juntar os dispersos, o meu Pai tem por lei",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!",
      "Vejam: Do meu Pai a vontade<br>Eu cumpri passo a passo, foi pra isso que eu vim<br>Dores, enfrentei a maldade<br>Mesmo frente ao fracasso eu mantive meu sim",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!",
      "Vejam, fui além das fronteiras<br>Espalhei boa-nova: Todos filhos de Deus<br>Vida, não se deixe nas beiras<br>Quem quiser maior prova, venha ser um dos meus",
      "Por onde formos, também nós que brilhe a tua Luz<br>Fala, Senhor, na nossa voz, em nossa vida!<br>Nosso caminho então conduz, queremos ser assim<br>Que o pão da vida nos revigore no nosso sim!"
    ],
    "hinario_numero": "201"
  },
  {
    "id": "muitos-graos-de-trigo",
    "name": "Muitos Grãos de Trigo",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/RD6UG3Mlg64",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/muitos-graos-de-trigo",
    "letra_url": "https://www.letras.mus.br/catolicas/muitos-graos-de-trigo",
    "content": [
      "Muitos grãos de trigo, se tornaram pão<br>Hoje são Teu corpo, ceia e comunhão<br>Muitos grãos de trigo, se tornaram pão",
      "Toma, Senhor, nossa vida em ação<br>Para mudá-la em fruto e missão<br>Toma, Senhor, nossa vida em ação<br>Para mudá-la em missão",
      "Muitos cachos de uva, se tornaram vinho<br>Hoje são teu sangue, força no caminho<br>Muitos cachos de uva, se tornaram vinho",
      "Toma, Senhor, nossa vida em ação<br>Para mudá-la em fruto e missão<br>Toma, Senhor, nossa vida em ação<br>Para mudá-la em missão",
      "Muitas são as vidas, feitas vocação<br>Hoje oferecidas em consagração<br>Muitas são as vidas, feitas vocação",
      "Toma, Senhor, nossa vida em ação<br>Para mudá-la em fruto e missão<br>Toma, Senhor, nossa vida em ação<br>Para mudá-la em missão"
    ]
  },
  {
    "id": "amar-como-jesus-amou",
    "name": "Amar como Jesus Amou",
    "artist": "Padre Zezinho",
    "youtube_url": "https://www.youtube.com/embed/kLc_VV9T4M4",
    "cifra_url": "https://www.cifraclub.com.br/padre-zezinho/amar-como-jesus-amou/",
    "letra_url": "https://www.letras.mus.br/catolicas/um-dia-uma-crianca-me-parou",
    "content": [
      "Um dia uma criança me parou<br>Olhou-me nos meus olhos a sorrir<br>Caneta e papel na sua mão<br>Tarefa escolar para cumprir<br>E perguntou no meio de um sorriso<br>O que é preciso para ser feliz?",
      "Amar como Jesus amou<br>Sonhar como Jesus sonhou<br>Pensar como Jesus pensou<br>Viver como Jesus viveu",
      "Sentir o que Jesus sentia<br>Sorrir como Jesus sorria<br>E ao chegar ao fim do dia<br>Eu sei que dormiria muito mais feliz (2x)",
      "Ouvindo o que eu falei ela me olhou<br>E disse que era lindo o que eu falei<br>Pediu que eu repetisse, por favor<br>Mas não dissesse tudo de uma vez<br>E perguntou de novo num sorriso<br>O que é preciso para ser feliz?",
      "Amar como Jesus amou<br>Sonhar como Jesus sonhou<br>Pensar como Jesus pensou<br>Viver como Jesus viveu",
      "Sentir o que Jesus sentia<br>Sorrir como Jesus sorria<br>E ao chegar ao fim do dia<br>Eu sei que dormiria muito mais feliz (2x)",
      "Depois que eu terminei de repetir<br>Seus olhos não saíram do papel<br>Toquei no seu rostinho e a sorrir<br>Pedi que ao transmitir fosse fiel<br>E ela deu-me um beijo demorado<br>E ao meu lado foi dizendo assim",
      "Amar como Jesus amou<br>Sonhar como Jesus sonhou<br>Pensar como Jesus pensou<br>Viver como Jesus viveu",
      "Sentir o que Jesus sentia<br>Sorrir como Jesus sorria<br>E ao chegar ao fim do dia<br>Eu sei que dormiria muito mais feliz (2x)"
    ]
  },
  {
    "id": "eis-me-aqui-senhor-catolicas",
    "name": "Eis-me aqui Senhor",
    "artist": "Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=sBJ6d_cZU4A",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=25",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Eis-me aqui, Senhor<br>Eis-me aqui, Senhor<br>Pra fazer Tua vontade, pra viver no Teu amor<br>Pra fazer Tua vontade, pra viver no Teu amor<br>Eis-me aqui, Senhor",
      "O Senhor é o Pastor que me conduz<br>Por caminho nunca visto me enviou<br>Sou chamado a ser fermento, sal e luz<br>E por isso respondi: Aqui estou",
      "Eis-me aqui, Senhor<br>Eis-me aqui, Senhor<br>Pra fazer Tua vontade, pra viver no Teu amor<br>Pra fazer Tua vontade, pra viver no Teu amor<br>Eis-me aqui, Senhor",
      "Ele pôs em minha boca uma canção<br>Me ungiu como profeta e trovador<br>Da história e da vida do meu povo<br>E por isso respondi: Aqui estou",
      "Eis-me aqui, Senhor<br>Eis-me aqui, Senhor<br>Pra fazer Tua vontade, pra viver no Teu amor<br>Pra fazer Tua vontade, pra viver no Teu amor<br>Eis-me aqui, Senhor",
      "Ponho a minha confiança no Senhor<br>Da esperança, sou chamado a ser sinal<br>Seu ouvido se inclinou ao meu clamor<br>E por isso respondi: Aqui estou"
    ],
    "hinario_numero": "020"
  },
  {
    "id": "deixa-deus-sonhar-em-ti-frei-gilson",
    "name": "Deixa Deus Sonhar em Ti",
    "artist": "Frei Gilson",
    "youtube_url": "https://www.youtube.com/embed/f_qzhaIdis0",
    "cifra_url": "https://www.cifraclub.com.br/frei-gilson/deixa-deus-sonhar-em-ti",
    "letra_url": "https://www.letras.mus.br/frei-gilson/deixa-deus-sonhar-em-ti",
    "content": [
      "Deixa Deus sonhar em ti, deixa<br>Deixa Deus sonhar em ti<br>Não tenhas medo<br>É Deus quem te segura",
      "Segue além, segue além, segue além, filho<br>Segue além, segue além",
      "Verás um caminho difícil demais<br>Verás tempestades que te assustarão<br>Mas quando o sonho é de Deus ninguém destruirá<br>Se ele prometeu, também cumprirá",
      "Tenha paciência e saiba esperar<br>O melhor de Deus virá"
    ]
  },
  {
    "id": "divino-esposo-suley-facanha",
    "name": "Divino Esposo",
    "artist": "Suely Façanha",
    "youtube_url": "https://www.youtube.com/embed/_oUBGrPVlOg",
    "cifra_url": "https://www.cifraclub.com.br/suely-facanha/divino-esposo",
    "letra_url": "https://www.letras.mus.br/suely-facanha/divino-esposo",
    "content": [
      "Mais uma vez venho oferecer<br>Meu coração pra que venhas habitar<br>Sei meu senhor digno não sou<br>De receber-te dentro de mim",
      "Oh amor maior que toda imperfeição<br>Que se faz vivo no partir do pão<br>Maravilhado estou nesta comunhão<br>Doce hospede da alma<br>Resta-me te adorar",
      "Adorar, teu santo corpo em mim<br>Adorar, teu santo sangue em mim<br>Adorar, divino esposo (adorar)",
      "Já não sou mais eu que vivo<br>Mas tu que vives em mim",
      "Adorar, teu santo corpo em mim<br>Adorar, teu santo sangue em mim<br>Adorar, divino esposo (adorar)"
    ]
  },
  {
    "id": "nossa-oferta-de-amor-shalom",
    "name": "Nossa Oferta de Amor",
    "artist": "Shalom",
    "youtube_url": "https://www.youtube.com/embed/N5XfZ_dcm-0",
    "cifra_url": "https://www.cifraclub.com.br/missionario-shalom/nossa-oferta-de-amor",
    "letra_url": "https://www.letras.mus.br/comunidade-catolica-shalom/nossa-oferta-de-amor",
    "content": [
      "Vidas que se ofertam neste altar<br>Para novas vidas gerar<br>Como o grão de trigo cai e morre para frutificar",
      "Dons que se consagram neste altar<br>O Eterno vem o tempo tocar<br>Sacrifício de amor que sempre se renovará<br>Como no altar da cruz, o milagre da vida se fará",
      "Hoje nossa pobreza se encontra no altar<br>Com a tua grandeza, Senhor<br>Nossa vida perdida no vinho e no pão<br>Eis a nossa oferta de amor<br>De amor<br>De amor"
    ]
  },
  {
    "id": "sufuciente-para-mim",
    "name": "Suficiente para Mim",
    "artist": "Shalom",
    "youtube_url": "https://www.youtube.com/embed/gkRMulKqTlw",
    "cifra_url": "https://www.cifraclub.com.br/missionario-shalom/suficiente-para-mim",
    "letra_url": "https://www.letras.mus.br/missionario-shalom/suficiente-para-mim",
    "content": [
      "Mesmo em meio à tempestades<br>Nas grandes provas e tribulações<br>O que me resta é Te amar<br>O que me resta é Te adorar",
      "Mesmo em constantes quedas<br>Na fraqueza e imperfeição<br>O que me resta é Te amar<br>O que me resta é Te adorar",
      "Pois Tu és, suficiente para mim<br>E o Teu amor tudo refaz quando eu<br>Te amo, eu Te adoro<br>Meu Jesus, Tu és",
      "Meu Jesus, Tu és<br>Suficiente para mim<br>E o Teu amor tudo refaz quando eu<br>Te amo, eu Te adoro",
      "Tudo concorre para o bem<br>Daqueles que Te amam<br>Tudo concorre para o bem<br>Daqueles que Te adoram (2x)",
      "Meu Jesus, Tu és<br>Te amo, eu Te adoro",
      "Meu Jesus, Tu és suficiente para mim<br>E o Teu amor tudo refaz<br>Quando eu Te amo, eu Te adoro"
    ]
  },
  {
    "id": "meu-pai-shalom",
    "name": "Meu Pai",
    "artist": "Shalom",
    "youtube_url": "https://www.youtube.com/embed/QJ5-eYIAYlE",
    "cifra_url": "https://www.cifraclub.com.br/missionario-shalom/meu-pai",
    "letra_url": "https://www.letras.mus.br/missionario-shalom/meu-pai",
    "content": [
      "Meu Pai, abraça-me bem forte<br>E me prende bem junto a Ti<br>Não me deixes ir para longe de Ti<br>Pois não sei viver sem o Teu, amor",
      "Meu Pai, meu Pai, meu Papai<br>Já não sei viver sem Ti<br>Meu Pai, meu Pai, meu Papai<br>Já não sei viver sem Teu, amor"
    ]
  },
  {
    "id": "serei-teu-shalom",
    "name": "Serei Teu",
    "artist": "Shalom",
    "youtube_url": "https://www.youtube.com/embed/4l9cdSr2Fvw",
    "cifra_url": "https://www.cifraclub.com.br/missionario-shalom/serei-teu",
    "letra_url": "https://www.letras.mus.br/missionario-shalom/serei-teu",
    "content": [
      "Numa oferta de amor<br>Sacrifício de louvor<br>Minha vida, eu quero hoje te entregar",
      "Me perder em teu amor<br>Encontrar o meu valor<br>Na certeza de que minha única riqueza<br>És Tu senhor",
      "Eu quero tudo ofertar porque eu te amo<br>Me comprometer me doar<br>Meu amado (2x)",
      "Sim, deixo-me podar<br>Deixo-me formar por ti<br>Esvazia-me<br>Oh vem, vem me modelar<br>Desenhar teu rosto em mim<br>E pra sempre assim (Serei teu)"
    ]
  },
  {
    "id": "todo-teu-shalom",
    "name": "Todo Teu ó Mãe",
    "artist": "Shalom",
    "youtube_url": "https://www.youtube.com/embed/JtOQu5fubnE",
    "cifra_url": "https://www.cifraclub.com.br/missionario-shalom/todo-teu",
    "letra_url": "https://www.letras.mus.br/missionario-shalom/todo-teu",
    "content": [
      "Em cada passo, em cada prece<br>No menor gesto, lá estarás<br>No meu silêncio, no meu falar<br>Mãe, vem comigo sempre estar",
      "Nas minhas dores e alegrias<br>Todo momento, lá estarás<br>No pensamento, no meu olhar<br>Mãe, vem comigo sempre estar",
      "Sou todo teu, ó, Mãe<br>Sou todo teu, Maria<br>Sou todo teu<br>Guarda no céu o meu lugar",
      "Tu serás, ó Mãe, minha rainha<br>E o Teu Filho, o meu Rei<br>Essa vida não será mais minha<br>Um livre escravo teu serei",
      "Sou todo teu, ó, Mãe<br>Sou todo teu, Maria<br>Sou todo teu<br>Guarda no céu o meu lugar"
    ]
  },
  {
    "id": "gloria-ao-nosso-deus",
    "name": "Glória ao Nosso Deus",
    "artist": "Agnus Dei",
    "youtube_url": "https://www.youtube.com/watch?v=FDQHky7QeOg",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Quando a Igreja se levanta<br>Para exaltar o nome do Senhor Jesus<br>O céu e a terra, em harmonia<br>Irão cantar o nome do Senhor Jesus",
      "O Espírito de Deus ao nosso encontro vem<br>E os anjos se levantam pra cantar também",
      "Amém, glória ao nosso Deus<br>Santo é o nosso Deus, aleluia",
      "Nos louvores Deus habita<br>Vamos provar dessa presença do Senhor!<br>Sinta que em nosso meio, está Jesus<br>O nosso Deus dominador"
    ]
  },
  {
    "id": "venho-cantar-meu-canto",
    "name": "À Senhora de Aparecida",
    "artist": "Padre Zezinho",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/padre-zezinho/796652",
    "content": [
      "Venho cantar meu canto, cheio de amor e vida<br>Venho louvar aquela a quem chamo Senhora de Aparecida",
      "Venho louvar Maria, Mãe do Libertador<br>Venho louvar a Virgem de cor morena, por seu amor<br>Venho louvar a Virgem de cor morena, por seu amor",
      "Quero lembrar os fatos que aconteceram naquele dia<br>Quando por entre as redes, aquela imagem aparecia<br>Vendo surgir das águas a tosca imagem de negra cor<br>Agradeceram todos à Mãe de Cristo por tanto amor<br>Agradeceram todos à Mãe de Cristo por tanto amor",
      "Quero entender o culto que começou desde aquele dia<br>Muitos não compreendem, dizendo ser uma idolatria<br>Mas neste simbolismo daquela imagem de negra cor<br>Chega-se com Maria ao santuário do Salvador<br>Chega-se com Maria ao santuário do Salvador",
      "Venho cantar meu canto, cheio de amor e vida<br>Venho louvar aquela a quem chamo Senhora de Aparecida<br>Venho louvar Maria, Mãe do Libertador<br>Venho louvar a Virgem de cor morena, por seu amor<br>Venho louvar a Virgem de cor morena, por seu amor",
      "Torno a lembrar os fatos que agora tocam a tanta gente<br>Esta Senhora humilde, de cor morena, se fez presente<br>Numa nação, aonde imperava a mancha da escravidão<br>Nossa Senhora escura nos diz que o Cristo nos quer irmãos<br>Nossa Senhora escura nos diz que o Cristo nos quer irmãos",
      "Hoje que eu vejo gente voltar contente de Aparecida<br>Penso na minha Igreja com os pequenos comprometida<br>Penso nas diferenças que ainda ferem o meu país<br>Peço que a Mãe do Cristo conduza o povo ao final feliz<br>Peço que a Mãe do Cristo conduza o povo ao final feliz",
      "Venho cantar meu canto, cheio de amor e vida<br>Venho louvar aquela a quem chamo Senhora de Aparecida<br>Venho louvar Maria, Mãe do Libertador<br>Venho louvar a Virgem de cor morena, por seu amor<br>Venho louvar a Virgem de cor morena, por seu amor",
      "Hoje eu me fiz romeiro sem ilusão e sem utopia<br>Fui visitar a casa que construíram pra Mãe Maria<br>E no meu jeito simples de entender esta devoção<br>Virgem morena, eu disse: Conduz meu povo à libertação<br>Virgem morena, eu disse: Conduz meu povo à libertação"
    ]
  },
  {
    "id": "ave-maria",
    "name": "Ave Maria ",
    "artist": "Charles Gounod",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/charles-gounod/854302",
    "content": [
      "Ave Maria<br>Gratia plena<br>Dominus tecum<br>Benedicta tu",
      "In mulieribus<br>Et benedictus<br>Frutus ventris<br>Tui, Jesus",
      "Sancta Maria<br>Sancta Maria<br>Maria",
      "Ora pro nobis<br>Nobis peccatoribus",
      "Nunc et in hora<br>In hora mortis<br>Nostrae amem<br>Amem"
    ]
  },
  {
    "id": "a-padroeira",
    "name": "A Padroeira",
    "artist": "",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Ó, virgem santa, rogai por nós, pecadores<br>Junto a Deus pai e livrai-nos do mal e das dores",
      "Que todo homem caminhe tocado pela fé<br>Crendo na graça divina esteja como estiver",
      "Abençoai (nossas casas) as águas, as matas e o pão nosso<br>A luz de toda manhã, o amor sobre o ódio",
      "Iluminai a cabeça dos homens, te pedimos agora<br>E que o bem aconteça Nossa Senhora"
    ]
  },
  {
    "id": "senhora-aparecida-recebe-os-dons",
    "name": "Senhora Aparecida Recebe os Dons",
    "artist": "",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Senhora Aparecida, recebe agora os dons dos filhos teus.<br>Senhora Aparecida, entrega depois esses dons ao nosso Deus.",
      "Coração acolhedor da Palavra, educador da fé,<br>inspirador da missão: Maria, transborda tua paz!",
      "Vem consolar os aflitos: hoje e sempre, os filhos teus,<br>Pois só tu és, ó Maria, reflexo do coração materno de Deus",
      "Senhora Aparecida, percebe com quanto amor aqui viemos.",
      "Senhora Aparecida, acolhe o pouco que temos e aqui trazemos",
      "Coração acolhedor da Palavra, educador da fé,<br>inspirador da missão: Maria, transborda tua paz!",
      "Vem consolar os aflitos: hoje e sempre, os filhos teus,<br>Pois só tu és, ó Maria, reflexo do coração materno de Deus",
      "Senhora Aparecida, consegue a graça do amor aos devotos teus.",
      "Senhora Aparecida, alcança um lugar para nós no céu de Deus",
      "Coração acolhedor da Palavra, educador da fé,<br>inspirador da missão: Maria, transborda tua paz!",
      "Vem consolar os aflitos: hoje e sempre, os filhos teus,<br>Pois só tu és, ó Maria, reflexo do coração materno de Deus",
      "Senhora Aparecida, recebe agora os dons dos filhos teus.",
      "Senhora Aparecida, entrega depois esses dons ao nosso Deus.",
      "Coração acolhedor da Palavra, educador da fé,<br>inspirador da missão: Maria, transborda tua paz!",
      "Vem consolar os aflitos: hoje e sempre, os filhos teus,<br>Pois só tu és, ó Maria, reflexo do coração materno de Deus"
    ]
  },
  {
    "id": "aleluia-agnus-dei",
    "name": "Aleluia Agnus Dei",
    "artist": "",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/milton-cardoso/aleluia-agnus-dei",
    "content": [
      "Aleluia, aleluia<br>Poderoso é o Senhor nosso Deus<br>Aleluia, aleluia<br>Poderoso é o Senhor nosso Deus<br>Aleluia",
      "Santo, santo<br>É o Senhor Deus poderoso<br>Digno de louvor<br>Digno de louvor<br>Tu és santo, santo",
      "É o Senhor Deus poderoso<br>Digno de louvor<br>Digno de louvor<br>Amém"
    ]
  },
  {
    "id": "oh-gloria",
    "name": "Oh Glória",
    "artist": "Glória de Cristo Salvador",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/gloria-de-cristo-salvador/oh-oh-gloria-a-deus-pai",
    "letra_url": "https://www.letras.mus.br/gloria-de-cristo-salvador/oh-oh-gloria-a-deus-pai/",
    "content": [
      "Ô, ô glória, ô glória<br>A Deus Pai, a Jesus Cristo e ao Espírito de amor",
      "Glória a Deus nos altos céus, paz na terra seus amados<br>A vós louvam Deus celestes, o que foram libertados",
      "Deus e pai<br>Nós vos louvamos, adoramos, bendizemos<br>Damos glória ao vosso nome, vossos dons agradecemos",
      "Senhor nosso, Jesus Cristo, unigênito do Pai<br>Vós de Deus, Cordeiro Santo, nossas culpas perdoai",
      "Ô, ô glória, ô glória<br>A Deus Pai, a Jesus Cristo e ao Espírito de amor",
      "Vós que estais junto do Pai, como nosso intercessor<br>Acolhei nossos pedidos, atendei nosso clamor",
      "Vós somente sois o Santo, o Altíssimo, o Senhor<br>Com o Espírito Divino, de Deus Pai ao esplendor",
      "Ô, ô glória, ô glória<br>A Deus Pai, a Jesus Cristo e ao Espírito de amor"
    ]
  },
  {
    "id": "viva-mae-de-deus-nossa",
    "name": "Viva Mãe de Deus e Nossa",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/jZRJuTZaIdY",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/viva-mae-de-deus-nossa",
    "letra_url": "https://www.letras.mus.br/joanna/1058246",
    "content": [
      "Viva a mãe de Deus e nossa<br>Sem pecado concebida<br>Viva a Virgem Imaculada<br>;A Senhora Aparecida",
      "Aqui estão vossos devotos<br>Cheios de fé incendida<br>De conforto e de esperança<br>Ó, Senhora Aparecida",
      "Viva a mãe de Deus e nossa<br>Sem pecado concebida<br>Viva a Virgem Imaculada<br>A Senhora Aparecida",
      "Virgem santa, Virgem bela<br>Mãe amável, mãe querida<br>Amparai-nos, socorrei-nos<br>Ó, Senhora Aparecida",
      "Viva a mãe de Deus e nossa<br>Sem pecado concebida<br>Viva a Virgem Imaculada<br>A Senhora Aparecida",
      "Protegei a santa igreja<br>Mãe terna e compadecida<br>Protegei a nossa Pátria<br>Ó, Senhora Aparecida!",
      "Viva a mãe de Deus e nossa<br>Sem pecado concebida<br>Viva a Virgem Imaculada<br>A Senhora Aparecida",
      "Amparai a todo o clero<br>Em sua terrena lida<br>Para o bem dos pecadores<br>Ó, Senhora Aparecida",
      "Viva a mãe de Deus e nossa<br>Sem pecado concebida<br>Viva a Virgem Imaculada<br>A Senhora Aparecida",
      "Velai por nossas famílias<br>Pela infância desvalida<br>Pelo povo brasileiro<br>Ó, Senhora Aparecida",
      "Viva a mãe de Deus e nossa<br>Sem pecado concebida<br>Viva a Virgem Imaculada<br>A Senhora Aparecida"
    ]
  },
  {
    "id": "coracao-igual-ao-teu",
    "name": "Coração Igual ao Teu",
    "artist": "Ana Paula Valadão",
    "youtube_url": "https://www.youtube.com/embed/",
    "cifra_url": "https://www.cifraclub.com.br/",
    "letra_url": "https://www.letras.mus.br/ana-paula-valadao/525728/",
    "content": [
      "Se Tu olhares, Senhor, pra dentro de mim<br>Nada encontrarás de bom<br>Mas um desejo eu tenho, de ser transformado<br>Preciso tanto do Teu perdão, dá-me um novo coração",
      "Dá-me um coração igual ao Teu, meu Mestre<br>Dá-me um coração igual ao Teu<br>Coração disposto a obedecer, cumprir todo o Teu querer<br>Dá-me um coração igual ao Teu",
      "Ensina-me a amar o meu irmão<br>A olhar com Teus olhos, perdoar com o Teu perdão<br>Enche-me com Teu Espírito, endireita os meus caminhos<br>Ó Deus, dá-me um novo coração",
      "Enche-me com Teu Espírito, endireita os meus caminhos<br>Ó Deus, dá-me um novo coração"
    ]
  },
  {
    "id": "o-que-agrada-a-deus",
    "name": "O que Agrada a Deus",
    "artist": "Ziza Fernandes",
    "youtube_url": "https://www.youtube.com/embed/Fwvs7E1ZOno",
    "cifra_url": "https://www.cifraclub.com.br/ziza-fernandes/o-que-agrada-deus-74157",
    "letra_url": "https://www.letras.mus.br/ziza-fernandes/245022/",
    "content": [
      "O que agrada a Deus<br>Em minha pequena alma<br>É que eu ame minha pequenez<br>E minha pobreza",
      "É a esperança cega<br>Que tenho em sua misericórdia"
    ]
  },
  {
    "id": "sou-um-milagre",
    "name": "Sou um Milagre",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/embed/rw9DwvbPDcU",
    "cifra_url": "https://www.cifraclub.com.br/padre-marcelo-rossi/sou-um-milagre/#tabs=false&instrument=keyboard",
    "letra_url": "https://www.letras.mus.br/eliana-ribeiro/sou-um-milagre/",
    "content": [
      "Nunca houve noite, que pudesse impedir<br>O nascer do Sol e a esperança<br>E não há problema que possa impedir<br>As mãos de Jesus pra me ajudar",
      "Haverá um milagre dentro de mim<br>Vem descendo o rio pra me dar a vida<br>Este rio que emana lá da cruz<br>Do lado de Jesus",
      "Haverá um milagre dentro de mim<br>Vem descendo o rio pra me dar a vida<br>Este rio que emana lá da cruz<br>Do lado de Jesus",
      "Aquilo que parecia impossível<br>Aquilo que parecia não ter saída<br>Aquilo que parecia ser minha morte<br>Mas Jesus mudou minha sorte<br>Sou um milagre e estou aqui"
    ]
  },
  {
    "id": "ofereco-minha-vida",
    "name": "Ofereço Minha Vida",
    "artist": "Igreja Bíblica da Paz",
    "youtube_url": "https://www.youtube.com/embed/b6rEkaz5AEs",
    "cifra_url": "https://www.cifraclub.com.br/igreja-biblica-da-paz/ofereco-minha-vida-ti",
    "letra_url": "https://www.letras.mus.br/igreja-biblica-da-paz/759743",
    "content": [
      "Tudo o que sou<br>Tudo o que tenho<br>Estão diante de Ti, Senhor!<br>Minhas tristezas e alegrias<br>A Ti entrego agora, Senhor!",
      "Ofereço minha vida a Ti<br>Usa o meu viver para Tua glória!<br>Os meus dias são Teus, Senhor!<br>Que seja o meu louvor<br>Sacrifício agradável!<br>Minha vida eu Te dou!",
      "O meu passado, o meu futuro<br>Sonhos que um dia se realizarão<br>Minha esperança e os meus planos<br>Todo o meu ser pertence ao Senhor!",
      "Ofereço minha vida a Ti<br>Usa o meu viver para Tua glória!<br>Os meus dias são Teus, Senhor!<br>Que seja o meu louvor<br>Sacrifício agradável!<br>Minha vida eu Te dou!"
    ]
  },
  {
    "id": "vem-vem-louvar",
    "name": "Vem vem louvar",
    "artist": "Padre Joãozinho",
    "youtube_url": "https://www.youtube.com/embed/h_Xwz65mf_k",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/vem-vem-louvar",
    "letra_url": "https://www.letras.mus.br/joaozinho/1252588/",
    "content": [
      "Vem, Vem louvar, encher esse lugar de glória<br>encher esse lugar de glória, com a glória do Senhor (2x)",
      "Quando Deus envia o seu Espírito nos conduz à fé<br>E nos faz cantar o seu louvor, seu amor em cada coração<br>Nos garante a paz e nos faz cantar o seu louvor.",
      "Vem, Vem louvar, encher esse lugar de glória<br>encher esse lugar de glória, com a glória do Senhor (2x)",
      "É tão bom estar neste lugar de alegria e paz<br>Que nos faz cantar o seu louvor. Eu também sou templo do Senhor<br>E o meu coração vai cantar pra sempre o seu louvor."
    ]
  },
  {
    "id": "glória-a-deus-pai",
    "name": "Glória a Deus Pai",
    "artist": "Glória de Cristo Salvador",
    "youtube_url": "https://www.youtube.com/embed/ydA-fj2qpMc",
    "cifra_url": "https://www.cifraclub.com.br/gloria-de-cristo-salvador/oh-oh-gloria-a-deus-pai",
    "letra_url": "https://www.letras.mus.br/gloria-de-cristo-salvador/oh-oh-gloria-a-deus-pai/",
    "content": [
      "Ô, ô glória, ô glória<br>A Deus Pai, a Jesus Cristo e ao Espírito de amor",
      "Deus e pai nós vos louvamos, adoramos, bendizemos<br>Damos glória ao vosso nome, vossos dons agradecemos",
      "Senhor nosso, Jesus Cristo, unigênito do Pai<br>Vós de Deus, Cordeiro Santo, nossas culpas perdoai",
      "Ô, ô glória, ô glória<br>A Deus Pai, a Jesus Cristo e ao Espírito de amor",
      "Vós que estais junto do Pai, como nosso intercessor<br>Acolhei nossos pedidos, atendei nosso clamor",
      "Vós somente sois o Santo, o Altíssimo, o Senhor<br>Com o Espírito Divino, de Deus Pai ao esplendor",
      "Ô, ô glória, ô glória<br>A Deus Pai, a Jesus Cristo e ao Espírito de amor"
    ]
  },
  {
    "id": "sobrevivi",
    "name": "Sobrevivi",
    "artist": "Shirley Carvalhaes",
    "youtube_url": "https://www.youtube.com/embed/f_zzeBoNhK0",
    "cifra_url": "https://www.cifraclub.com.br/shirley-carvalhaes/sobrevivi",
    "letra_url": "https://www.letras.mus.br/shirley-carvalhaes/sobrevivi",
    "content": [
      "O vento não me derrubou, o medo não me parou<br>A guerra me feriu, mas a experiência ficou<br>Eu não me calei e não vou me calar<br>Enquanto houver fôlego, vou adorar",
      "Posso até ter caído na guerra, mas caído não vou ficar<br>Sei que esse vento vai passar<br>Também sei que o meu milagre vai chegar<br>Deus conhece a minha história, sabe tudo sobre mim<br>É só olhar pra trás para ver quantas guerras já venci",
      "Sobrevivi adorando, sobrevivi confiando<br>Sobrevivi, não desisti, Deus cuida de mim<br>Sobrevivi adorando, sobrevivi confiando<br>Sobrevivi, não desisti, Deus cuida de mim",
      "Ele cuida da tua casa, cuida da família<br>Cuida do trabalho, Ele cuida da tua vida<br>Cuida do ministério, cuida da saúde<br>Cuida dessa igreja, Ele cuida de ti",
      "Adore, que Ele cuida, exalte, que Ele cuida<br>Glorifique, que Ele cuida, louve a Ele que Ele cuida<br>Receba força, receba alegria<br>Receba equilíbrio, unção de ousadia",
      "Essa guerra não te mata, vai te fortalecer<br>É nesse deserto que Deus vai prover<br>Se prepare, tem novidade chegando pra você<br>Deus dá força ao cansado, levanta o caído<br>Exalte o humilhado, Ele cuida do ferido<br>Enquanto você adora Ele aqui<br>Ele cuida de tudo pra você",
      "Então adore, que Ele cuida, exalte, que Ele cuida<br>Glorifique, que Ele cuida, louve a Ele que Ele cuida<br>Se alguém perguntar como você venceu<br>Você vai dizer assim",
      "Sobrevivi adorando, sobrevivi confiando<br>Sobrevivi, não desisti, Deus cuida de mim<br>Sobrevivi adorando, sobrevivi confiando<br>Sobrevivi, não desisti, Deus cuida de mim<br>Ele cuida de mim<br>Ele cuida de mim"
    ]
  },
  {
    "id": "forca-e-vitoria",
    "name": "Força e Vitória",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/embed/D9WvkgzqzfA",
    "cifra_url": "https://www.cifraclub.com.br/eliana-ribeiro/forca-vitoria",
    "letra_url": "https://www.letras.mus.br/eliana-ribeiro/1595284",
    "content": [
      "Todo joelho se dobrará<br>E toda língua proclamará<br>Que Jesus Cristo é o Senhor",
      "Nada poderá me abalar<br>Nada poderá me derrotar<br>Pois minha força e vitória<br>Tem um nome<br>É Jesus",
      "Quero viver Tua palavra<br>Quero ser cheio do Teu Espírito<br>Mas só te peço: Livra-me do mal"
    ]
  },
  {
    "id": "fiel-a-mim-eyshila",
    "name": "Fiel a Mim",
    "artist": "Eyshila",
    "youtube_url": "https://www.youtube.com/embed/np2XZLY68cM",
    "cifra_url": "https://www.cifraclub.com.br/eyshila/fiel-mim",
    "letra_url": "https://www.letras.mus.br/eyshila/216083",
    "content": [
      "Sei que estás aqui, senhor<br>Podes perceber quem sou<br>Podes ver se há em mim<br>Um verdadeiro adorador",
      "A minha oferta eu<br>Ofereço a ti, Deus meu<br>Pra reconhecer que nada tenho<br>Tudo é teu, tudo é teu, senhor",
      "Quero te adorar<br>Ainda que a figueira não floresça<br>Quero me alegrar<br>Mesmo se o dinheiro me faltar",
      "A vitória vem<br>Mesmo que pareça que é o fim<br>Você crê assim?<br>Pois tu és fiel, senhor<br>Fiel a mim (aleluia, glória a Deus)",
      "Tu és fiel, senhor<br>Eu sei que tu és fiel<br>Tu és fiel, senhor<br>Eu sei que tu és fiel",
      "E ainda que eu não mereça<br>Permaneces assim<br>Fiel, senhor, meu Deus, fiel a mim, aleluia<br>Fiel, senhor, meu Deus, fiel a mim"
    ]
  },
  {
    "id": "aleluia-salvacao-e-gloria",
    "name": "Aleluia Salvação e Glória",
    "artist": "Banda e voz",
    "youtube_url": "https://www.youtube.com/embed/WVnQYyo_oiU",
    "cifra_url": "https://www.cifraclub.com.br/ibab-celebracao/aleluia-salvacao-e-gloria",
    "letra_url": "https://www.letras.mus.br/banda-voz/722531",
    "content": [
      "Aleluia, Salvação e Glória<br>Honra e poder pertece ao nosso Deus",
      "O Senhor é o Deus Poderoso<br>O Senhor é o Deus Onipotente<br>Maravilhoso, é o nosso Deus",
      "Vamos exaltar<br>Ao Rei dos reis<br>Pois Maravilhoso, é o nosso Deus",
      "Aleluia, Aleluia, Aleluia, Aleluia, Aleluia, Aleluia<br>Ao nosso Deus"
    ]
  },
  {
    "id": "piedade-de-nos-capella",
    "name": "Piedade de Nós",
    "artist": "Capella",
    "youtube_url": "https://www.youtube.com/embed/d3aMxqQ4oj0",
    "cifra_url": "https://www.cifraclub.com.br/capella/piedade-de-nos-formulario-3-tempo-comum",
    "letra_url": "https://www.letras.mus.br/capella/piedade-de-nos",
    "content": [
      "Senhor que viestes salvar<br>Os corações arrependidos<br>Piedade de nós, piedade de nós<br>Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison",
      "Ó Cristo que viste chamar<br>Os pecadores humilhados<br>Piedade de nós, piedade de nós<br>Criste Eleison<br>Criste Eleison<br>Criste Eleison<br>Criste Eleison",
      "Senhor que intercedeis por nós<br>Junto a Deus Pai que nos perdoa<br>Piedade de nós, piedade de nós<br>Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison<br>Kyrie Eleison"
    ]
  },
  {
    "id": "jesus-cristo-e-o-senhor",
    "name": "Jesus Cristo é o Senhor",
    "artist": "Jonas Abib",
    "youtube_url": "https://www.youtube.com/watch?v=Z_S0hEPnPFI",
    "cifra_url": "https://www.cifraclub.com.br/padre-jonas/jesus-cristo--o-senhor",
    "letra_url": "https://www.vagalume.com.br/jair-pires/jesus-cristo-e-o-senhor.html",
    "content": [
      "Jesus Cristo é o Senhor<br>O Senhor, o Senhor<br>Jesus Cristo é o Senhor<br>Glória aleluia",
      "Da minha vida é o Senhor<br>Da sua igreja é o Senhor<br>Do universo é o Senhor!<br>Glória ao Salvador",
      "Jesus Cristo é o meu pastor<br>Meu Pastor, meu Pastor<br>Jesus Cristo é o meu Pastor<br>Glória ao salvador<br>Da minha vida é o Senhor<br>Da sua igreja é o Senhor<br>Do universo é o Senhor<br>Glória ao Salvador"
    ]
  },
  {
    "id": "a-barca",
    "name": "A Barca",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/qb1wRdafWcc",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/a-barca",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Tu te abeiraste da praia<br>Não buscaste nem sábios, nem ricos<br>Somente queres que eu te siga",
      "Senhor, Tu me olhaste nos olhos<br>A sorrir, pronunciaste meu nome<br>Lá na praia, eu deixei o meu barco<br>Junto a Ti, buscarei outro mar",
      "Tu sabes bem que em meu barco<br>Eu não tenho espadas nem ouro<br>Somente redes e o meu trabalho",
      "Senhor, Tu me olhaste nos olhos<br>A sorrir, pronunciaste meu nome<br>Lá na praia, eu deixei o meu barco<br>Junto a Ti, buscarei outro mar",
      "Tu, minhas mãos solicitas<br>Meu cansaço que a outros descanse<br>Amor que almeja seguir amando",
      "Senhor, Tu me olhaste nos olhos<br>A sorrir, pronunciaste meu nome<br>Lá na praia, eu deixei o meu barco<br>Junto a Ti, buscarei outro mar",
      "Tu, pescador de outros lagos<br>Ânsia eterna de almas que esperam<br>Bondoso amigo, assim me chamas",
      "Senhor, Tu me olhaste nos olhos<br>A sorrir, pronunciaste meu nome<br>Lá na praia, eu deixei o meu barco<br>Junto a Ti, buscarei outro mar"
    ],
    "hinario_numero": "117"
  },
  {
    "id": "sobe-a-jerusalem",
    "name": "Sobe a Jerusalém",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/bJNgr48GGmI",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/sobe-jerusalem",
    "letra_url": "https://www.letras.mus.br/waldeci-braga/1245145/",
    "content": [
      "Sobe a Jerusalém, Virgem oferente sem igual<br>Vai apresenta ao Pai, teu Menino: Luz que chegou no Natal<br>E, junto à sua cruz, quando Deus morrer, fica de pé<br>Sim, Ele te salvou, mas o ofereceste por nós com toda fé",
      "Nós vamos renovar este sacrifício de Jesus<br>Morte e ressurreição, vida que brotou de sua oferta na cruz<br>Mãe, vem nos ensinar a fazer da vida uma oblação<br>Culto agradável a Deus é fazer a oferta do próprio coração"
    ],
    "hinario_numero": "115"
  },
  {
    "id": "tu-es-fhop",
    "name": "Tu És",
    "artist": "Florianópolis House Of Prayer",
    "youtube_url": "https://www.youtube.com/embed/YXnQ02HYB1w",
    "cifra_url": "https://www.cifraclub.com.br/florianopolis-house-of-prayer/tu-es-aguas-purificadoras",
    "letra_url": "https://www.letras.mus.br/florianopolis-house-of-prayer/tu-es",
    "content": [
      "Junto ao poço estava eu<br>Quando um homem judeu<br>Viu a sede que havia em mim<br>Sem me ouvir, conheceu<br>E me ofereceu uma água que jorra sem fim",
      "Dá-me de beber, pois tenho sede<br>Não quero mais buscar em outras fontes<br>Não precisarei aqui voltar pra minha sede saciar<br>Uma vez que eu já ouvi Teu falar",
      "Tu és por quem a minh'alma esperou<br>A fonte da vida que me encontrou<br>És o dom de Deus, o Messias<br>O meu Salvador"
    ]
  },
  {
    "id": "minha-essencia-thiago-brado",
    "name": "Minha Essência",
    "artist": "Thiago Brado",
    "youtube_url": "https://www.youtube.com/embed/bklas0_vUg4",
    "cifra_url": "https://www.cifraclub.com.br/thiago-brado/minha-essencia",
    "letra_url": "https://www.letras.mus.br/",
    "content": [
      "Vim até aqui, derramar o meu passado em Ti<br>Vim banhar os pés que andaram por aí<br>Sem carinho receber<br>Hoje estou aqui, não porque mereço, eu sei<br>Pois Tu sabes por onde eu andei<br>Conheces bem o meu perfume",
      "Mas Tu sabes também<br>Que o meu choro é sincero, porém<br>Não tenho nada a oferecer, meu Senhor<br>Mas Te dou a minha vida",
      "É tudo o que tenho, recebe o meu nada<br>Refaz a morada, habita em mim<br>Me pega em Teu colo<br>Me acalma em Teu peito<br>Sou Teu, sou eleito<br>E a minha essência é exalar Teu cheiro"
    ]
  },
  {
    "id": "gloria-eliana-ribeiro",
    "name": "Glória a Deus Nas Alturas",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/embed/LKczrJp8cXg",
    "cifra_url": "https://www.cifraclub.com.br/eliana-ribeiro/gloria-deus-nas-alturas",
    "letra_url": "https://www.letras.mus.br/eliana-ribeiro/783808",
    "content": [
      "Glória a Deus nas alturas<br>E paz na terra aos homens por Ele amados<br>Senhor Deus, Rei dos céus, Deus Pai todo-poderoso",
      "Nós vos louvamos<br>Nós vos bendizemos<br>Nós vos adoramos<br>Nós vos glorificamos<br>Nós vos damos graças por vossa imensa glória",
      "Senhor Jesus Cristo, Filho Unigênito<br>Senhor Deus, Cordeiro de Deus, Filho de Deus Pai<br>Vós que tirais o pecado do mundo, tende piedade de nós<br>Vós que tirais o pecado do mundo, acolhei a nossa súplica<br>Vós que estais à direita do Pai",
      "Tende piedade de nós<br>Só vós sois Santo<br>Só vós o Senhor<br>Só vós o Altíssimo, Jesus Cristo",
      "Com o Espírito Santo<br>Na glória de Deus Pai, amém!<br>Na glória de Deus Pai, amém!<br>Na glória de Deus Pai, amém!<br>Na glória de Deus Pai, amém!"
    ]
  },
  {
    "id": "eu-seguirei-frei-gilson",
    "name": "Eu Seguirei",
    "artist": "Frei Gilson",
    "youtube_url": "https://www.youtube.com/embed/o2QQWcLE7ac",
    "cifra_url": "https://www.cifraclub.com.br/frei-gilson/eu-seguirei",
    "letra_url": "https://www.letras.mus.br/frei-gilson/eu-seguirei",
    "content": [
      "Eu vou<br>Deixar-me guiar<br>E me abandonar no Teu querer<br>Preciso fazer a Tua vontade em minha vida",
      "Para onde eu irei?<br>Em quem me apoiarei?<br>Para onde eu irei?<br>Em quem me apoiarei?",
      "Eu seguirei<br>Eu irei aonde fores, Senhor<br>Eu seguirei<br>Eu irei aonde fores, Senhor",
      "Tua graça me basta<br>Teu amor me sustenta<br>Tua graça me basta<br>Teu amor me sustenta",
      "Eu Te seguirei<br>Eu Te seguirei<br>Eu Te seguirei",
      "Eu seguirei<br>Eu irei aonde fores, Senhor<br>Eu seguirei<br>Eu irei aonde fores, Senhor",
      "Tua graça me basta<br>Teu amor me sustenta<br>Tua graça me basta<br>Teu amor me sustenta"
    ]
  },
  {
    "id": "pai-nosso-pe-marcelo-rossi",
    "name": "Pai Nosso",
    "artist": "Pe Marcelo Rossi",
    "youtube_url": "https://www.youtube.com/embed/uhQcg9hpgwU",
    "cifra_url": "https://www.cifraclub.com.br/padre-marcelo-rossi/pai-nosso",
    "letra_url": "https://www.letras.mus.br/padre-marcelo-rossi/88612",
    "content": [
      "Pai nosso que estais no céu<br>Santificado seja o Teu nome<br>E venha a nós o Teu reino<br>E seja feita a Tua vontade",
      "Pai, meu Pai do céu, meu Pai do céu<br>Eu quase me esqueci, me esqueci<br>Que o Teu amor vela por mim, vela por mim<br>Que seja feito assim",
      "Meu Pai, meu Pai do céu, meu Pai do céu<br>Eu quase me esqueci, me esqueci<br>Que o Teu amor vela por mim, vela por mim<br>Que seja feito assim",
      "O alimento desse dia<br>Dai-nos agora e sempre<br>E perdoai nossas ofensas<br>De um modo maior com que perdoamos",
      "Pai, meu Pai do céu, meu Pai do céu<br>Eu quase me esqueci, me esqueci<br>Que o Teu amor vela por mim, vela por mim<br>Que seja feito assim",
      "Meu Pai, meu Pai do céu, meu Pai do céu<br>Eu quase me esqueci, me esqueci<br>Que o Teu amor vela por mim, vela por mim<br>Que seja feito assim",
      "E não nos deixeis cair em tentação<br>Mas livrai-nos de todo o mal, amém"
    ]
  },
  {
    "id": "vos-sois-o-caminh-a-verdade-e-a-vida",
    "name": "Vós Sois o Caminho, a Verdade e a Vida",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/eIxqHmdHTeo",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/vos-sois-caminho",
    "letra_url": "https://www.letras.mus.br/catolicas/1933500",
    "content": [
      "Vós sois o Caminho, a Verdade e a Vida<br>O Pão da Alegria descido do céu<br>Nós somos caminheiros que marcham para os céus<br>Jesus é o caminho que nos conduz a Deus",
      "Vós sois o Caminho, a Verdade e a Vida<br>O Pão da Alegria descido do céu<br>Da noite da mentira, das trevas para a luz<br>Busquemos a verdade, verdade é só Jesus",
      "Vós sois o Caminho, a Verdade e a Vida<br>O Pão da Alegria descido do céu<br>Pecar é não ter vida, pecar é não ter luz<br>Tem vida só quem segue os passos de Jesus",
      "Vós sois o Caminho, a Verdade e a Vida<br>O Pão da Alegria descido do céu<br>Jesus, verdade e vida, caminho que conduz<br>As almas peregrinas, que marcham para a luz"
    ]
  },
  {
    "id": "reunidos-aqui",
    "name": "Reunidos Aqui",
    "artist": "Pe Marcelo Rossi",
    "youtube_url": "https://www.youtube.com/embed/9q61K3lUR34",
    "cifra_url": "https://www.cifraclub.com.br/padre-marcelo-rossi/reunidos-aqui",
    "letra_url": "https://www.letras.mus.br/padre-marcelo-rossi",
    "content": [
      "Reunidos aqui<br>Só pra louvar ao Senhor<br>Novamente aqui<br>Em união",
      "Algo bom vai acontecer<br>Algo bom Deus tem para nós<br>Reunidos aqui<br>Só pra louvar o Senhor"
    ]
  },
  {
    "id": "vem-eu-mostratei",
    "name": "Vem eu mostrarei",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/5PfjKetvye8",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/vem-eu-mostrarei",
    "letra_url": "https://www.letras.mus.br/catolicas/1288063",
    "content": [
      "Vem, e eu mostrarei que o meu caminho te leva ao Pai<br>Guiarei os passos teus e junto a ti hei de seguir<br>Sim, eu irei e saberei como chegar ao fim<br>De onde vim, aonde vou, por onde irás, irei também",
      "Vem, eu te direi o que ainda estás a procurar<br>A verdade é como o sol e invadirá teu coração<br>Sim, eu irei e aprenderei minha razão de ser<br>Eu creio em ti que crês em mim e a tua luz verei a luz",
      "Vem, e eu te farei da minha vida participar<br>Viverás em mim aqui, viver em mim é o bem maior<br>Sim, eu irei e viverei a vida inteira assim<br>Eternidade é na verdade, o amor vivendo sempre em nós",
      "Vem, que a terra espera quem possa e queira realizar<br>Com amor, a construção de um mundo novo muito melhor!<br>Sim, eu irei e levarei teu nome aos meus irmãos<br>Iremos nós e o teu amor vai construir enfim a paz!"
    ],
    "hinario_numero": "202"
  },
  {
    "id": "eu-confesso-paulus",
    "name": "Eu Confesso",
    "artist": "Paulus",
    "youtube_url": "https://www.youtube.com/embed/hJ78ZoTxCr0",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/eu-confesso",
    "letra_url": "https://www.letras.mus.br/paulus/eu-confesso/",
    "content": [
      "Eu confesso a Deus e a vós irmãos<br>Tantas vezes pequei, não fui fiel<br>Pensamentos e palavras, atitudes e omissões<br>Por minha culpa, tão grande culpa",
      "Senhor piedade, Cristo piedade, tem piedade, ó Senhor<br>Senhor piedade, Cristo piedade, tem piedade, ó Senhor",
      "Peço à Virgem Maria, nossa Mãe<br>E a vós meus irmãos, rogueis por mim<br>A Deus Pai que nos perdoa e nos sustenta em Sua mão<br>Por Seu amor, tão grande amor",
      "Senhor piedade, Cristo piedade, tem piedade, ó Senhor<br>Senhor piedade, Cristo piedade, tem piedade, ó Senhor"
    ]
  },
  {
    "id": "eu-sou-maravilha",
    "name": "Eu Sou Maravilha",
    "artist": "Banda Bom Pastor",
    "youtube_url": "",
    "content": [
      "O Pai é o que ama<br>O Filho é o amado<br>E o Espírito Santo é o amor",
      "Eu sou maravilha aos olhos do Pai<br>Criatura vinda da mente perfeita de Deus"
    ]
  },
  {
    "id": "o-pao-da-vida-pe-zeca",
    "name": "O Pão da Vida",
    "artist": "Padre Zeca",
    "youtube_url": "",
    "content": [
      "Na comunhão, Jesus Se dá no pão<br>O Cordeiro imolado é refeição<br>Nosso alimento de amor e salvação<br>Em torno deste altar somos irmãos",
      "O pão da vida és Tu, Jesus, o pão do céu<br>O caminho, a verdade, via de amor<br>Dom de Deus, nosso Redentor",
      "Toma e come<br>Isto e o meu corpo<br>Que do trigo se faz pao, e refeicao<br>Na Eucaristia<br>O Vinho de torna Sangue<br>Verdadeira bebida, nossa alegria"
    ],
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=199"
  },
  {
    "id": "porque-ele-vive",
    "name": "Porque Ele Vive",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=8cmOH8J7iIo",
    "content": [
      "Deus enviou seu filho amado<br>Para morrer em meu lugar<br>Na cruz pagou por meus pecados<br>Mas o sepulcro vazio está porque ele vive",
      "Porque ele vive, eu posso crer no amanhã<br>Porque ele vive, temor não há<br>Mas eu bem sei que o meu futuro<br>Está nas mãos do meu Jesus que vivo está",
      "Um dia eu vou cruzar os rios<br>E verei então, um céu de luz<br>E verei que lá, em plena glória<br>Vitorioso, vive e reina o meu Jesus",
      "Porque ele vive, eu posso crer no amanhã<br>Porque ele vive, temor não há<br>Mas eu bem sei que o meu futuro<br>Está nas mãos do meu Jesus que vivo está"
    ],
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=195"
  },
  {
    "id": "ao-ouvir-tua-voz-shalom",
    "name": "Ao Ouvir Tua Voz",
    "artist": "Shalom",
    "youtube_url": "",
    "content": [
      "Aleluia! Aleluia!<br>Aleluia! Aleluia!",
      "Ao ouvir tua voz<br>Nosso coração se encheu de alegria<br>E com júbilo sem fim nós cantaremos<br>A tua paz!",
      "Aleluia! Aleluia!<br>Aleluia! Aleluia!"
    ],
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=89"
  },
  {
    "id": "tu-me-guias-dany-grace",
    "name": "Tu me guias",
    "artist": "Dany Grace",
    "youtube_url": "",
    "content": [
      "Tu me guias, mansamente<br>Com tua vara e teu cajado<br>Por montanhas e por vales<br>Guardarás em paz minh'alma",
      "Descansarei<br>A sombra de tuas asas<br>Minh'alma tem sede de ti",
      "Oh meu deus<br>Do mal me guardas<br>Tu és tudo para mim<br>Pastor da minha vida<br>Minh'alma tem sede de ti"
    ]
  },
  {
    "id": "ser-conhecido-de-deus",
    "name": "Ser Conhecido de Deus",
    "artist": "Renascer Praise",
    "youtube_url": "",
    "content": [
      "Quero me apresentar a Ti, ó Deus<br>Te ofertar em louvor<br>Me entregar, me derramar<br>Os Teus planos cumprir",
      "Que possas achar em mim a voz<br>Que deseja ouvir<br>Que toca o Espírito, abre os céus<br>E enche o Teu coração",
      "Ser reconhecido, marcado por transformação<br>Aprovado pelo fogo, habilitado pela unção<br>Sabe todos os meus dias<br>Que pra vida e para morte, eu vou andar com Deus",
      "O Senhor conhece os que são Seus<br>Ouve a voz sincera de um adorador<br>Me separou, me marcou no Seu altar<br>Para servir"
    ]
  },
  {
    "id": "o-povo-de-deus-pe-zezinho",
    "name": "O Povo de Deus",
    "artist": "Padre Zezinho",
    "youtube_url": "https://www.youtube.com/watch?v=pF9po-45uNw",
    "content": [
      "O povo de Deus no deserto andava<br>Mas à sua frente Alguém caminhava<br>O povo de Deus era rico de nada<br>Só tinha a esperança e o pó da estrada",
      "Também sou Teu povo, Senhor<br>E estou nessa estrada<br>Somente a Tua graça me basta e mais nada!",
      "O povo de Deus também vacilava<br>Às vezes custava a crer no amor<br>O povo de Deus, chorando, rezava<br>Pedia perdão e recomeçava",
      "Também sou Teu povo, Senhor<br>E estou nessa estrada<br>Somente a Tua graça me basta e mais nada!",
      "O povo de Deus também teve fome<br>E Tu lhe mandaste o pão lá do céu<br>O povo de Deus, cantando, deu graças<br>Provou Teu amor, Teu amor que não passa",
      "Também sou Teu povo, Senhor<br>E estou nessa estrada<br>Somente a Tua graça me basta e mais nada!",
      "O povo de Deus ao longe avistou<br>A terra querida que o amor preparou<br>O povo de Deus corria e cantava<br>E nos seus louvores, Teu poder proclamava",
      "Também sou Teu povo, Senhor<br>E estou nessa estrada<br>Somente a Tua graça me basta e mais nada!"
    ],
    "hinario_numero": "250",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=261"
  },
  {
    "id": "hosana-hey",
    "name": "Hosana Hey",
    "artist": "Roberto Malvezzi",
    "youtube_url": "https://www.youtube.com/watch?v=8EBXWQ798Ls",
    "content": [
      "Hosana, hey! Hosana, ha!<br>Hosana, hey! Hosana, hey! Hosana, ha!",
      "Ele é o Santo, é o filho de Maria<br>É o Deus de Israel<br>É o filho de Davi",
      "Hosana, hey! Hosana, ha!<br>Hosana, hey! Hosana, hey! Hosana, ha!",
      "Vamos a Ele com as flores dos trigais<br>Com os ramos de oliveiras<br>Com alegria e muita paz",
      "Hosana, hey! Hosana, ha!<br>Hosana, hey! Hosana, hey! Hosana, ha!",
      "Ele é o Cristo, é o unificador<br>É Hosana nas alturas<br>É Hosana no amor",
      "Hosana, hey! Hosana, ha!<br>Hosana, hey! Hosana, hey! Hosana, ha!",
      "Ele é a alegria, é a razão de meu viver<br>É a vida de meus dias<br>É amparo no sofrer",
      "Hosana, hey! Hosana, ha!<br>Hosana, hey! Hosana, hey! Hosana, ha!"
    ],
    "hinario_numero": "240",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=245"
  },
  {
    "id": "louvemos-ao-senhor",
    "name": "Louvemos Ao Senhor",
    "artist": "Comunidade da Graça",
    "youtube_url": "https://www.youtube.com/watch?v=76S1BZ9EN2k",
    "content": [
      "Louvemos ao Senhor, louvemos ao Senhor<br>Adoremos nos seu santo monte<br>Nosso amado Pai, seu nome é santo<br>Louvamos ao Senhor<br>Pois seu nome é santo",
      "Magnifiquemos ao Senhor<br>Ao Rei que é digno de louvor<br>Excelso, supremo e mui digno de louvor",
      "Hosana, hosana, hosana ao nosso Rei<br>Cristo é a nossa vida, o motivo de louvor<br>Em nosso novo coração<br>Pois morreu a nossa morte, pra vivermos sua vida<br>Nos trouxe grande salvação"
    ]
  },
  {
    "id": "tomai-e-come",
    "name": "Tomai e Come",
    "artist": "",
    "youtube_url": "",
    "content": [
      "Comam do Pão, bebam do Cálice<br>Quem de Mim vem não terá fome",
      "Comam do Pão, bebam do Cálic/e<br>Quem de Mim crêr não terá sede"
    ]
  },
  {
    "id": "a-ti-meu-deus",
    "name": "A Ti, Meu Deus",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=07KrTwjlKhY",
    "content": [
      "A Ti, meu Deus<br>Elevo meu coração<br>Elevo as minhas mãos<br>Meu olhar, minha voz",
      "A Ti, meu Deus<br>Eu quero oferecer<br>Meus passos e meu viver<br>Meus caminhos, meu sofrer",
      "A Tua ternura, Senhor, vem me abraçar<br>E a Tua bondade infinita me perdoar<br>Vou ser o Teu seguidor e Te dar o meu coração<br>Eu quero sentir o calor de Tuas mãos",
      "A Ti, meu Deus<br>Que és bom e que tens amor<br>Ao pobre, ao sofredor<br>Vou servir, esperar",
      "Em Ti, meu Deus<br>Humildes se alegrarão<br>Cantando a nova canção<br>De esperança e de paz",
      "A Tua ternura, Senhor, vem me abraçar<br>E a Tua bondade infinita me perdoar<br>Vou ser o Teu seguidor e Te dar o meu coração<br>Eu quero sentir o calor de Tuas mãos"
    ]
  },
  {
    "id": "presenca-linda-netinho",
    "name": "Presença Linda",
    "artist": "Netinho",
    "youtube_url": "",
    "content": [
      "É tão bom receber o Teu corpo<br>E sentir Tua presença em minh'alma<br>Todo amor começado no altar<br>Em minha vida ele continuará",
      "Presença tão linda e serena<br>Minhas mãos até podem tocar<br>És o Deus verdadeiro entre nós<br>Que por amor se deixa alcançar",
      "Te adoro, Te louvo, porque sei que em mim Tu estás!<br>Me amas, Te amo, oh! amado, vem comigo ficar"
    ]
  },
  {
    "id": "perdao-senhor-catolicas",
    "name": "Perdão Senhor",
    "artist": "Catolicas",
    "youtube_url": "https://www.youtube.com/watch?v=uAefMX386S4",
    "content": [
      "Perdão, Senhor, tantos erros cometi<br>Perdão, Senhor, tantas vezes me omiti<br>Perdão, Senhor pelos males que causei<br>Pelas coisas que falei, pelo irmão que eu julguei<br>Perdão, Senhor, pelos males que causei<br>Pelas coisas que falei, pelo irmão que eu julguei",
      "Piedade, Senhor, tem piedade, senhor<br>Meu pecado vem lavar com seu amor<br>Piedade, Senhor, tem piedade, senhor<br>E liberta minha alma para o amor",
      "Perdão, Senhor porque sou tão pecador<br>Perdão, Senhor, sou pequeno e sem valor<br>Mas mesmo assim tu me amas<br>Quero então te entregar meu coração<br>Suplicar o teu perdão<br>Mas mesmo assim tu me amas<br>Quero então te entregar meu coração<br>Suplicar o teu perdão",
      "Piedade, Senhor, tem piedade, senhor<br>Meu pecado vem lavar com seu amor<br>Piedade, Senhor, tem piedade, senhor<br>E liberta minha alma para o amor",
      "Perdão, Senhor, tantos erros cometi<br>Perdão, Senhor, tantas vezes me omiti<br>Perdão, Senhor pelos males que causei<br>Pelas coisas que falei, pelo irmão que eu julguei<br>Perdão, Senhor, pelos males que causei<br>Pelas coisas que falei, pelo irmão que eu julguei",
      "Piedade, Senhor, tem piedade, senhor<br>Meu pecado vem lavar com seu amor<br>Piedade, Senhor, tem piedade, senhor<br>E liberta minha alma para o amor",
      "Perdão, Senhor porque sou tão pecador<br>Perdão, Senhor, sou pequeno e sem valor<br>Mas mesmo assim tu me amas<br>Quero então te entregar meu coração<br>Suplicar o teu perdão<br>Mas mesmo assim tu me amas<br>Quero então te entregar meu coração<br>Suplicar o teu perdão",
      "Piedade, Senhor, tem piedade, senhor<br>Meu pecado vem lavar com seu amor<br>Piedade, Senhor, tem piedade, senhor<br>E liberta minha alma para o amor"
    ],
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=334"
  },
  {
    "id": "que-santidade-de-vida",
    "name": "Que Santidade de Vida",
    "artist": "Jonas Abib",
    "youtube_url": "https://www.youtube.com/watch?v=nIVZQssjSUo",
    "cifra_url": "https://www.cifraclub.com.br/padre-jonas/que-santidade-de-vida",
    "content": [
      "Que santidade de vida<br>Que homens devemos ser<br>Pois se tudo no céu e na terra<br>O Senhor chamará",
      "Que respeito para com Deus<br>Que lutas devemos travar?<br>No novo céu e na nova terra<br>Iremos morar",
      "Somos Senhor tua Igreja<br>Que aguarda e apressa<br>Tua vinda gloriosa<br>Que o Senhor nos encontre em paz<br>Puros e santos",
      "Que é feito da sua promessa?<br>Perguntam e zombam de Deus",
      "Mas o Senhor virá<br>E Ele não tardará<br>Que eu seja santo, santo, santo<br>Pois Deus é Santo, Santo, Santo<br>Que a santidade da minha vida apresse o Senhor<br>E Ele logo virá (2x)",
      "Somos Senhor tua Igreja<br>Que aguarda e apressa<br>Tua vinda gloriosa<br>Que o Senhor nos encontre em paz<br>Puros e santos"
    ],
    "hinario_numero": "256"
  },
  {
    "id": "terra-seca-fraternidade-sao-joao-paulo-ii",
    "name": "Terra Seca",
    "artist": "Fraternidade São João Paulo II",
    "youtube_url": "",
    "content": [
      "Somente em Ti construirei a minha casa<br>Somente em Ti colocarei minha esperança (2x)",
      "Pois só em Ti minh'alma achou descanso<br>Pois só em Ti eu pude respirar (2x)",
      "E o meu coração deseja Te encontrar<br>Como a terra seca anseia pela chuva<br>Vem me saciar<br>Pois eu descobri<br>Que aqui é o meu lugar (2x)"
    ]
  },
  {
    "id": "estas-entre-nos",
    "name": "Estás entre nós",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/watch?v=GyA1-MkKzL0",
    "content": [
      "Tu és minha vida outro Deus não há<br>Tu és minha estrada a minha verdade<br>Em Tua palavra eu caminharei<br>Enquanto eu viver e até quando Tu quiseres",
      "Já não sentirei temor<br>Pois estás aqui<br>Tu estás no meio de nós",
      "Creio em Ti, Senhor<br>Vindo de Maria<br>Filho eterno e santo<br>Homem como nós",
      "Tu morreste por amor<br>Vivo estás em nós<br>Unidade Trina<br>Com o Espírito e o Pai",
      "E um dia, eu bem sei<br>Tu retornarás<br>E abrirás o Reino do Céus",
      "Tu és minha força, outro Deus não há<br>Tu és minha paz, minha liberdade<br>Nada nesta vida, nos separará<br>Em Tuas mãos seguras, minha vida guardarás",
      "Eu não temerei o mal<br>Tu me livrarás<br>E no Teu perdão, viverei",
      "Óh, Senhor da vida<br>Creio sempre em Ti<br>Filho Salvador<br>Eu espero em Ti",
      "Santo Espírito de amor<br>Desce sobre nós<br>Tu, de mil caminhos<br>Nos conduzes a uma fé",
      "E por mil estradas<br>Onde andarmos nós<br>Qual semente nos levarás?"
    ],
    "hinario_numero": "198",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=159"
  },
  {
    "id": "buscai-primeiro",
    "name": "Buscai Primeiro",
    "artist": "Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=EFFsMVg_uFU",
    "content": [
      "Buscai primeiro o reino de DeusE a sua justiça<br>Todas as coisas vos serão acrescentadas<br>Alelu-, aleluia",
      "Não só de pão o homem viverá<br>Mas de toda palavra<br>Que procede da boca de Deus<br>Alelu-, aleluia",
      "Buscai primeiro o reino de DeusE a sua justiça<br>Todas as coisas vos serão acrescentadas<br>Alelu-, aleluia"
    ],
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=123"
  },
  {
    "id": "ha-um-barco-esquecido-na-praia",
    "name": "Há um barco esquecido na praia",
    "artist": "Padre Zezinho",
    "youtube_url": "",
    "content": [
      "Há um barco esquecido na praia<br>Já não leva ninguém a pescar<br>É o barco de André e de Pedro<br><br>Que partiram pra não mais voltar",
      "Quantas vezes partiram seguros<br>Enfrentando os perigos do mar<br>Era chuva, era noite, era escuro<br>Mas os dois precisavam pescar",
      "De repente, aparece Jesus<br>Pouco a pouco se acende uma luz<br>É preciso pescar diferente<br>Que o povo já sente que o tempo chegou<br>E partiram sem mesmo pensar<br>Nos perigos de profetizar",
      "Há um barco esquecido na praia<br>Um barco esquecido na praia<br>Um barco esquecido na praia",
      "Há um barco esquecido na praia<br>Já não leva ninguém a pescar<br>É o barco de João e Tiago<br>Que partiram pra não mais voltar",
      "Quantas vezes em tempos sombrios<br>Enfrentando os perigos do mar<br>Barco e rede voltavam vazios<br>Mas os dois precisavam pescar",
      "De repente, aparece Jesus<br>Pouco a pouco se acende uma luz<br>É preciso pescar diferente<br>Que o povo já sente que o tempo chegou<br>E partiram sem mesmo pensar<br>Nos perigos de profetizar",
      "Há um barco esquecido na praia<br>Um barco esquecido na praia<br>Um barco esquecido na praia",
      "Quantos barcos deixados na praia<br>Entre eles o meu deve estar<br>Era o barco dos sonhos que eu tinha<br>Mas eu nunca deixei de sonhar",
      "Quanta vez enfrentei o perigo<br>No meu barco de sonho a singrar<br>Jesus Cristo remava comigo<br>Eu no leme, Jesus a remar",
      "De repente, me envolve uma luz<br>E eu entrego o meu leme a Jesus<br>É preciso pescar diferente<br>Que o povo já sente que o tempo chegou<br>E partimos pra onde ele quis<br>Tenho cruzes mas vivo feliz",
      "Há um barco esquecido na praia<br>Um barco esquecido na praia<br>Um barco esquecido na praia"
    ]
  },
  {
    "id": "conheco-um-coracao-marcelo-rossi",
    "name": "Conheço um Coração",
    "artist": "Padre Marcelo Rossi",
    "youtube_url": "https://www.youtube.com/watch?v=9CGiPvgKArE",
    "content": [
      "Conheço um coração tão manso, humilde e sereno<br>Que louva ao Pai por revelar seu nome aos pequenos<br>Que tem o dom de amar, que sabe perdoar<br>E deu a vida para nos salvar!",
      "Jesus, manda Teu Espírito<br>Para transformar meu coração<br>Jesus, manda Teu Espírito<br>Para transformar meu coração",
      "Ás vezes no meu peito bate um coração de pedra<br>Magoado, frio, sem vida, aqui dentro ele me aperta<br>Não quer saber de amar, nem sabe perdoar<br>Quer tudo e não sabe partilhar",
      "Jesus, manda Teu Espírito<br>Para transformar meu coração<br>Jesus, manda Teu Espírito<br>Para transformar meu coração",
      "Lava, purifica e restaura-me de novo<br>Serás o nosso Deus e nós seremos o Seu povo<br>Derrama sobre nós, a água do amor<br>O Espírito de Deus, nosso Senhor!",
      "Jesus, manda Teu Espírito<br>Para transformar meu coração<br>Jesus, manda Teu Espírito<br>Para transformar meu coração"
    ],
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=124"
  },
  {
    "id": "divino-hospede",
    "name": "Divino Hóspede",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "content": [
      "Bem vindo, Tu que trazes a Boa Nova<br>Bem vindo, Tu que trazes o Reino dos Céus",
      "És Vida! És Esperança! Tua presença é presença de Deus<br>Bem-vindo, Tu que trazes a Boa Nova!",
      "Podes entrar, Divino Hóspede, podes entrar em meu<br>Coração. Essa é a casa que preparei pra te acolher (2x)",
      "Bem vindo, Tu que falas de amor e perdão<br>Bem Vindo, Tu que falas de um mundo novo",
      "És Luz! És Porta! Como discípulo eu quero te acolher<br>Bem Vindo, Tu que falas de amor e perdão",
      "Podes entrar, Divino Hóspede, podes entrar em meu<br>Coração. Essa é a casa que preparei pra te acolher (2x)",
      "Bem vindo tu que mostras a fortaleza<br>Bem vindo tu que mostras coragem e fé",
      "És força, perseverança o teu exemplo é exemplo de amor<br>Bem vindo tu que mostras a fortaleza",
      "Podes entrar, Divino Hóspede, podes entrar em meu<br>Coração. Essa é a casa que preparei pra te acolher (2x)",
      "Bem vindo tu que levas sabedoria<br>Bem vindo tu que levas o entendimento<br>És sopro és claridade, o Teu conselho nos quer ensinar<br>Bem vindo tu que levas sabedoria",
      "Podes entrar, Divino Hóspede, podes entrar em meu<br>Coração. Essa é a casa que preparei pra te acolher (2x)",
      "Bem vindo tu que tocas com piedade<br>Bem vindo tu que tocas o coração",
      "És pão, és vinho<br>És alimento que traz salvação<br>Bem vindo tu que tocas com piedade.",
      "Podes entrar, Divino Hóspede, podes entrar em meu<br>Coração. Essa é a casa que preparei pra te acolher (2x)"
    ]
  },
  {
    "id": "te-dou-meu-coracao",
    "name": "Te dou meu Coração",
    "artist": "",
    "youtube_url": "",
    "content": [
      "Te dou meu coração,<br>E tudo que há em mim.<br>Entrego meu viver<br>Por amor a Ti, meu Rei!",
      "Meus sonhos rendo a Ti<br>E meus direitos dou.<br>O orgulho vou trocar<br>Pela vida do Senhor.",
      "E eu entrego tudo a Ti,<br>Tudo a Ti.",
      "Eu canto esta canção<br>De entrega a Ti, Jesus,<br>E o que o mundo dá<br>Eu deixo aos pés da cruz.",
      "Por conhecer a Ti,<br>Teu nome dar louvor,<br>Sentir Tua alegria,<br>Partilhando Tua dor.",
      "E eu entrego tudo a Ti,<br>Tudo a Ti."
    ]
  },
  {
    "id": "a-nos-descei-divina-luz",
    "name": "A Nós Descei, Divina Luz",
    "artist": "Músicas Católicas",
    "youtube_url": "",
    "content": [
      "A nós descei, Divina Luz<br>A nós descei, Divina Luz<br>Em nossas almas acendei<br>O amor, o amor de Jesus<br>Em nossas almas acendei<br>O amor, o amor de Jesus",
      "Vinde, Santo Espírito, e do Céu mandai<br>De tua luz um raio, de tua luz um",
      "Vinde, Pai dos pobres, doador dos dons<br>Luz dos corações, luz dos corações",
      "Grão consolador, nossa alma habitei<br>E nos confortai, e nos confortai",
      "Aleluia, Aleluia, Aleluia, Aleluia",
      "A nós descei, Divina Luz<br>A nós descei, Divina Luz<br>Em nossas almas acendei<br>O amor, o amor de Jesus<br>Em nossas almas acendei<br>O amor, o amor de Jesus"
    ]
  },
  {
    "id": "como-a-ovelha-perdida-catolicas",
    "name": "Como a Ovelha Perdida",
    "artist": "Católicas",
    "youtube_url": "",
    "content": [
      "Como a ovelha perdida, pelo pecado ferida<br>Eu te suplico perdão, ó bom pastor.",
      "Kyrie Eleison (x3)",
      "Como o ladrão perdoado, encontro o paraíso ao teu lado<br>Lembra-te de mim, pecador por tua cruz.",
      "Christe Eleison (x3)",
      "Como a pecadora caída, derramo aos teus pés minha vida<br>Vê as lágrimas do meu coração e salva-me!",
      "Kyrie Eleison (x3)"
    ]
  },
  {
    "id": "muito-perdoais-shalom",
    "name": "Muito Perdoais",
    "artist": "Shalom",
    "youtube_url": "",
    "content": [
      "Senhor que viestes<br>Não para condenar<br>Mas para perdoar<br>Tende piedade de nós",
      "Kyrie eleison<br>Kyrie eleison<br>Kyrie eleison",
      "Cristo, que vos alegrais<br>Pelo pecador arrependido<br>Tende de piedade de nós",
      "Christe eleison<br>Kyrie eleison<br>Kyrie eleison",
      "Senhor, que muito perdoais<br>A todo aquele<br>Que muito ama<br>Tende piedade de nós",
      "Kyrie eleison<br>Kyrie eleison<br>Kyrie eleison"
    ],
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=59"
  },
  {
    "id": "bandeira-do-divino",
    "name": "Bandeira do Divino",
    "artist": "Ivan Lins",
    "youtube_url": "https://www.youtube.com/embed/Cj2I8_Cqpz0",
    "cifra_url": "",
    "content": [
      "Os devotos do Divino<br>Vão abrir sua morada<br>Pra bandeira do Menino<br>Ser bem-vinda, ser louvada, ai, ai",
      "Deus vos salve esse devoto<br>Pela esmola em vosso nome<br>Dando água a quem tem sede<br>Dando pão a quem tem fome, ai, ai",
      "A bandeira acredita<br>Que a semente seja tanta<br>Que essa mesa seja farta<br>Que essa casa seja santa, ai, ai",
      "Que o perdão seja sagrado<br>Que a fé seja infinita<br>Que o homem seja livre<br>Que a justiça sobreviva, ai, ai",
      "Assim como os três reis magos<br>Que seguiram a estrela-guia<br>A bandeira segue em frente<br>Atrás de melhores dias, ai, ai",
      "No estandarte vai escrito<br>Que Ele voltará de novo<br>E o Rei será bendito<br>Ele nascerá do povo, ai, ai"
    ]
  },
  {
    "id": "deixa-a-luz-do-ceu-entrar",
    "name": "Deixa a luz do céu entrar",
    "artist": "Católicas",
    "youtube_url": "https://www.youtube.com/embed/OY_L8h7LfVE",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/deixa-luz-do-ceu-entrar",
    "content": [
      "Tu anseias, eu bem sei, por salvação<br>Tens desejo de banir a escuridão<br>Abre, pois, de par em par, teu coração<br>E deixa a luz do céu entrar",
      "Deixa a luz do céu entrar<br>Deixa a luz do céu entrar<br>Abre bem as portas do teu coração<br>E deixa a luz do céu entrar",
      "Cristo, a luz do céu, em ti quer habitar<br>Para as trevas do pecado dissipar<br>Teu caminho e coração iluminar<br>E deixa a luz do céu entrar",
      "Deixa a luz do céu entrar<br>Deixa a luz do céu entrar<br>Abre bem as portas do teu coração<br>E deixa a luz do céu entrar",
      "Que alegria andar ao brilho dessa luz<br>Vida eterna e paz no coração produz<br>Ó, aceita agora o Salvador Jesus<br>E deixa a luz do céu entrar",
      "Deixa a luz do céu entrar<br>Deixa a luz do céu entrar<br>Abre bem as portas do teu coração<br>E deixa a luz do céu entrar"
    ]
  },
  {
    "id": "deixa-a-bandeira-passar",
    "name": "Deixa a Bandeira Passar",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/fHXv3YjgNvw&t",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/deixa-a-bandeira-passar",
    "content": [
      "Vem nos tocar Santo Espírito<br>Vem espalhar teus encantos<br>Tua bandeira em paz vai partir<br>meu coração faz a porta se abrir",
      "Deixa a bandeira passar<br>deixa a bandeira entrar<br>é o Espírito Santo, chegando, chegando<br>pra te abençoar<br>Junta tua família<br>e prepara teu lar<br>numa salva de flores<br>Promessas, louvores, vamos ofertar",
      "Vem consolar teus aflitos<br>traz com teu manto a justiça<br>Muitos devotos se juntam a seguir<br>tua bandeira passagem vem pedir"
    ]
  },
  {
    "id": "a-mae-do-carmelo",
    "name": "A Mãe do Carmelo",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/fHXv3YjgNvw&t",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/deixa-a-bandeira-passar",
    "content": [
      "Óh! Minha Mãe do Carmelo<br>Sê sempre pra mim, Maria<br>Conduze-me pela mão<br>Nos caminhos desta vida",
      "Ave Maria! Ave Maria!<br>Ave Maria! Ave Maria! (2x)"
    ]
  },
  {
    "id": "aleluia-aleluia-aleluia",
    "name": "Aleluia, Aleluia, Aleluia, Aleluia",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/KSOl5fe6MFk&t",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/aleluia-aleluia-aleluia-alelu-u-u-uia",
    "content": [
      "Aleluia, aleluia, aleluia, aleluuuuia"
    ]
  },
  {
    "id": "daqui-do-meu-lugar-pe-zezinho",
    "name": "Daqui do Meu Lugar",
    "artist": "Padre Zezinho",
    "youtube_url": "https://www.youtube.com/embed/pdw5xVjMwKo",
    "cifra_url": "https://www.cifraclub.com.br/padre-zezinho/daqui-do-meu-lugar",
    "content": [
      "Daqui do meu lugar, eu olho o teu altar<br>E fico a imaginar aquele pão, aquela refeição<br>Partiste aquele pão e o deste aos teus irmãos<br>Criaste a religião do pão do céu<br>Do pão que vem do céu",
      "Somos a Igreja do pão<br>Do pão repartido, e do abraço e da paz (2x)",
      "Daqui do meu lugar, eu olho o teu altar<br>E fico a imaginar aquela paz, aquela comunhão<br>Viveste aquela paz e a deste aos teus irmãos<br>Criaste a religião do pão da paz<br>Da paz que vem do céu",
      "Somos a Igreja do pão<br>Do pão repartido, e do abraço e da paz (2x)"
    ]
  },
  {
    "id": "santo-capella",
    "name": "Santo",
    "artist": "Banda Capella",
    "youtube_url": "https://www.youtube.com/embed/vzykmWYLToo,",
    "cifra_url": "https://www.cifraclub.com.br/banda-capella/santo",
    "content": [
      "Santo, Santo, Santo é o Senhor, Senhor Deus do Universo<br>O céu e a terra proclamam a Vossa glória",
      "Santo, Santo, Santo é o Senhor, Senhor Deus do Universo<br>O céu e a terra proclamam a Vossa glória<br>Hosana no alto céu",
      "Bendito é aquele que vem em nome do Senhor<br>Hosana, Hosana no alto céu, Hosana, Hosana no alto céu",
      "Santo, Santo, Santo é o Senhor, Senhor Deus do Universo<br>O céu e a terra proclamam a Vossa glória, Hosana no alto céu"
    ]
  },
  {
    "id": "presenca-real-salette-ferreira",
    "name": "Presença Real",
    "artist": "Salette Ferreira",
    "youtube_url": "https://www.youtube.com/embed/vzykmWYLToo",
    "cifra_url": "https://www.cifraclub.com.br/banda-capella/santo",
    "content": [
      "Presença real na Hóstia Santa<br>Presença real de Cristo Jesus<br>Cordeiro imolado, puro e sem mancha<br>O cordeiro é o filho de Deus criador",
      "Eu Te adoro, eu Te louvo, eu Te amo<br>Eu Te espero, meu Senhor",
      "O pão que alimenta e dá vida eterna<br>O pão é o corpo de nosso Senhor<br>O vinho que salva e me dá coragem<br>O vinho é o sangue do meu redentor",
      "Eu Te adoro, eu Te louvo, eu Te amo<br>Eu Te espero, meu Senhor",
      "Presença real na Hóstia Santa<br>Presença real de Cristo Jesus<br>Que sob o véu do sacramento<br>Contemplo a face, do meu Salvador.",
      "Eu Te adoro, eu Te louvo, eu Te amo<br>Eu Te espero, meu Senhor"
    ]
  },
  {
    "id": "porta-do-ceu-eliana-ribeiro",
    "name": "Porta do Céu",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/embed/oP1u5PepUHY,",
    "cifra_url": "https://www.cifraclub.com.br/eliana-ribeiro/porta-do-ceu",
    "content": [
      "Se a dor te toma por demais<br>Se o mundo não te crê jamais<br>Sabe, pois, que há alguém por ti<br>Orando, intercedendo, há sim!",
      "Puro esplendor e amor de mãe<br>Sacrário vivo de Deus Pai<br>Em ti Maria eu encontrei<br>A vida que pra mim eu quis",
      "Imaginei como seria o paraíso de Jesus<br>Com paz e harmonia em nossos corações<br>Pra sempre então seria eterno em louvor<br>Aquele que um dia veio e nos salvou",
      "Ó Mãe santíssima, me leva a Deus<br>E pra sempre exultarei com cantos<br>Tenros de louvor, buscando a salvação",
      "E nessa hora que eu te rogo aqui<br>Dentro em meu peito está a vontade<br>De te conhecer, Maria tu que és porta do céu"
    ]
  },
  {
    "id": "amados-por-deus-shalom",
    "name": "Amados Por Deus",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/embed/oP1u5PepUHY,",
    "cifra_url": "https://www.cifraclub.com.br/eliana-ribeiro/porta-do-ceu",
    "content": [
      "Glória, ô glória a Deus nas alturas<br>Paz na terra aos homens amados",
      "Glória, ô glória a Deus nas alturas<br>Paz na Terra aos homens amados por Deus",
      "Senhor Deus, Rei dos Céus<br>Deus Pai, Onipotente<br>Nós vos louvamos, vos bendizemos<br>Adoramos, glorificamos, vos damos graças",
      "Por Vossa Imensa Glória<br>Senhor Jesus Cristo, Filho Unigênito<br>Senhor Deus, Cordeiro de Deus<br>Filho de Deus Pai",
      "Vós que tirais o pecado do mundo<br>Tende piedade de nós<br>Vós que tirais o pecado do mundo<br>Acolhei a nossa súplica<br>Vós que estais à direita do Pai<br>Tende piedade de nós<br>Só vós sois o Santo<br>Só vós o Senhor<br>O Altíssimo Jesus Cristo<br>Com o Espírito Santo",
      "Na glória de Deus Pai, amém<br>Glória, ô glória a Deus nas alturas<br>Paz na terra aos homens amados<br>Glória, ô glória a Deus nas alturas<br>Paz na terra aos homens amados por Deus<br>Aos homens amados por Deus<br>Aos homens amados por Deus"
    ]
  },
  {
    "id": "maria-pura-santa",
    "name": "Maria pura e Santa",
    "artist": "Católicas",
    "youtube_url": "https://www.youtube.com/embed/=2iufohIJFcg",
    "cifra_url": "https://ritmodelouvor.com.br/cifra/render/REh6NHRuckxLQ01NMXQ1dHUwQ290S25Bb2I4S0IwTlgvZmF2b3JpdGUvcmVuZGVyLzA=",
    "content": [
      "MARIA PURA E SANTA AOS OLHOS DO SENHOR<br>POR DEUS FOSTE ESCOLHIDA PRA SERES MÃE DA VIDA, MÃE DO SALVADOR.",
      "AO SERMOS CHAMADOS COMO TU<br>SEGUIMOS A LUZ DOS PASSOS TEUS<br>E ESTAMOS AQUI DIZENDO SIM AO NOSSO DEUS (BIS)",
      "TU FOSTE PEREGRINA DA NOSSA REDENÇÃO<br>POR ONDE TU ANDAVAS A LUZ DE DEUS LEVAVAS NO TEU CORAÇÃO.",
      "AO SERMOS CHAMADOS COMO TU<br>SEGUIMOS A LUZ DOS PASSOS TEUS<br>E ESTAMOS AQUI DIZENDO SIM AO NOSSO DEUS (BIS)",
      "A NOSSA VIDA HUMANA DEUS CONDUZIRÁS.<br>TU ÉS A ESPERANÇA A MÃO QUE NOS ALCANÇA TODO BEM E A PAZ.",
      "AO SERMOS CHAMADOS COMO TU<br>SEGUIMOS A LUZ DOS PASSOS TEUS<br>E ESTAMOS AQUI DIZENDO SIM AO NOSSO DEUS (BIS)"
    ]
  },
  {
    "id": "senhor-que-vistes-salvar",
    "name": "Senhor que Vistes Salvar",
    "artist": "Padre Zeca",
    "youtube_url": "https://www.youtube.com/embed/5YRbz4NXGtA&t",
    "cifra_url": "https://www.cifraclub.com.br/padre-zeca/senhor-que-vieste-salvar",
    "letra_url": "https://www.letras.mus.br/padre-zeca/542941",
    "content": [
      "Senhor que viestes salvar<br>Os corações arrependidos<br>Piedade, Piedade<br>Piedade de nós<br>Piedade, Piedade<br>Piedade de nós",
      "Ó, Cristo que viestes chamar<br>Os pecadores humilhados<br>Piedade, Piedade<br>Piedade de nós<br>Piedade, Piedade<br>Piedade de nós",
      "Senhor que intercedeis por nós<br>Junto a Deus Pai que nos perdoa<br>Piedade, Piedade<br>Piedade de nós<br>Piedade, Piedade<br>Piedade de nós"
    ]
  },
  {
    "id": "estar-em-tuas-maos",
    "name": "Estar em Tuas Mãos",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/embed/hX38o6o0AvY",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-shalom/estar-em-tuas-maos",
    "content": [
      "Mão na terra e o coração além desde céu<br>E a semente que brota é um germe de eternidade<br>Vai brotando, crescendo, esperando, é a vida que vem despontar<br>E este trigo maduro, a colheita o recolherá",
      "Estar em Tuas mãos, oh, Pai e a vida ofertar<br>No pão e no vinho a Ti, e o céu se abrirá<br>Estar em Tuas mãos, Senhor e a vida entregar<br>A minha oblação em Ti se perderá",
      "Frutificará, frutificará<br>Frutificará, frutificará",
      "Da videira a flor não restará, passará<br>E o fruto da terra surgirá, brotará<br>Pela força do vento, da chuva e do sol que traz vida e calor<br>Cada dia, crescendo e aprendendo a recomeçar<br>Estar em Tuas mãos, oh, Pai e a vida ofertar<br>No pão e no vinho a Ti, e o céu se abrirá",
      "Estar em Tuas mãos, oh, Pai e a vida ofertar<br>No pão e no vinho a Ti, e o céu se abrirá<br>Estar em Tuas mãos, Senhor e a vida entregar<br>A minha oblação em Ti se perderá",
      "Frutificará, frutificará<br>Frutificará, frutificará"
    ]
  },
  {
    "id": "perfeito-quem-te-criou",
    "name": "Perfeito Quem te Criou",
    "artist": "Vida Reluz",
    "youtube_url": "https://www.youtube.com/embed/S6udRo0NX8g",
    "cifra_url": "https://www.cifraclub.com.br/vida-reluz/perfeito-quem-te-criou",
    "content": [
      "Se um dia um anjo declarou<br>Que tu eras cheia de Deus<br>Agora penso: Quem sou eu<br>Para não te dizer também",
      "Cheia de graça, ó Mãe<br>Cheia de graça, ó Mãe<br>Agraciada",
      "Se a palavra ensinou<br>Que todos hão de concordar<br>E as gerações te proclamar<br>Agora eu também direi",
      "Tu és bendita, ó Mãe<br>Tu és bendita, ó Mãe<br>Bem-aventurada",
      "Surgiu um grande sinal no céu<br>Uma mulher revestida de sol<br>A lua debaixo de seus pés<br>E na cabeça uma coroa",
      "Não há com que se comparar<br>Perfeito é quem te criou<br>Se o Criador te coroou",
      "Te coroamos, ó Mãe<br>Te coroamos, ó Mãe<br>Te coroamos, ó Mãe<br>Nossa Rainha (bis)"
    ]
  },
  {
    "id": "maria-porta-do-ceu",
    "name": "Maria Porta do Céu",
    "artist": "Alvaro e Daniel",
    "youtube_url": "https://www.youtube.com/embed/d_wV56h24pU",
    "cifra_url": "https://www.cifraclub.com.br/alvaro-daniel/maria-porta-do-ceu",
    "content": [
      "São Gabriel, com Maria<br>São Rafael, com Tobias<br>São Miguel, com todas as hierarquias<br>Abre pra nós, esta via",
      "Maria, porta do céu<br>Passa na frente, passa na frente<br>Abre os corações"
    ]
  },
  {
    "id": "santo-senhor-deus-do-universo",
    "name": "Santo Senhor Deus do Universo",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/ysj8Sub2q2A",
    "cifra_url": "https://www.cifraclub.com.br/catolicas/santo-senhor-deus-do-universo",
    "content": [
      "Santo, Santo, Santo!<br>Senhor Deus do universo<br>O céu e a terra proclamam<br>A vossa glória!",
      "Hosana nas alturas, Hosana<br>Hosana nas alturas, Hosana",
      "Bendito aquele que vem<br>Em nome do Senhor<br>Bendito aquele que vem<br>Em nome do Senhor",
      "Hosana nas alturas, Hosana<br>Hosana nas alturas, Hosana"
    ]
  },
  {
    "id": "vem-espirito-renascer-praise",
    "name": "Vem Espírito",
    "artist": "Renascer Praise",
    "youtube_url": "https://www.youtube.com/embed/SnG-ZYcsltw",
    "cifra_url": "https://www.cifraclub.com.br/renascer-praise/vem-espirito",
    "content": [
      "Espírito de Deus eis-me aqui<br>Toca-me com brasas do altar<br>Me enche com a Tua unção<br>Faz transbordar<br>Estendo a Ti as minhas mãos<br>Do Teu óleo quero mais<br>No rio do Teu poder<br>Eu quero navegar",
      "Vem, vem<br>Espírito Santo vem<br>Vem, vem<br>Unção derramar (2x)"
    ]
  },
  {
    "id": "o-ceu-se-abre-walmir-alencar",
    "name": "O Céu Se Abre",
    "artist": "Walmir Alencar",
    "youtube_url": "https://www.youtube.com/embed/ZP70hHURe0s",
    "cifra_url": "https://www.cifraclub.com.br/walmir-alencar/o-ceu-se-abre",
    "content": [
      "Hoje o céu se abre pra derramar<br>Sobre os corações toda a graça do Pai<br>Eu também quero me derramar<br>De todo o meu coração nos braços do Pai",
      "Vem, Espírito Santo, com Teu poder<br>Tocar meu ser, fluir em mim<br>Vem, Espírito Santo, com Teu poder<br>Tocar meu ser, fluir em mim",
      "Hoje eu posso ser um novo homem<br>Pelo Teu poder, renascer<br>Hoje eu posso ser um novo homem<br>Pelo Teu poder, renascer"
    ]
  },
  {
    "id": "queima-de-novo",
    "name": "Queima de Novo",
    "artist": "Comunidade Católica Colo de Deus",
    "youtube_url": "https://www.youtube.com/embed/47ygqNspfic",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-colo-de-deus/queima-de-novo",
    "content": [
      "Sarça que só queima<br>Que não se apaga<br>Somos Tua Igreja<br>Viemos Te adorar<br>Neste Teu altar<br>Somos sacrifício<br>Vem nos consumir<br>Estamos aqui<br>Aqui",
      "Foi a Tua Presença<br>Que nos trouxe aqui, Senhor<br>Não desistiremos de Te perseguir<br>Até Te encontrar<br>Diante da Tua Glória<br>Não podemos ficar de pé<br>Mostra quem Tu és<br>Vem nos visitar<br>Nos fazer queimar<br>De novo (de novo)"
    ]
  },
  {
    "id": "sou-casa",
    "name": "Sou Casa",
    "artist": "Elizeu Alves",
    "youtube_url": "https://www.youtube.com/embed/3UyhjqMVMfg",
    "cifra_url": "https://www.cifraclub.com.br/elizeu-alves/sou-casa",
    "content": [
      "Tens liberdade aqui<br>Espírito de Deus, Espírito de Deus<br>Tens liberdade aqui<br>Espírito Santo, Espírito Santo (2x)",
      "Eu sou Tua casa, Tua morada<br>Eu sou Teu lar<br>Mude as coisas de lugar"
    ]
  },
  {
    "id": "reunimo-nos-aqui-kemuel",
    "name": "Reunimo-nos Aqui",
    "artist": "Kemuel",
    "youtube_url": "https://www.youtube.com/embed/fejqf81njDI",
    "cifra_url": "https://www.cifraclub.com.br/coral-kemuel/reunimos-nos-aqui",
    "content": [
      "Reunimos-nos aqui<br>Para glorificar o Rei Jesus<br>Reunimos-nos aqui<br>Para glorificar o Rei Jesus<br>Reunimos-nos aqui<br>Para glorificar o Rei Jesus, Senhor<br>Adorai o Rei Jesus, Senhor",
      "De nós mesmo se esquecer<br>E só pensar em Cristo, Rei Jesus<br>De nós mesmo se esquecer<br>E só pensar em Cristo, Rei Jesus<br>De nós mesmo se esquecer<br>E só pensar em Cristo, Rei Jesus, Senhor<br>Adorai o Rei Jesus, Senhor",
      "Levantemos nossas mãos<br>Para glorificar o Rei Jesus<br>Levantemos nossas mãos<br>Para glorificar o Rei Jesus<br>Levantemos nossas mãos<br>Para glorificar o Rei Jesus, Senhor<br>Adorai o Rei Jesus, Senhor"
    ]
  },
  {
    "id": "a-casa-e-sua",
    "name": "A Casa é Sua",
    "artist": "Casa Worship",
    "youtube_url": "https://www.youtube.com/embed/5QHF5OQeFOs",
    "cifra_url": "https://www.cifraclub.com.br/casa-worship/a-casa-e-sua",
    "content": [
      "Você é bem-vindo, aqui<br>A casa é Sua, pode entrar<br>Me esvazio de mim<br>Me esvazio de mim",
      "Sopra o Teu vento aqui<br>Toma o Teu trono vem reinar<br>Nós queremos Te ouvir<br>Nós queremos Te ouvir",
      "Essa casa é Sua casa<br>Nós deixamos ela pra Você, Jesus<br>Essa casa é Sua casa<br>Nós deixamos ela pra Você, Jesus<br>Essa casa é Sua casa<br>Nós deixamos ela pra Você, Jesus<br>Essa casa é Sua casa<br>Nós deixamos ela pra Você, Jesus",
      "Apareça, que o Teu nome cresça<br>Enche este lugar<br>Enche este lugar<br>Apareça, que o Teu nome cresça<br>Vem me incendiar<br>Vem me incendiar"
    ]
  },
  {
    "id": "yeshua",
    "name": "Yeshua",
    "artist": "Comunidade Católica Colo de Deus",
    "youtube_url": "https://www.youtube.com/embed/fTLC4SJNvgE",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-colo-de-deus/yeshua",
    "content": [
      "Te chamam de Deus e de Senhor<br>Te chamam de Rei, de Salvador<br>E eu me atrevo a Te chamar de meu amor (2x)",
      "Yeshua, Yeshua<br>Tu és tão lindo<br>Que eu nem sei me expressar<br>Yeshua, Tu és tão lindo (2x)"
    ]
  },
  {
    "id": "lindo-es",
    "name": "Lindo És + Só Quero Ver Você",
    "artist": "Juliano Son",
    "youtube_url": "https://www.youtube.com/embed/tjgFHeI9JGs",
    "cifra_url": "https://www.cifraclub.com.br/juliano-son/lindo-s",
    "content": [
      "Lindo, lindo, lindo és<br>Glória, glória eu Te dou, Jesus, Jesus<br>Lindo, lindo, lindo és<br>Glória, glória eu Te dou, Jesus, Jesus",
      "O que é que os anjos veem<br>Que os fazem se prostrar?<br>O que é que os anjos veem<br>Que os fazem cantar: Santo",
      "Para que entre o Rei Jesus, o Rei da glória<br>Eu abro o meu coração, eu abro o meu coração",
      "Me leva<br>Me leva a sala do trono<br>Mostra Tua beleza<br>Quero ver Tua face Deus",
      "Só quero, só quero, ver Você<br>Só quero, só quero, ver Você<br>Só quero, só quero, ver Você"
    ]
  },
  {
    "id": "em-espirito-em-verdade",
    "name": "Em Espírito, Em Verdade",
    "artist": "Harpa Cristã",
    "youtube_url": "https://www.youtube.com/embed/NJo9tKC6HY0",
    "cifra_url": "https://www.cifraclub.com.br/harpa-crista/em-espirito-em-verdade",
    "content": [
      "Em espírito, em verdade<br>Te adoramos, te adoramos<br>Em espírito, em verdade<br>Te adoramos, te adoramos",
      "Rei dos reis e Senhor<br>Te entregamos nosso viver<br>Rei dos reis e Senhor<br>Te entregamos nosso viver",
      "Pra te adorar, ó Rei dos reis<br>Foi que eu nasci, ó Rei Jesus<br>Meu prazer é te louvar<br>Meu prazer é estar<br>Nos átrios do Senhor<br>Meu prazer é viver<br>Na casa de Deus<br>Onde flui o amor"
    ]
  },
  {
    "id": "ao-unico-aline-barros",
    "name": "Ao ùnico",
    "artist": "Aline Barros",
    "youtube_url": "https://www.youtube.com/embed/nxCWRTsQgxs",
    "cifra_url": "https://www.cifraclub.com.br/aline-barros/ao-unico",
    "content": [
      "Ao único que é digno de receber<br>A honra e a glória, a força e o poder<br>Ao Rei eterno imortal, invisível mas real<br>A Ele, ministramos o louvor",
      "Coroamos a Ti, ó rei Jesus<br>Coroamos a Ti, ó rei Jesus<br>Adoramos o Teu nome<br>Nos rendemos aos Teus pés<br>Consagramos todo nosso ser a ti"
    ]
  },
  {
    "id": "quao-formoso-es",
    "name": "Quão Formoso És",
    "artist": "Ministério Koinonya de Louvor",
    "youtube_url": "https://www.youtube.com/embed/VG2q9Y3AvQA",
    "cifra_url": "https://www.cifraclub.com.br/ministerio-koinonya-de-louvor/quao-formoso-es",
    "content": [
      "Quão formoso és, rei do universo<br>Tua glória enche a terra e enche o céu<br>Tua glória enche a terra, Tua glória enche o céu<br>Tua glória enche minha vida, Senhor",
      "Maravilhoso é estar em Tua presença<br>Maravilhoso é poder Te adorar<br>Maravilhoso é tocar em Tuas vestes<br>Maravilhoso é Te contemplar, Senhor"
    ]
  },
  {
    "id": "meu-ceu",
    "name": "Meu Céu (Santa Terezinha)",
    "artist": "Irmã Míria T. Kolling",
    "youtube_url": "https://www.youtube.com/embed/wqY6X0Bzc5U",
    "cifra_url": "https://www.cifraclub.com.br/irma-miria-t-kolling/meu-ceu",
    "content": [
      "Passarei o meu céu fazendo o bem sobre a Terra<br>Junto a Deus, com os anjos, rosas distribuirei<br>Cada flor, meu amor, tocando o amor de Jesus",
      "Uma chuva de rosas mandarei sobre a terra<br>Graças de amor do meu Senhor, flores do coração",
      "Infeliz lá no céu seria eu, não pudesse<br>Promover alegrias aos que amo aqui<br>Quero, sim, até o fim, meu céu na terra passar"
    ]
  },
  {
    "id": "gloria-gloria-anjos-do-ceu",
    "name": "Glória, Glória Anjos do Céu",
    "artist": "Músicas Católicas",
    "youtube_url": "https://www.youtube.com/embed/sNI-zMtH_ew",
    "cifra_url": "https://www.cifraclub.com.br/igreja-catolica-nossa-senhora-da-salete/gloria-anjos-no-ceu",
    "content": [
      "Glória, glória, anjos do céu<br>Cantam todos Seu amor<br>E na terra, homens de paz<br>Deus merece o louvor",
      "Deus e Pai, nós Vos louvamos<br>Adoramos, bendizemos<br>Damos glória ao Vosso nome<br>Vossos dons agradecemos",
      "Glória, glória, anjos do céu<br>Cantam todos Seu amor<br>E na terra, homens de paz<br>Deus merece o louvor",
      "Senhor nosso, Jesus Cristo<br>Unigênito do Pai<br>Vós de Deus Cordeiro Santo<br>Nossas culpas perdoai",
      "Glória, glória, anjos do céu<br>Cantam todos Seu amor<br>E na terra, homens de paz<br>Deus merece o louvor",
      "Vós que estais junto do Pai<br>Como nosso intercessor<br>Acolhei nossos pedidos<br>Atendei nosso clamor",
      "Glória, glória, anjos do céu<br>Cantam todos Seu amor<br>E na terra, homens de paz<br>Deus merece o louvor",
      "Vós somente sois o Santo<br>O Altíssimo, o Senhor<br>Com o espírito divino<br>De Deus Pai no esplendor",
      "Glória, glória, anjos do céu<br>Cantam todos Seu amor<br>E na terra, homens de paz<br>Deus merece o louvor"
    ]
  },
  {
    "id": "es-o-sentido",
    "name": "És o Sentido",
    "artist": "Suely Façanha",
    "youtube_url": "https://www.youtube.com/embed/NUxcvYdn0JQ",
    "cifra_url": "https://www.cifraclub.com.br/suely-facanha/es-o-sentido",
    "content": [
      "Quero te dar meu coração<br>À luz de uma nova decisão<br>De amar-te mais que a tudo<br>Que um dia eu possa ter",
      "Abraçando então o que é real<br>Provando e amando o essencial<br>E escrevendo a nova história<br>Vivendo em teu amor",
      "Minha vida é toda tua<br>Os meus planos, os meus sonhos<br>De nada vale o existir<br>Se não for pra te ofertar",
      "E em cada passo descobrir<br>Que o tempo esconde o que é eterno<br>Que tu és o sentido<br>Ó meu Senhor de tudo"
    ]
  },
  {
    "id": "vivo-de-misericordia",
    "name": "Vivo de Misericórdia",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/embed/kpDBxC3HSnQ",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-shalom/vivo-de-misericordia",
    "content": [
      "Senhor, meu coração não se elevou<br>Nem se encheu de orgulho<br>Pois, vejo minha condição<br>Reconheço que não há então",
      "Mérito algum, pois vivo de misericórdia<br>Enfim<br>Grandezas não procuro<br>Nem coisas... superiores a mim",
      "Por isso eu ponho em ti<br>Minha esperança, oh, Senhor<br>Agora e para sempre<br>Mantenho a calma, sossego a alma<br>E deixo conduzir, ponho em ti<br>Minha esperança, oh, Senhor<br>Agora e para sempre<br>Mantenho a calma, sossego a alma<br>Pois, confio em ti...",
      "Como criança me aquieto em teus braços, Senhor<br>Pois, sereno e tranquilo<br>Me sacio em teu amor...",
      "Por isso eu ponho em ti<br>Minha esperança, oh, Senhor<br>Agora e para sempre<br>Mantenho a calma, sossego a alma<br>E deixo conduzir, ponho em ti<br>Minha esperança, oh, Senhor<br>Agora e para sempre<br>Mantenho a calma, sossego a alma<br>Pois, confio em ti..."
    ]
  },
  {
    "id": "chuva-de-graca-eliana-ribeiro",
    "name": "Chuva de Graça",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/watch?v=EQj1GzLkicU",
    "cifra_url": "https://letrascatolicas.com.br/musica/chuva-de-graca#cifra",
    "content": [
      "Chuva de graça pedimos a Ti<br>Chuva de graça, derrama em nós<br>Chuva de graça neste lugar<br>Derrama<br>",
      "Há uma chuva de graça aqui<br>Está chovendo sobre todos nós<br>E quem mais se entregar<br>Mais se molhará",
      "Há uma semente pra germinar<br>E muitos frutos a se produzir<br>Na terra do coração<br>Derrama tua graça",
      "Chuva de graça pedimos a Ti<br>Chuva de graça, derrama em nós<br>Chuva de graça neste lugar<br>Derrama (2x)"
    ]
  },
  {
    "id": "eterno-ceu-shalom",
    "name": "Eterno Céu",
    "artist": "Comunidade Católica Shalom",
    "youtube_url": "https://www.youtube.com/embed/d5B-ZwxTJMk",
    "cifra_url": "https://www.cifraclub.com.br/comunidade-catolica-shalom/eterno-ceu",
    "content": [
      "Minha vida é só um instante e logo vai passar<br>Tu sabes, oh meu Deus, eu tenho hoje para Te amar<br>Passarei o meu céu fazendo o bem nesta terra",
      "Senhor sem véu quero te ver<br>Tua glória contemplar<br>Pois só existo para te amar (2x)",
      "Voarei para Te encontrar<br>Teus Louvores entoar<br>No eterno Céu, Jesus (2x)",
      "E juntos cantaremos a tua glória<br>Ao contemplar tua face que brilha como o Sol<br>Jesus, enfim viverei de amor eternamente",
      "Voarei para Te encontrar<br>Teus Louvores entoar<br>No eterno Céu, Jesus (2x)"
    ]
  },
  {
    "id": "civilizacao-do-amor",
    "name": "Civilização do Amor",
    "artist": "Eros Biondini",
    "youtube_url": "https://www.youtube.com/embed/9vWMesvyUJc",
    "cifra_url": "https://www.cifraclub.com.br/eros-biondini/civilizacao-do-amor",
    "content": [
      "Oh, oh, oh, oh<br>Oh, oh, oh, oh<br>Oh, civilização do amor",
      "É hora de despertar, Acordar pra realidade<br>Construir nesta cidade, A civilização do amor.<br>Apresentar Jesus ao mundo<br>Mostrar a face do senhor<br>Dizer que Ele é puro amor<br>E tudo pode renovar.",
      "Então no rosto sofrido<br>Felicidade haverá, haverá<br>Comunhão de todos no<br>Mesmo espírito e a paz acontecerá.",
      "Oh, oh, oh, oh<br>Oh, oh, oh, oh<br>Oh, civilização do amor",
      "Andaremos sem nos cansar<br>Nas veredas do criador<br>Os caminhos do senhor<br>Ele mesmo nos mostrará<br>E cada lar será um templo<br>Brilhando a luz da salvação<br>Cada palavra uma oração<br>E cada canto um louvor",
      "Então no rosto sofrido<br>Felicidade haverá, haverá<br>Comunhão de todos no<br>Mesmo espírito e a paz acontecerá.",
      "Oh, oh, oh, oh<br>Oh, oh, oh, oh<br>Oh, civilização do amor",
      "Primeiro devemos tratar<br>O deserto do nosso coração<br>Buscar a nossa conversão<br>Fertilidade interior<br>Pessoas novas pelas ruas<br>Mudadas pelo Espírito<br>Cidade sem conflito<br>E tudo em nome de Jesus.",
      "Então no rosto sofrido<br>Felicidade haverá, haverá<br>Comunhão de todos no<br>Mesmo espírito e a paz acontecerá.",
      "Oh, oh, oh, oh<br>Oh, oh, oh, oh<br>Oh, civilização do amor"
    ]
  },
  {
    "id": "misericordia-senhor-cancao-nova",
    "name": "Misericórdia Senhor",
    "artist": "Canção Nova",
    "youtube_url": "https://www.youtube.com/embed/30uXSC1e3_4",
    "cifra_url": "https://www.cifraclub.com.br/cancao-nova/misericordia-senhor",
    "content": [
      "Misericórdia, misericórdia, misericórdia Senhor (2x)",
      "Senhor piedade, tende piedade de nos<br>Senhor piedade, tende piedade, de nos",
      "Misericórdia, misericórdia, misericórdia Senhor (2x)",
      "Cristo piedade, tende piedade de nos<br>Cristo piedade, tende piedade de nos",
      "Misericórdia, misericórdia, misericórdia Senhor (2x)",
      "Senhor piedade, tende piedade de nos<br>Senhor piedade, tende piedade, de nos",
      "Misericórdia, misericórdia, misericórdia Senhor (2x)"
    ]
  },
  {
    "id": "meu-respirar-nivea-soares",
    "name": "Meu respirar",
    "artist": "Nívea Soares",
    "youtube_url": "https://www.youtube.com/embed/oyZ3-sCb2xY",
    "cifra_url": "https://www.cifraclub.com.br/vineyard/meu-respirar",
    "content": [
      "Este é o meu respirar<br>Este é o meu respirar<br>Teu Santo Espírito vivendo em mim",
      "E este é o meu pão<br>E este é o meu pão<br>Tua vontade feita em mim",
      "E eu, eu nada sou sem Ti, Jesus<br>E eu, perdido estou sem Ti (2x)"
    ]
  },
  {
    "id": "cordeiro-jardel",
    "name": "Cordeiro",
    "artist": "Jardel",
    "youtube_url": "https://www.youtube.com/watch?v=tpjSo2K6zAE",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=148",
    "content": [
      "Cordeiro de Deus, que tirais o pecado do mundo<br>Tende piedade\nPiedade de nós (2x)",
      "Cordeiro de Deus, que tirais o pecado do mundo<br>Dai-nos a paz\nA Vossa paz"
    ]
  },
  {
    "id": "aleluia-jardel",
    "name": "Aleluia",
    "artist": "Jardel",
    "youtube_url": "",
    "cifra_url": "https://cifralize.com.br/jardel-antunes/aleluia",
    "content": [
      "Aleluia, Ele está aqui<br>Aleluia, já posso sentir<br>Aleluia, Ele quer falar<br>Aleluia, eu quero escutar"
    ]
  },
  {
    "id": "nada-nos-separara-davidson-silva",
    "name": "Nada nos separará",
    "artist": "Davidson Silva",
    "youtube_url": "https://www.youtube.com/embed/23Qk83zUodk",
    "cifra_url": "https://www.cifraclub.com.br/davidson-silva/nada-nos-separara",
    "content": [
      "Meu coração é teu senhor<br>Nada nos superará<br>Meu coração é teu senhor<br>Nada nos separará",
      "Nem mesmo as quedas<br>Minha lentidão, podem nos separar<br>Sou todo teu, amado meu<br>Quem ousará em nos separar",
      "Nem a morte, a perseguição<br>A angústia, a desolação, vão nos separar<br>Pois sou todo teu",
      "Meu coração é teu senhor<br>Nada nos superará<br>Meu coração é teu senhor<br>Nada nos separará",
      "Nem mesmo as quedas<br>Minha lentidão, podem nos separar<br>Sou todo teu, amado meu<br>Quem ousará em nos separar",
      "Nem a morte, a perseguição<br>A angústia, a desolação, vão nos separar<br>Pois sou todo teu",
      "Sou todo teu, amado meu<br>Quem ousará em nos separar",
      "Nem a morte, a perseguição<br>A angústia, a desolação vão nos separar<br>Pois sou todo teu",
      "Sou todo teu amado meu<br>Quem ousará em nos separar",
      "Nem a morte, a perseguição<br>A angústia, a desolação, vão nos separar<br>Pois sou todo teu",
      "Sou todo teu, amado meu<br>Quem ousará em nos separar<br>Nada nos separará!"
    ]
  },
  {
    "id": "fala-senhor",
    "name": "Fala Senhor",
    "artist": "Márcio Todeschini",
    "youtube_url": "https://www.youtube.com/watch?v=2FtlfYGEgJY",
    "cifra_url": "https://www.cifraclub.com.br/marcio-todeschini/fala-senhor",
    "content": [
      "Deus quer falar comigo<br>em coisas tão pequenas<br>nas coisas simples",
      "E eu quero ouvir Sua voz<br>Preciso estar atento a todo movimento<br>do Céu em direção a mim",
      "Fala Senhor, preciso ouvir sua voz<br>Eis aqui o Teu servo<br>Fala no irmão, na Palavra, Senhor<br>E no meu coração"
    ]
  },
  {
    "id": "oracao-sao-francisco-fagner",
    "name": "Oração de São Francisco",
    "artist": "Fagner",
    "youtube_url": "https://www.youtube.com/embed/99_GuzIkiUM&t",
    "cifra_url": "https://www.cifraclub.com.br/fagner/oracao-de-sao-francisco",
    "content": [
      "Senhor, fazei-me instrumento de vossa paz<br>Onde houver ódio, que eu leve o amor<br>Onde houver ofensa, que eu leve o perdão<br>Onde houver discórdia, que eu leve união<br>Onde houver dúvida, que eu leve a fé",
      "Onde houver erro, que eu leve a verdade><br>Onde houver desespero, que eu leve a esperança<br>Onde houver tristeza, que eu leve alegria<br>Onde houver trevas, que eu leve a luz",
      "Ó mestre, fazei que eu procure mais consolar que ser consolado<br>Compreender que ser compreendido<br>Amar que ser amado<br>Pois é dando que se recebe<br>É perdoando que se é perdoado<br>E é morrendo que se vive<br>Para a vida eterna",
      "Ó mestre, fazei que eu procure mais consolar que ser consolado<br>Compreender que ser compreendido<br>Amar que ser amado<br>Pois é dando que se recebe<br>É perdoando que se é perdoado<br>E é morrendo que se vive<br>Para a vida eterna"
    ],
    "hinario_numero": "265"
  },
  {
    "id": "templo-vivo",
    "name": "Templo vivo",
    "artist": "Diego Fernandes",
    "youtube_url": "https://www.youtube.com/embed/DcDemDPYr0g&t",
    "cifra_url": "https://www.cifraclub.com.br/diego-fernandes/templo-vivo",
    "content": [
      "Seja bem vindo<br>Espírito Santo<br>O meu coração é o teu lar",
      "Seja bem vindo<br>Espírito Santo<br>A minha casa é também tua casa<br>A minha família é o teu lugar!",
      "Ah, ah, ah, ah!<br>Ah, ah, ah, ah, ah!<br>Vem em mim morar (2x)",
      "Quero ser templo vivo<br>E te levar comigo<br>Quero ser templo vivo do teu amor (2x)"
    ]
  },
  {
    "id": "eu-navegarei",
    "name": "Eu navegarei",
    "artist": "Católicas",
    "youtube_url": "https://www.youtube.com/watch?v=Lzn9t2qKtCg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=240",
    "content": [
      "Eu navegarei<br>No oceano do Espírito<br>E ali adorarei<br>Ao Deus do meu amor",
      "Espírito, Espírito<br>Que desce como fogo<br>Vem como em pentecostes<br>E enche-me de novo (2x)",
      "Eu adorarei<br>Ao Deus da minha vida<br>Que me compreendeu<br>Sem nenhuma explicação",
      "Espírito, Espírito<br>Que desce como fogo<br>Vem como em pentecostes<br>E enche-me de novo (2x)"
    ]
  },
  {
    "id": "busque-o-alto",
    "name": "Busque o Alto",
    "artist": "Celina Borges",
    "youtube_url": "https://www.youtube.com/embed/GlgI8o4kwio",
    "cifra_url": "https://www.cifraclub.com.br/celina-borges/busque-alto",
    "content": [
      "Uma vida nova em Cristo<br>Venha experimentar<br>E de coração rendido<br>Dia a dia se entregar",
      "Com os olhos para o alto<br>Daqui menos depender<br>Para o mundo estamos mortos<br>Nossa vida escondida está em Deus",
      "Nasci pro céu<br>Olhe, olhe mais longe<br>Além do mundo, voe pro céu<br>Busque, busque o alto<br>Por sobre a vida, veja o trono<br>Onde está Deus",
      "Vem do céu essa alegria<br>Que me faz compreender<br>Ver além da agonia<br>E é certo, eu vou vencer",
      "Se levante para Cristo<br>Não se arraste mais ao chão<br>Meu irmão, cabeça erguida<br>Ele traz a nova vida<br>O amor e o perdão",
      "Olhe pro céu<br>Olhe, olhe mais longe<br>Além do mundo, voe pro céu<br>Busque, busque o alto<br>Por sobre a vida, veja o trono<br>Onde está Deus",
      "Se importando, ressuscitastes<br>Buscai tudo que está no alto<br>Onde Cristo é tudo em todos<br>Vem (À vida nova)"
    ]
  },
  {
    "id": "gloria-capella",
    "name": "Glória",
    "artist": "Capella",
    "youtube_url": "https://www.youtube.com/embed/X2M5R-_Ychg",
    "cifra_url": "https://www.cifraclub.com.br/banda-capella/gloria",
    "content": [
      "Glória, glória, glória, glória",
      "Glória a Deus lá nas alturas<br>Paz na terra aos seus amados<br>A vos louvam Rei celeste<br>Os que foram libertados",
      "Glória, glória, glória, glória",
      "Deus e Pai nós Vos louvamos<br>Adoramos, bendizemos<br>Damos glória ao Vosso nome<br>Vossos dons agradecemos",
      "Glória, glória, glória, glória",
      "Senhor, nosso Jesus Cristo<br>Unigênito do Pai<br>Voz de Deus, Cordeiro Santo<br>Nossas culpas, perdoai",
      "Glória, glória, glória, glória",
      "Vós somente sois o Santo<br>O Altíssimo, o Senhor<br>Com o Espírito Divino<br>De Deus Pai no esplendor",
      "Glória, glória, glória, glória"
    ]
  },
  {
    "id": "santo-pe-ney",
    "name": "Santo",
    "artist": "Pe Ney Brasil",
    "youtube_url": "https://www.youtube.com/watch?v=WJ4OVZ9q_28",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=145",
    "content": [
      "Santo, Santo, Santo é o Senhor<br>Santo, Santo, Santo é o Senhor, nosso Deus",
      "Senhor Deus do universo<br>O céu e a terra proclamam vossa Glória<br>Hosana nas alturas",
      "Bendito o que vem<br>Em nome do Senhor<br>Hosana nas alturas, Hosana nas alturas",
      "Santo, Santo, Santo é o Senhor<br>Santo, Santo, Santo é o Senhor, nosso Deus"
    ]
  },
  {
    "id": "bondade-de-deus",
    "name": "Bondade de Deus",
    "artist": "Isaías Saad",
    "youtube_url": "https://www.youtube.com/embed/mZ9yZYo9Mmk",
    "cifra_url": "https://www.cifraclub.com.br/isaias-saad/bondade-de-deus",
    "content": [
      "Te amo, Deus, tua graça nunca falha<br>Todos os dias eu estou em tuas mãos<br>Desde quando me levanto até eu me deitar<br>Eu cantarei da bondade de Deus",
      "És fiel em todo tempo<br>Em todo tempo tu és tão, tão bom<br>Com todo fôlego que tenho<br>Eu cantarei da bondade de Deus",
      "Tua doce voz que me guia em meio ao fogo<br>Na escuridão, tua presença me conforta<br>Eu sei que és meu pai, que amigo és<br>E eu vivo na bondade de Deus",
      "És fiel em todo tempo<br>Em todo tempo tu és tão, tão bom<br>Com todo fôlego que tenho<br>Eu cantarei da bondade de Deus"
    ]
  },
  {
    "id": "kyrie-jmj",
    "name": "Kyrie Eleison",
    "artist": "JMJ RIO 2013",
    "youtube_url": "https://www.youtube.com/embed/_Qc2MAKYdXw",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=56",
    "content": [
      "Senhor, que viestes salvar<br>Os corações arrependidos",
      "Kyrie eleison, eleison, eleison<br>Kyrie eleison, eleison, eleison",
      "Ó, Cristo, que viestes chamar<br>Os pecadores humilhados",
      "Christe eleison, eleison, eleison<br>Christe eleison, eleison, eleison",
      "Senhor, que intercedeis por nós<br>Junto a Deus Pai que nos perdoa",
      "Kyrie eleison, eleison, eleison<br>Kyrie eleison, eleison, eleison"
    ]
  },
  {
    "id": "hinario-liturgico-bacabal-001",
    "name": "A palavra do Senhor criou os céus",
    "artist": "Entrada, Final",
    "youtube_url": "https://www.youtube.com/watch?v=u7eAEcwYfTo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A palavra do Senhor criou os céus,<br>Transborda em toda a terra a sua<br>graça,<br>Transborda em toda a terra a sua<br>graça,<br>Aleluia, Aleluia!",
      "Ó justos, alegrai-vos no Senhor!<br>Aos retos fica bem glorificá-lo.",
      "A palavra do Senhor criou os céus,<br>Transborda em toda a terra a sua<br>graça,<br>Transborda em toda a terra a sua<br>graça,<br>Aleluia, Aleluia!",
      "Dai graças ao Senhor ao som da harpa,<br>Na lira de dez cordas celebrai-o!",
      "A palavra do Senhor criou os céus,<br>Transborda em toda a terra a sua<br>graça,<br>Transborda em toda a terra a sua<br>graça,<br>Aleluia, Aleluia!",
      "Cantai para o Senhor um canto novo,<br>Com arte sustentai a louvação!",
      "A palavra do Senhor criou os céus,<br>Transborda em toda a terra a sua<br>graça,<br>Transborda em toda a terra a sua<br>graça,<br>Aleluia, Aleluia!",
      "Pois reta é a palavra do Senhor,<br>E tudo o que ele faz merece fé.",
      "A palavra do Senhor criou os céus,<br>Transborda em toda a terra a sua<br>graça,<br>Transborda em toda a terra a sua<br>graça,<br>Aleluia, Aleluia!"
    ],
    "hinario_numero": "001",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-002",
    "name": "A vós, ó meu Deus, elevo a minha alma.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=le30jgQ5ZsY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A vós, ó meu Deus, elevo a minha<br>alma.<br>Em vós confio, que eu não seja<br>envergonhado!<br>Não se riam de mim meus inimigos,<br>Pois não será desiludido quem<br>espera em vós!",
      "Mostrai-me, ó Senhor, vossos caminhos,<br>E fazei-me conhecer a vossa estrada!",
      "A vós, ó meu Deus, elevo a minha<br>alma.<br>Em vós confio, que eu não seja<br>envergonhado!<br>Não se riam de mim meus inimigos,<br>Pois não será desiludido quem<br>espera em vós!",
      "Vossa verdade me oriente e me conduza,<br>Porque sois o Deus da minha salvação;",
      "De mim lembrai-vos, porque sois<br>misericórdia<br>E sois bondade sem limites, ó Senhor!",
      "A vós, ó meu Deus, elevo a minha<br>alma.<br>Em vós confio, que eu não seja<br>envergonhado!<br>Não se riam de mim meus inimigos,<br>Pois não será desiludido quem<br>espera em vós!"
    ],
    "hinario_numero": "002",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-003",
    "name": "Acolhei, ó Redentor, nossos hinos de louvor, nossos hinos de",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=30qfJ8a9Xmo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Acolhei, ó Redentor, nossos hinos de<br>louvor, nossos hinos de<br>Louvor!",
      "O óleo a ser consagrado desceu do trono<br>fecundo; por nós vai ser<br>Ofertado a quem salvou este mundo!",
      "Quem na fraqueza se abisma, seja em<br>vigor restaurado graças à unção deste<br>crisma que o faz do Cristo soldado.",
      "Quem, no batismo lavado, a fronte ao<br>crisma oferece, já pela graça habitado, com<br>sete dons se enriquece.",
      "Do Pai à virgem descido, de novo ao Pai<br>regressais, e o amigo, então prometido, às<br>nossas almas mandais.",
      "Seja festivo este dia, dele se faça<br>memória: Óleo de santa alegria, já nos<br>promete a vitória!"
    ],
    "hinario_numero": "003",
    "hinario_creditos": "M.: Pe. Ney Brasil"
  },
  {
    "id": "hinario-liturgico-bacabal-004",
    "name": "Agora é tempo de ser Igreja caminhar juntos, participar.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=v02EWqHcFgw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Agora é tempo de ser Igreja,<br>Caminhar juntos, participar. (bis)",
      "Somos povo escolhido<br>Na fronte assinalados<br>Com o nome do Senhor<br>Que caminha ao nosso lado",
      "Somos povo em missão,<br>Já é tempo de partir.<br>É o Senhor que nos envia<br>Em seu nome a servir."
    ],
    "hinario_numero": "004"
  },
  {
    "id": "hinario-liturgico-bacabal-005",
    "name": "Alegrai-vos sempre no Senhor eu repito, alegrai-vos.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=dPZcGZxV7p0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Alegrai-vos sempre no Senhor,<br>Eu repito, alegrai-vos.<br>O Senhor está bem perto,<br>Alegrai-vos no Senhor.",
      "Quero ouvir o que o Senhor ira falar:<br>É a paz que ele vai anunciar.",
      "A paz para seu povo e seus amigos,<br>Para os que voltam ao Senhor seu coração."
    ],
    "hinario_numero": "005",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Telles Ramon do Nascimento e Daniel de Angeles A. Pereira"
  },
  {
    "id": "hinario-liturgico-bacabal-006",
    "name": "Alegremo-nos todos no Senhor, celebrando a festa",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=lfe_wvljMvg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Alegremo-nos todos no<br>Senhor, celebrando a festa<br>De todos os santos.<br>Conosco alegram-se os<br>Anjos e glorificam o Filho<br>De Deus!",
      "Sl 32(33)<br>Ó justos, alegrai-vos no<br>Senhor!<br>Aos retos fica bem<br>Glorificá-lo.",
      "Alegremo-nos todos no<br>Senhor, celebrando a festa<br>De todos os santos.<br>Conosco alegram-se os<br>Anjos e glorificam o Filho<br>De Deus!",
      "Dai graças ao Senhor ao<br>Som da harpa,<br>Na lira de dez cordas<br>Celebrai-o!",
      "Alegremo-nos todos no<br>Senhor, celebrando a festa<br>De todos os santos.<br>Conosco alegram-se os<br>Anjos e glorificam o Filho<br>De Deus!",
      "Cantai para o Senhor um<br>Canto novo,<br>Com arte sustentai a<br>Louvação!",
      "Alegremo-nos todos no<br>Senhor, celebrando a festa<br>De todos os santos.<br>Conosco alegram-se os<br>Anjos e glorificam o Filho<br>De Deus!",
      "Pois reta é a palavra do<br>Senhor,<br>E tudo o que ele faz<br>Merece fé.",
      "Alegremo-nos todos no<br>Senhor, celebrando a festa<br>De todos os santos.<br>Conosco alegram-se os<br>Anjos e glorificam o Filho<br>De Deus!",
      "Deus ama o direito e a<br>Justiça,<br>Transborda em toda a<br>Terra a sua graça.",
      "Alegremo-nos todos no<br>Senhor, celebrando a festa<br>De todos os santos.<br>Conosco alegram-se os<br>Anjos e glorificam o Filho<br>De Deus!",
      "Feliz o povo cujo Deus é o<br>Senhor,<br>E a nação que escolheu<br>Por sua herança!",
      "Alegremo-nos todos no<br>Senhor, celebrando a festa<br>De todos os santos.<br>Conosco alegram-se os<br>Anjos e glorificam o Filho<br>De Deus!"
    ],
    "hinario_numero": "006",
    "hinario_creditos": "M.: Fr. Joel Postma, OFM."
  },
  {
    "id": "hinario-liturgico-bacabal-007",
    "name": "Bendito seja Deus Pai bendito o Filho unigênito",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=ARhRE9EgYeI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bendito seja Deus Pai,<br>Bendito o Filho unigênito<br>E bendito o Espírito Santo.<br>Deus foi misericordioso para<br>conosco.",
      "Ó Senhor, nosso Deus, como é grande<br>Vosso nome por todo o universo!",
      "Desdobrastes nos céus vossa glória<br>Com grandeza, esplendor, majestade.",
      "O perfeito louvor vos é dado<br>Pelos lábios dos mais pequeninos."
    ],
    "hinario_numero": "007",
    "hinario_creditos": "M.: Frei Wanderson Luiz Freitas, O. Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-008",
    "name": "Cantai ao Senhor Deus um canto novo!",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=DTaHPijbybg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cantai ao Senhor Deus um<br>Canto novo!<br>Cantai ao Senhor Deus que fez<br>Os céus:<br>Diante dele vão a glória e a<br>Majestade,<br>E o seu templo, que beleza e<br>Esplendor!<br>(Sl 95, 1.6)",
      "Cantai ao Senhor Deus, ó terra<br>Inteira!<br>Dia após dia anunciai sua<br>Salvação.<br>Manifestai a sua glória entre as<br>Nações,<br>E entre os povos do universo seus<br>Prodígios!",
      "Ó família das nações, dai ao<br>Senhor,<br>Ó nações, dai ao Senhor poder e<br>Glória.<br>Adorai-o no esplendor da<br>Santidade,<br>Terra inteira, estremecei diante<br>Dele!",
      "O céu se rejubile e exulte a terra,<br>Aplauda o mar com o que vive em<br>Suas águas;<br>Os campos com seus frutos<br>Rejubilem<br>E exultem as florestas e as matas."
    ],
    "hinario_numero": "008"
  },
  {
    "id": "hinario-liturgico-bacabal-009",
    "name": "Cantai ao Senhor um canto novo",
    "artist": "Entrada",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cantai ao Senhor um canto novo,<br>Porque ele fez maravilhas;<br>E revelou sua justiça<br>Diante das nações, Aleluia!",
      "Os confins do universo contemplaram<br>A salvação do nosso Deus.<br>Faclamai o Senhor Deus, ó terra inteira,<br>Alegrai-vos e exultai!",
      "Cantai salmos ao Senhor ao som da harpa<br>E da cítara suave!<br>Aclamai, com os clarins e as trombetas,<br>Ao Senhor, o nosso Rei!"
    ],
    "hinario_numero": "009"
  },
  {
    "id": "hinario-liturgico-bacabal-010",
    "name": "Chegue até vós a minha súplica; inclinai o vosso ouvido à minha prece.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=sUjgwP2mfGA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Chegue até vós a minha súplica;<br>inclinai o vosso ouvido à minha<br>prece.",
      "A vós clamo, Senhor, sem cessar, todo o<br>dia, e de noite se eleva até vós meu gemido.",
      "Chegue a minha oração até a vossa<br>presença,<br>Inclinai vosso ouvido a meu triste clamor.",
      "Clamo a vós, ó Senhor, sem cessar, todo o<br>dia,<br>Minhas mãos para vós se levantam em<br>prece."
    ],
    "hinario_numero": "010",
    "hinario_creditos": "M.: Pe. Ney Brasil Pereira"
  },
  {
    "id": "hinario-liturgico-bacabal-011",
    "name": "Com a Igreja subiremos o altar do Senhor.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=ATNpE6N6W1c",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Com a Igreja subiremos<br>O altar do Senhor.",
      "Toda a Igreja aqui está, para o encontro<br>com Deus.<br>Ele mesmo o marcou, para nós, filhos seus.",
      "Entre nós e o Pai santo, está Jesus, nosso<br>irmão:<br>Mediador, sacerdote, nosso ponto de união.",
      "Rezaremos com Cristo, o perfeito louvor,<br>E seremos pro pai, uma imagem de amor.",
      "Céus e terra estarão, na oblação de Jesus.<br>Quer unir num rebanho os remidos da cruz."
    ],
    "hinario_numero": "011",
    "hinario_creditos": "L. e M.: Maria da Conceição Villac"
  },
  {
    "id": "hinario-liturgico-bacabal-012",
    "name": "Contemplarei justificado a vossa face e serei saciado",
    "artist": "Entrada",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Contemplarei justificado<br>A vossa face e serei saciado<br>Quando se manifestar a vossa glória (2x)",
      "Óh Senhor, ouví a minha justa causa,<br>Escutai-me e atendei o meu clamor (2x)"
    ],
    "hinario_numero": "012"
  },
  {
    "id": "hinario-liturgico-bacabal-013",
    "name": "Cristo venceu, Aleluia! Ressuscitou, Aleluia!",
    "artist": "Entrada, Final",
    "youtube_url": "https://www.youtube.com/watch?v=Vziis1OPpVY",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=52",
    "letra_url": "",
    "content": [
      "Cristo venceu, Aleluia!<br>Ressuscitou, Aleluia!<br>O Pai lhe deu glória e poder<br>Eis nosso canto, Aleluia!",
      "Este é o dia em que o amor venceu<br>Brilhante luz iluminou as trevas<br>Nós fomos salvos para sempre.",
      "Suave aurora veio anunciando<br>Que nova era foi inaugurada<br>Nós fomos salvos para sempre.",
      "No coração de todos nós renasce<br>A esperança de um novo tempo<br>Nós fomos salvos para sempre."
    ],
    "hinario_numero": "013",
    "hinario_creditos": "M.: Pe. José Cândido"
  },
  {
    "id": "hinario-liturgico-bacabal-014",
    "name": "Dai-nos a paz Senhor em vós nós esperamos",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=1tsJhykdZxM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Dai-nos a paz Senhor em vós nós<br>esperamos (2x)<br>E escutai o clamor do vosso(2x)",
      "Que alegria quando ouvi que me disseram<br>Vamos à casa do Senhor<br>E agora nossos pés já se detém<br>Jerusalém em tuas portas",
      "Para louvar, segundo a lei de Israel,  o<br>nome do Senhor.<br>A sede da justiça lá está<br>E o trono de Davi."
    ],
    "hinario_numero": "014"
  },
  {
    "id": "hinario-liturgico-bacabal-015",
    "name": "De alegria vibrei no Senhor pois vestiu-me com sua",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=k6NJ-ZWNRkk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "De alegria vibrei no Senhor,<br>Pois vestiu-me com sua<br>Justiça,<br>Adornou-me com jóias<br>Bonitas,<br>Como esposa do Rei me<br>Elevou.",
      "Transborda o meu coração<br>Em belos versos ao Rei,<br>Um poema, uma canção<br>Com a língua escreverei.<br>De todos és o mais belo,<br>A graça desabrochou<br>Em teu semblante, em teus lábios<br>Pra sempre Deus te abençoou.",
      "Ó Rei, amas a justiça,<br>Odeias sempre a maldade;<br>Com o óleo da alegria<br>Ungiu-te o Deus da verdade.<br>Os mais suaves perfumes,<br>As tuas vestes exalam;<br>No teu palácio luxuoso<br>Belos acordes te embalam.",
      "Princesas são tuas damas,<br>A mãe-rainha lá está,<br>Toda de ouro adornada,<br>À sua direita a pousar.<br>Escuta, ó filha, atenção!<br>O Rei de ti se encantou,<br>Esquece os teus, a tua casa,<br>Adora o Rei, o teu Senhor!",
      "Lugar que foi de teus pais,<br>Teus filhos vão ocupar,<br>Os herdeiros do teu trono<br>A terra hão de governar<br>Teu nome eu celebrarei,<br>Os povos se unirão,<br>Os pais, os filhos, para sempre,<br>Teu nome, ó Rei, louvarão!"
    ],
    "hinario_numero": "015"
  },
  {
    "id": "hinario-liturgico-bacabal-016",
    "name": "Deus habita em seu templo santo",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=zhWKhHoiVDQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Deus habita em seu templo santo<br>Reúne seus filhos em sua casa<br>É ele que dá força e poder<br>A seu povo, a seu povo. (2x)",
      "Deus se levanta, seus inimigos debandam<br>Seus adversários fogem de sua frente.<br>Tu os dissipa como a fumaça se dissipa<br>Como a cera derrete, na presença do fogo,<br>Perecem os ímpios, na presença de Deus!",
      "Os justos diante de Deus exultam e<br>cantam de alegria<br>Hinos a seu nome cantemos!<br>Aplainai a estrada para o que cavalga nas<br>nuvens<br>Senhor é seu nome, Senhor é seu nome<br>Alegrai-vos diante dele, alegrai-vos diante<br>dele!"
    ],
    "hinario_numero": "016"
  },
  {
    "id": "hinario-liturgico-bacabal-017",
    "name": "Do altar de Deus me aproximarei, meu Deus e minha vida.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=HzNF1O1qwLM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Do altar de Deus me aproximarei,<br>meu Deus e minha vida.",
      "Só vós sois minha força, ó meu Deus!<br>Preservai-me de todo o mal!",
      "Vós sois bom, vós sois pai, ó meu Deus!<br>Dai-me luz, dai-me paz, dai-me amor!",
      "E eu quero cantar-vos, meu Deus!<br>Vosso nome eu quero louvar!"
    ],
    "hinario_numero": "017",
    "hinario_creditos": "Hinário Litúrgico da CNBB · L.: CPD; M.: Pe. J. Gelineau"
  },
  {
    "id": "hinario-liturgico-bacabal-018",
    "name": "Do seu povo ele é a força salvação do seu ungido",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=vRakxptEGdE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Do seu povo ele é a força<br>Salvação do seu ungido<br>Salva Senhor teu povo<br>Socorre os teus queridos",
      "O Senhor é minha luz, ele é minha<br>salvação<br>O que que eu vou temer, Deus minha<br>proteção<br>Ele guarda a minha vida, eu não vou ter<br>medo não"
    ],
    "hinario_numero": "018"
  },
  {
    "id": "hinario-liturgico-bacabal-019",
    "name": "Eis-me aqui!",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=PY_VR8eH8IU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eis-me aqui! Eis-me aqui!<br>Senhor, eis que venho<br>Eis-me aqui! Eis-me aqui!<br>Faça-se em mim a tua<br>Vontade",
      "No meu Senhor eu<br>Esperei<br>Ele se inclinou para mim<br>E ouviu o meu grito<br>Me libertou da morte",
      "Os meus pés ele aparou<br>Os meus passos firmou<br>Ele colocou na minha<br>Boca<br>O canto novo de louvor",
      "Os sacrifícios não quiseste<br>Mas me abriste o ouvido<br>Não pediste holocausto<br>E então eu disse: Eis que<br>Venho"
    ],
    "hinario_numero": "019",
    "hinario_creditos": "Marco Frisina"
  },
  {
    "id": "hinario-liturgico-bacabal-021",
    "name": "Eis o dia do Senhor! Celebremos o seu eterno",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=MyCVtK973yw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eis o dia do Senhor!<br>Celebremos o seu eterno<br>Amor!",
      "Entre nós a presença<br>Do amado,<br>Do Messias que foi<br>Imolado!",
      "Ao redor de Jesus, a<br>Memória:<br>Vida plena em nossa<br>História!",
      "Este dia nos trouxe a<br>Vitória:<br>Salvação que se faz nossa<br>Glória!",
      "Escutamos o cristo-<br>Palavra,<br>A Jesus que em seu sangue<br>Nos lava.",
      "Ao partirmos o pão da<br>Verdade,<br>Assumimos real<br>Liberdade!"
    ],
    "hinario_numero": "021",
    "hinario_creditos": "L.: Fr. José Moacyr Cadenassi; M.: Gílson Celerino"
  },
  {
    "id": "hinario-liturgico-bacabal-022",
    "name": "Eis o santos que, vivendo neste mundo",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=LFuv4qt8EhI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eis os santos que, vivendo neste mundo<br>Plantaram a Igreja regando-a com seu<br>sangue<br>Beberam do cálice do Senhor, e se<br>tornaram amigos de Deus (2x)",
      "Senhor, vós me sondais e conheceis<br>Sabeis quando me sento ou me levanto",
      "Eis o santos que, vivendo neste<br>mundo<br>Plantaram a Igreja regando-a com<br>seu sangue<br>Beberam do cálice do Senhor, e se<br>tornaram amigos de Deus (2x)",
      "Percebeis quando me deito e quando<br>ando, os meus caminhos vos são todos<br>conhecidos",
      "Esta verdade é por demais maravilhosa<br>É tão sublime que não posso<br>compreendê-lo"
    ],
    "hinario_numero": "022",
    "hinario_creditos": "Antífona do Gradual Romano · Virgílio Solli"
  },
  {
    "id": "hinario-liturgico-bacabal-024",
    "name": "Eis que veio o Senhor dos senhores",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=mUddgwX3Leo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eis que veio o Senhor dos senhores,<br>Em suas mãos, o poder e a realeza.<br>(bis)",
      "Dai ao Rei vossos poderes, Senhor Deus,<br>Vossa justiça ao descendente da realeza!<br>Com justiça ele governe o vosso povo,<br>Com equidade ele julgue os vossos pobres.",
      "Libertará indigente que suplica,<br>E o pobre ao qual ninguém quer ajudar.<br>Todos os povos serão nele abençoados,<br>Todas as gentes cantarão o seu louvor!"
    ],
    "hinario_numero": "024"
  },
  {
    "id": "hinario-liturgico-bacabal-025",
    "name": "Entoai ao Senhor novo canto pois prodígios, foi ele quem fez. Sua mão e o seu braço santo a vitória lhe deram de vez.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=tdo5oIG5gIE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Entoai ao Senhor novo canto pois<br>prodígios, foi ele quem fez. Sua mão e o seu<br>braço santo a vitória lhe deram de vez.<br>Então, os povos viram o Deus que nos<br>salvou. Por isso, ó terra inteira, cantai<br>louvor a Deus.",
      "O Senhor revelou seu auxilio, sua justiça<br>aos povo mostrou. Recordou-se de sua<br>bondade, em favor de seu povo fiel.",
      "Celebrai ao Senhor com a harpa, com<br>viola o saltério cantai, com tambores,<br>cornetas e flautas, aclamai o Senhor, Deus e<br>rei!",
      "Batam palmas, o mar e os peixes, o<br>universo e o que ele contém. Que os rios<br>alegres aclamem e as montanhas bendigam<br>a Deus.",
      "Ante a face de Deus alegrai-vos, ele vem<br>para nos governar, guiará com justiça os<br>povos, as nações no direito e na paz."
    ],
    "hinario_numero": "025"
  },
  {
    "id": "hinario-liturgico-bacabal-026",
    "name": "Estes são os que vieram depois da grande tribulação, e lavaram suas túnicas no sangue do Cordeiro.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=zHz-Hht250g",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "R: Estes são os que vieram depois da<br>grande tribulação, e lavaram suas<br>túnicas no sangue do Cordeiro.",
      "Ó Senhor, eu cantarei eternamente o<br>vosso amor, de geração em geração eu<br>cantareia vossa verdade.",
      "Eu firmei uma aliança com meu servo,<br>meu eleito, e eu fiz um juramento a Davi,<br>meu servidor.",
      "Para sempre, no teu trono, firmareitua<br>Linhagem, de geração em geração<br>garantirei o teu reinado!”",
      "Anuncia o firmamento vossas grandes<br>Maravilhas, e o vosso amor fiel, a<br>assembleia dos eleitos. A."
    ],
    "hinario_numero": "026",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Estes são os que vieram da grande tribulação"
  },
  {
    "id": "hinario-liturgico-bacabal-027",
    "name": "Eu clamei pelo Senhor na minha angústia, e o Senhor me atendeu e libertou!",
    "artist": "Entrada",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu clamei pelo Senhor na minha<br>angústia, e o Senhor me atendeu e<br>libertou!",
      "Dai graças ao Senhor, porque ele é bom!<br>'Eterna é a sua misericórdia!' r.",
      "Os que temem o Senhor agora o digam:<br>'Eterna é a sua misericórdia!' r.",
      "O Senhor está comigo, é o meu auxílio,<br>hei de ver meus inimigos humilhados.",
      "Eu clamei pelo Senhor na minha<br>angústia, e o Senhor me atendeu e<br>libertou!",
      "'É melhor buscar refúgio no Senhor, do<br>que pôr no ser humano a esperança;"
    ],
    "hinario_numero": "027"
  },
  {
    "id": "hinario-liturgico-bacabal-028",
    "name": "Eu vos chamo, ó meu Deus, porque me ouvis; / inclinai o vosso ouvido",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=4zkxm0MNfSA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu vos chamo, ó meu Deus, porque<br>me ouvis; / inclinai o vosso ouvido<br>E escutai-me! / protegei-me qual dos<br>olhos a pupila / e guardai-me<br>À proteção de vossas asas.",
      "Ó Senhor, ouvi a minha justa<br>Causa,  escutai-me e atendei o<br>Meu clamor! / inclinai o vosso<br>Ouvido à minha prece, pois não<br>Existe falsidade nos meus lábios!",
      "De vossa face é que me venha o<br>Julgamento,  pois vossos olhos sabem ver<br>o que é justo. / provai meu<br>Coração durante a noite,  visitai-o,<br>Examinai-o pelo fogo.",
      "Seguindo as palavras que dissestes,<br>andei sempre nos caminhos<br>Da aliança. / os meus passos eu firmei na<br>vossa estrada, e por isso os<br>Meus pés não vacilaram"
    ],
    "hinario_numero": "028"
  },
  {
    "id": "hinario-liturgico-bacabal-029",
    "name": "Feliz foi barnabé, que mereceu ser contado entre os apóstolos pois ele era um homem bom cheio do Espírito Santo e de fé",
    "artist": "Entrada",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Feliz foi barnabé, que mereceu ser<br>contado entre os apóstolos pois ele<br>era um homem bom cheio do Espírito<br>Santo e de fé",
      "Quão insondáveis são os vossos<br>pensamentos!incontável, ó Senhor, é o seu<br>número!senhor, vós me sondais e<br>conheceis,sabeis quando me sento ou me<br>levanto.",
      "Esta verdade é por demais maravilhosa,<br>é tão sublime que não posso<br>compreendê-la."
    ],
    "hinario_numero": "029"
  },
  {
    "id": "hinario-liturgico-bacabal-030",
    "name": "Festejemos são Joaquim e sant’ana, pais da virgem Maria, pois Deus lhes concedeu a bênção de todas as nações.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=Rc3e9haCpQs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Festejemos são Joaquim e sant’ana,<br>pais da virgem Maria, pois Deus lhes<br>concedeu a bênção de todas as<br>nações.",
      "Ó justos, alegrai-vos no Senhor!<br>Aos retos fica bem glorificá-lo.<br>Dai graças ao Senhor ao som da harpa,<br>Na lira de dez cordas celebrai-o!",
      "Pois reta é a palavra do Senhor, e tudo o<br>que ele faz merece fé.<br>Deus ama o direito e a justiça, transborda<br>em toda a terra a sua graça",
      "A palavra do Senhor criou os céus,<br>E o sopro de seus lábios, as estrelas.<br>Como num odre junta as águas do oceano,<br>E mantém no seu limite as grandes águas.",
      "O Senhor pousa o olhar sobre os que o<br>temem,<br>E que confiam esperando em seu amor,<br>No Senhor nós esperamos confiantes,<br>Porque ele é nosso auxílio e proteção!"
    ],
    "hinario_numero": "030",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-031",
    "name": "Foste sempre fiel a tua Igreja",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=IOcZyz0Ikjw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Foste sempre fiel a tua Igreja<br>E amparo em nossas aflições; pelo exemplo<br>da luz de são francisco<br>Hoje habita em nossos corações.<br>Suplicamos, ó Pio leve a Cristo nossas dores<br>e nossas orações.",
      "Nossa Igreja te suplica como filhos<br>A rogares por teu povo a Jesus! Padre Pio,<br>vinde agora em nosso auxilio és conforto, és<br>amigo, paz e luz! (bis)",
      "És alívio em nosso sofrimento pois<br>presente conosco sempre estás<br>Tua santa caridade foi exemplo<br>Às famílias sem sustento, luz e paz. Padre<br>Pio, abençoe nossa busca<br>Por um mundo mais justo e mais capaz."
    ],
    "hinario_numero": "031"
  },
  {
    "id": "hinario-liturgico-bacabal-032",
    "name": "Glória ao Senhor criador para sempre.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=g5ocShFQeo0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bendito sejas tu, Senhor de nossos pais és<br>pródigo de graças, ó Senhor.",
      "Glória ao Senhor<br>Criador para sempre. (bis)",
      "Bendito sejas tu, ó Verbo de Deus Pai, a<br>morte que sofreste nos deu vida.",
      "Bendito sejas tu, Espírito de Deus, opera<br>na Igreja a salvação."
    ],
    "hinario_numero": "032",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-033",
    "name": "Glorifica o Senhor, Jerusalém",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=_85L7uh4EdM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Glorifica o Senhor, Jerusalém;<br>Celebra teu Deus, ó Sião! (bis)",
      "Glorifica o Senhor, Jerusalém!<br>Ó Sião, canta louvores ao teu Deus!<br>Pois reforçou com segurança as tuas portas,<br>E os teus filhos em teu seio abençoou.",
      "A paz em teus limites garantiu<br>E te dá como alimento a flor do trigo.<br>Ele envia suas ordens para a terra,<br>E a palavra que ele diz corre veloz.",
      "Anuncia a jacó sua palavra,<br>Seus preceitos suas leis a Israel.<br>Nenhum povo recebeu tanto carinho,<br>A nenhum outro revelou os seus preceitos."
    ],
    "hinario_numero": "033",
    "hinario_creditos": "Hinário Litúrgico da CNBB · L.: Lecionário Dominical; M.: Pe. J. Gelineau, S. J."
  },
  {
    "id": "hinario-liturgico-bacabal-034",
    "name": "Grande sinal apareceu no céu, uma mulher que tem o sol por manto, a lua sob os pés, e sobre a cabeça uma coroa de doze estrelas",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=s-kmR2Nf03A",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Grande sinal apareceu no céu, uma<br>mulher que tem o sol por manto, a<br>lua sob os pés, e sobre a cabeça uma<br>coroa de doze estrelas",
      "Cantai ao Senhor Deus um canto novo,<br>porque ele fez prodígios!<br>Sua mão e o seu braço forte e santo<br>Alcançaram-lhe a vitória.",
      "O Senhor fez conhecer a salvação.<br>E às nações, sua justiça.<br>Recordou o seu amor o seu amor sempre<br>fiel pela casa de Israel"
    ],
    "hinario_numero": "034",
    "hinario_creditos": "M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-035",
    "name": "Hosana ao Filho de Davi! Hosana ao Filho de Davi!",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=s8-LpbQ9bCo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Hosana ao Filho de Davi!<br>Hosana ao Filho de Davi!<br>Bendito o que vem em nome do Senhor!",
      "Hosana ao Filho de Davi!<br>Hosana ao Filho de Davi!<br>Rei de Israel, Hosana nas alturas!"
    ],
    "hinario_numero": "035",
    "hinario_creditos": "M.: José Alves"
  },
  {
    "id": "hinario-liturgico-bacabal-036",
    "name": "Irei aos altares de Deus irei aos altares dedeus o Deus da",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=2IBIM0NNOO4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Irei aos altares de Deus irei aos altar<br>es dedeus o Deus da<br>Minha alegria (2x)",
      "Fazei-me justiça, meu Deus, defendei a m<br>inha causa contragente impiedosa,<br>livrai-me do homem mentiroso e<br>Perverso.",
      "Vós, ó Deus, sois meu refúgio:<br>Por que me abandonastes?<br>Por que andar triste, sob a<br>Opressão do inimigo?",
      "Enviai vossa luz, vossa verdade, sejam<br>elas o meu guia e me conduzam ao vosso<br>monte santo, à vossa casa."
    ],
    "hinario_numero": "036",
    "hinario_creditos": "L. e M.: Pe. Wallison Rodrigues"
  },
  {
    "id": "hinario-liturgico-bacabal-037",
    "name": "Jacó gerou José, o esposo de Maria, da qual nasceu Jesus",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=cBj2Sz5LIUM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Jacó gerou José, o esposo de<br>Maria, da qual nasceu Jesus,<br>Que é chamado o Cristo.",
      "Feliz és tu se temes o Senhor<br>E trilhas seus caminhos!",
      "Jacó gerou José, o esposo de<br>Maria, da qual nasceu Jesus,<br>Que é chamado o Cristo.",
      "Do trabalho de tuas mãos hás<br>De viver,<br>Serás feliz, tudo irá bem!",
      "Jacó gerou José, o esposo de<br>Maria, da qual nasceu Jesus,<br>Que é chamado o Cristo.",
      "A tua esposa é uma videira bem<br>Fecunda<br>No coração da tua casa; r.",
      "Os teus filhos são rebentos de<br>Oliveira<br>Ao redor de tua mesa.",
      "Jacó gerou José, o esposo de<br>Maria, da qual nasceu Jesus,<br>Que é chamado o Cristo.",
      "Será assim abençoado todo<br>Homem<br>Que teme o Senhor.",
      "Jacó gerou José, o esposo de<br>Maria, da qual nasceu Jesus,<br>Que é chamado o Cristo.",
      "Senhor te abençoe de Sião,<br>Cada dia de tua vida; r.",
      "Para que vejas prosperar<br>Jerusalém<br>E os filhos dos teus filhos.",
      "Jacó gerou José, o esposo de<br>Maria, da qual nasceu Jesus,<br>Que é chamado o Cristo.",
      "Ó Senhor, que venha a paz a<br>Israel,<br>Que venha a paz ao vosso<br>Povo!",
      "Jacó gerou José, o esposo de<br>Maria, da qual nasceu Jesus,<br>Que é chamado o Cristo."
    ],
    "hinario_numero": "037",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-038",
    "name": "Jesus se dirigiu para as águas do Jordão",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=S32n1oj32UU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Jesus se dirigiu para as águas do<br>Jordão:<br>A justiça é proclamada em seu<br>batismo por João!",
      "O Senhor fez o céu e a terra,<br>Seu poder no amor se encerra!",
      "O Senhor reconhece o seu Filho,<br>Alegrando as nações com seu brilho!",
      "O Senhor é fiel a seu povo:<br>Seu amor nos abriu mundo novo!",
      "O Senhor o seu povo recria;<br>Pelas águas lhe traz alegria!"
    ],
    "hinario_numero": "038",
    "hinario_creditos": "L.: Fr. José Moacyr Cadernassi; M.: Pe. Ney Brasil Pereira"
  },
  {
    "id": "hinario-liturgico-bacabal-039",
    "name": "Marcha da Igreja",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=ooQXgI5oYzQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Reunidos em torno dos nossos pastores<br>Nós iremos a Ti!<br>Professando todos uma só fé<br>Nós iremos a Ti!<br>Armados com a força que vem do Senhor<br>Nós iremos a Ti!<br>Solo: Sob o impulso do Espírito Santo<br>Nós iremos a Ti!",
      "Igreja santa, templo do Senhor<br>Glória a ti, Igreja santa, ó cidade dos<br>cristãos<br>Que teus filhos hoje e sempre vivam<br>todos como irmãos!",
      "Com os romeiros de nossa Senhora<br>Nós iremos a ti!<br>Com os nossos irmãos sofredores<br>Nós iremos a ti!<br>Com os padres que sobem ao altar<br>Nós iremos a ti!<br>Com os padres que partem em missão<br>Nós iremos a ti!"
    ],
    "hinario_numero": "039",
    "hinario_creditos": "L. e M.: David Julien"
  },
  {
    "id": "hinario-liturgico-bacabal-040",
    "name": "Meus pensamentos são de paz e não de aflição, diz o Senhor.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=WOnO2W9y_uw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Meus pensamentos são de paz e não<br>de aflição, diz o Senhor.<br>Vós me invocareis, e hei de<br>escutar-vos,<br>E vos trarei de vosso cativeiro, de<br>onde estiverdes.",
      "Favorecestes, ó Senhor, a vossa terra,<br>Libertastes os cativos de jacó.",
      "Perdoastes o pecado ao vosso povo,<br>Encobristes toda a falta cometida."
    ],
    "hinario_numero": "040",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Frei Wanderson Luiz Freitas, O. Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-041",
    "name": "Nós estamos aqui reunidos como estavam em Jerusalém",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=6Ue1aBsdiEA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Nós estamos aqui reunidos<br>Como estavam em Jerusalém<br>Pois só quando vivemos unidos<br>É que o Espírito Santo nos vem.",
      "Ninguém para esse vento passando<br>Ninguém vê, e ele sopra onde quer<br>Força igual têm o Espírito quando<br>Faz a Igreja de Cristo crescer.",
      "Feita de homens a Igreja é divina<br>Pois o Espírito Santo a conduz<br>Como um fogo que aquece e ilumina<br>Que é pureza, que é vida, que é luz.",
      "Sua imagem são línguas ardentes<br>Pois amor é comunicação<br>E é preciso que todas as gentes<br>Saibam quanto felizes serão.",
      "Quando o Espírito espalma suas graças<br>Faz dos povos um só coração<br>Cresce a Igreja onde todas as raças<br>Um só Deus, um só pai louvarão."
    ],
    "hinario_numero": "041",
    "hinario_creditos": "Hinário Litúrgico da CNBB · L.: Pe. Lúcio Floro; M.: Ir. Míria T. Kolling"
  },
  {
    "id": "hinario-liturgico-bacabal-042",
    "name": "O Cordeiro que foi imolado",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=YQBWeIxxaGY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Cordeiro que foi imolado<br>É digno de receber<br>O poder e a riqueza, a sabedoria,<br>A honra, a glória e o louvor.<br>Glória, glória, glória ao Senhor<br>Pelos séculos dos séculos.",
      "Dai ao Rei vossos poderes, Senhor Deus,<br>Vossa justiça ao descendente da realeza!",
      "Glória, glória, glória ao Senhor<br>Pelos séculos dos séculos.",
      "Com justiça ele governe o vosso povo,<br>Com equidade ele julgue os vossos pobres.",
      "Das montanhas venha a paz a todo o<br>povo,<br>E desça das colinas a justiça!",
      "Este rei defenderá os que são pobres,<br>Os filhos dos humildes salvará,<br>E por terra abaterá os opressores!"
    ],
    "hinario_numero": "042",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Pe. António Cartageno; adapt.: Guilherme Santos"
  },
  {
    "id": "hinario-liturgico-bacabal-043",
    "name": "O Espírito Santo apareceu e da nuvem luminosa o Pai falou",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=7wu8FqNxFJc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Espírito Santo apareceu<br>E da nuvem luminosa o Pai falou<br>É este o meu filho muito amado<br>Porque nele coloquei meu grande<br>amor",
      "Eis a voz do Senhor com poder<br>Eis a voz do Senhor majestosa",
      "Eis a voz do Senhor quebra os cedros<br>A voz do Senhor faz tremer o deserto",
      "Voz de Deus que contorce os carvalhos<br>Voz de Deus que devatsa as floresta"
    ],
    "hinario_numero": "043"
  },
  {
    "id": "hinario-liturgico-bacabal-044",
    "name": "Ó homens galileus por que estais a olhar os céus?",
    "artist": "Entrada, Final",
    "youtube_url": "https://www.youtube.com/watch?v=iNcAXhxtFXI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Santo Antônio que estás junto a nós<br>Nos ajuda a plantar mundo novo<br>Onde a paz, a justiça e a verdade<br>Sejam força e esperança do povo",
      "Ó homens galileus,<br>Por que estais a olhar os céus?<br>Jesus, que aos céus subiu,<br>Da mesma forma há de vir, Aleluia.",
      "Vós subistes para o alto e levastes os<br>cativos<br>Os homens prisioneiros recebestes de<br>presente",
      "É assim o nosso Deus em sua santa<br>habitação.<br>É o Senhor quem dá abrigo, dá um lar aos<br>deserdados",
      "Bendito seja Deus, bendito seja a cada<br>dia<br>Deus da nossa salvação, que carrega os<br>nossos fardos"
    ],
    "hinario_numero": "044",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-045",
    "name": "Ó Pai, somos nós o povo eleito",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=1OrBtKwJot4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó Pai, somos nós o povo eleito,<br>Que Cristo veio reunir! (bis)",
      "Pra viver da sua vida, Aleluia,<br>O Senhor nos enviou, Aleluia!",
      "Pra ser Igreja peregrina, Aleluia,<br>O Senhor nos enviou, Aleluia!",
      "Pra ser sinal da salvação, Aleluia,<br>O Senhor nos enviou, Aleluia!",
      "Pra anunciar o evangelho, Aleluia,<br>O Senhor nos enviou, Aleluia!",
      "Pra servir na unidade, Aleluia!<br>O Senhor nos enviou, Aleluia!",
      "Pra celebrar a sua glória, Aleluia!<br>O Senhor nos enviou, Aleluia!",
      "Pra construir um mundo novo, Aleluia!<br>O Senhor nos enviou, Aleluia!",
      "Pra caminhar na esperança, Aleluia!<br>O Senhor nos enviou, Aleluia!"
    ],
    "hinario_numero": "045",
    "hinario_creditos": "Hinário Litúrgico da CNBB · L.: José Freitas Campos; M.: José Freitas Campos"
  },
  {
    "id": "hinario-liturgico-bacabal-046",
    "name": "O Primeiro Natal",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=5nCb6qg0rSw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A um anjo proclamou o primeiro natal<br>Aos pobres pastores ao pé de Belém<br>Lá nos campos a guardar os rebanhos do<br>mal<br>Numa noite tão fria e escura, também",
      "Natal, natal, natal, natal<br>É nos nascido o Rei divinal<br>Natal, natal, natal, natal<br>É nos nascido o Rei divinal",
      "De repente, no céu, linda estrela surgiu<br>No oriente brilhando, com estranho fulgor<br>E a terra recebeu essa luz que caiu<br>Muitas noites ainda em exímio esplendor",
      "Tendo visto a clara luz dessa estrela sem<br>par<br>Do oriente alguns magos a foram seguir<br>À procura de um rei que devia chegar<br>Aos judeus e as velhas promessas cumprir",
      "Essa estrela apareceu e os magos guiou<br>Na estrada que para Belém os conduz<br>Afinal. Sobre Belém essa estrela parou<br>Mesmo acima da casa em que estava Jesus"
    ],
    "hinario_numero": "046",
    "hinario_creditos": "Melodia tradicional inglesa; trad.: Ruth See"
  },
  {
    "id": "hinario-liturgico-bacabal-047",
    "name": "O Senhor alimentou seu povo com a flor do trigo",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=QHD_h-3fDWU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor alimentou seu povo com a<br>flor do trigo<br>E com o mel do rochedo o saciou.<br>Salmo 80",
      "Exultai no Senhor, nossa força,e ao Deus<br>de jacó aclamai.<br>Cantai salmos, tocai tamborim, harpa e lira<br>suaves tocai.<br>Salmo 80",
      "Porque isto é costume em jacó, um<br>preceito do Deus de Israel;<br>Uma lei que foi dada a José<br>Quando o povo saiu do egito.<br>Salmo 80",
      "Aliviei as tuas costas de seu fardo,<br>Cestos pesados eu tirei de tuas mãos.<br>Na angústia a mim clamaste, e te salvei, +<br>De uma nuvem trovejante te falei<br>E junto às águas de meriba te provei.<br>Salmo 80",
      "Porque eu sou o teu Deus e teu Senhor, +<br>Que da terra do egito te arranquei.<br>Abre bem a tua boca e eu te sacio.<br>Salmo 80",
      "Salmo 80",
      "Quem me dera que meu povo me<br>escutasse!<br>Que Israel andasse sempre em meus<br>caminhos!<br>Eu lhe daria de comer a flor do trigo,<br>E com o mel que sai da rocha o fartaria.<br>Salmo 80"
    ],
    "hinario_numero": "047",
    "hinario_creditos": "M.: Frei Wanderson Luiz Freitas, O. Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-048",
    "name": "O Senhor inclinou para mim o seu ouvido; inclinou para mim o seu ouvido.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=TbHeyZBBw-4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor inclinou para mim o seu<br>ouvido; inclinou para mim o seu<br>ouvido.",
      "1 inclinai, ó Senhor, vosso ouvido,<br>Escutai, pois sou pobre e infeliz!",
      "2 protegei-me, que sou vosso amigo,<br>E salvai vosso servo, meu Deus!",
      "3 piedade de mim, ó Senhor,<br>Porque clamo por vós todo o dia!",
      "4 animai e alegrai vosso servo,<br>Pois a vós eu elevo a minh’alma."
    ],
    "hinario_numero": "048",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-050",
    "name": "O Senhor se tornou para mim o Salvador",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=22H2sovnJUk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor se tornou para mim o<br>Salvador.",
      "Eu vos amo, ó Senhor, sois minha força,<br>Minha rocha, meu refúgio e Salvador.",
      "Minha força e poderosa salvação,<br>Sois meu escudo e proteção: Em vós<br>espero!",
      "Invocarei o meu Senhor: A ele a glória!<br>E dos meus perseguidores serei salvo!",
      "Ondas da morte me envolveram<br>totalmente,<br>E as torrentes da maldade me aterraram;",
      "Ao Senhor eu invoquei na minha<br>angústia<br>E elevei o meu clamor para o meu Deus;",
      "De seu templo ele escutou a minha voz,<br>E chegou a seus ouvidos o meu grito.",
      "Lá do alto ele estendeu a sua mão<br>E das águas mais profundas retirou-me;",
      "Assaltaram-me no dia da aflição,<br>Mas o Senhor foi para mim um protetor;",
      "O Senhor recompensou minha justiça<br>E a pureza que encontrou em minhas mãos.",
      "Por isso, entre as nações, vos louvarei,<br>Cantarei salmos, ó Senhor, ao vosso nome."
    ],
    "hinario_numero": "050",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-051",
    "name": "Ó Senhor, tudo está em vossa mão e a vós ninguém pode resistir. Vós fizestes, Senhor, todas as coisas sois o Deus criador do universo.",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=IPi24Lkk9KU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó Senhor, tudo está em vossa mão e a<br>vós ninguém pode resistir. Vós<br>fizestes, Senhor, todas as coisas sois<br>o Deus criador do universo.",
      "Feliz o homem sem pecado em seu<br>caminho, que na lei do Senhor Deus vai<br>progredindo! Feliz o homem que observa<br>seus preceitos, e de todo o coração procura<br>a Deus!",
      "Oxalá seja bem firme a minha vida /em<br>cumprir vossa vontade e vossa lei! Então<br>não ficarei envergonhado ao repassar todos<br>os vossos mandamentos."
    ],
    "hinario_numero": "051"
  },
  {
    "id": "hinario-liturgico-bacabal-052",
    "name": "Ó, Senhor, vós sois bom e clemente",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=FzcNuvb4_YI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó, Senhor, vós sois bom e clemente<br>(bis)<br>Sois perdão para quem vos invoca.<br>(bis)",
      "As nações que criastes virão adorar e<br>louvar vosso nome. Sois tão grande e fazeis<br>maravilhas: Vós somente sois Deus e<br>Senhor!",
      "Ensinai-me os vossos caminhos, e na<br>vossa verdade andarei; meu coração<br>orientai para vós: Que respeite, Senhor,<br>vosso nome!",
      "Dou-vos graças com toda a minh'alma,<br>sem cessar louvarei vosso nome! Vosso<br>amor para mim foi imenso: Retirai-me do<br>abismo da morte!"
    ],
    "hinario_numero": "052",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-053",
    "name": "Orvalhai lá do alto, ó céus,e as nuvens chovam o justo!",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=-HLGHMRPNrs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Quando virá, Senhor, o dia em que<br>apareça o Salvador e se efetue a<br>profecia:“nasceu do mundo o Redentor?”",
      "Orvalhai lá do alto, ó céus,e as<br>nuvens chovam o justo!",
      "Aquele dia prometidoa antiga fé de<br>nossos pais,dia em que o mal será<br>banido,mudando em risos nossos ais!",
      "Quando felizes o veremos,no firmamento<br>despontare a espargir clarões supremos,da<br>terra as trevas dispersar?"
    ],
    "hinario_numero": "053",
    "hinario_creditos": "L.: D.R.; M.: Música Tradicional."
  },
  {
    "id": "hinario-liturgico-bacabal-054",
    "name": "Ouvi, Senhor, a voz do meu apelo",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=ez5TKKTTX9o",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ouvi, Senhor, a voz do meu apelo:<br>Tende compaixão de mim e<br>atendei-me;<br>Vós sois meu protetor: Não me<br>deixeis;<br>Não me abandoneis, ó Deus meu<br>Salvador!",
      "O Senhor é minha luz e salvação;<br>De quem eu terei medo?<br>– o Senhor é a proteção da minha vida;<br>Perante quem eu tremerei?",
      "Ofertarei um sacrifício de alegria,<br>No templo do Senhor.<br>– cantarei salmos ao Senhor ao som da<br>harpa<br>E hinos de louvor."
    ],
    "hinario_numero": "054",
    "hinario_creditos": "L.: Antífona de entrada do 11º Domingo Comum - Sl 26,7.9 [refrão; M.: Marcelo Oliveira"
  },
  {
    "id": "hinario-liturgico-bacabal-055",
    "name": "Povo eleito, sacerdócio régio, nação santa, povo",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=9I0kb3YClLY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Povo eleito, sacerdócio<br>Régio, nação santa, povo<br>De Deus, cantai ao Senhor.",
      "Nós te cantamos, ó filho bem-<br>Amado do Pai,<br>Nós te louvamos, sabedoria<br>Eterna, ó Verbo de Deus.<br>Nós te cantamos, ó filho da<br>Virgem Maria,<br>Nós te louvamos, ó Cristo,<br>Nosso irmão, vem nos salvar.",
      "Nós te cantamos, ó esplendor<br>Da luz eterna,<br>Nós te louvamos, estrela da<br>Manhã, anunciando o dia.<br>Nós te cantamos, ó luz que<br>Clareia as trevas,<br>Nós te louvamos, ó chama da<br>Nova Jerusalém.",
      "Nós te cantamos, Messias<br>Anunciado pelos profetas<br>Nós te louvamos, ó filho de<br>Abraão e filho de Davi<br>Nós te cantamos, Messias esperado<br>Pelos pobres<br>Nós te louvamos, ó Cristo nosso<br>Rei, Deus de humilde coração"
    ],
    "hinario_numero": "055",
    "hinario_creditos": "Lucien Deiss; Clayton Dias"
  },
  {
    "id": "hinario-liturgico-bacabal-056",
    "name": "Quanto a nós, devemos gloriarnos na cruz",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=tdThx4LqltE",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=51",
    "letra_url": "",
    "content": [
      "Quanto a nós, devemos gloriar-<br>Nos na cruz<br>De nosso Senhor Jesus Cristo<br>Que é nossa salvação, nossa vida<br>Nossa esperança de ressurreição<br>E pelo qual fomos salvos e<br>Libertos",
      "Esta é a noite da ceia pascal<br>A ceia em que o nosso<br>Cordeiro se imolou",
      "Esta é a noite da ceia do amor<br>A ceia em que Jesus por nós se<br>Entregou",
      "Quanto a nós, devemos<br>Gloriarnos na cruz<br>De nosso Senhor Jesus Cristo<br>Que é nossa salvação, nossa vida<br>Nossa esperança de ressurreição<br>E pelo qual fomos salvos e<br>Libertos",
      "Esta é a ceia da nova aliança<br>A aliança confirmada no<br>Sangue do Senhor"
    ],
    "hinario_numero": "056",
    "hinario_creditos": "M.: Pe. Ney Brasil"
  },
  {
    "id": "hinario-liturgico-bacabal-057",
    "name": "Recordamos Senhor Deus, vossa",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=-L5uQIKzDzA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Recordamos,<br>Senhor Deus, vossa<br>Bondade em meio ao<br>Vosso templo.",
      "Grande é o Senhor e<br>Muito digno de<br>Louvores<br>Na cidade onde ele<br>Mora;",
      "Como ouvimos dos<br>Antigos,<br>Contemplamos:<br>Deus habita esta<br>Cidade!",
      "A cidade do Senhor<br>Onipotente,<br>Que ele a guarde<br>Eternamente!",
      "Vossa direita está<br>Repleta de justiça,<br>Exulte o monte de<br>Sião!",
      "O nosso Deus é desde<br>Sempre e para sempre:<br>Será ele o nosso guia!"
    ],
    "hinario_numero": "057",
    "hinario_creditos": "Antífona do Gradual Simples"
  },
  {
    "id": "hinario-liturgico-bacabal-058",
    "name": "Reis e nações",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=lzthHQSgYRk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Reis e nações se amotinam e tramam, por<br>quê?<br>E vão contra o Senhor e o Messias, por quê?<br>Deles se ri e aborrece o Senhor, e ouvirão<br>Fui eu quem consagrei o meu rei em Sião!",
      "Glória ao Senhor, nas alturas, sem<br>cessar<br>Glória ao Senhor, terra inteira a<br>cantar!<br>Glória ao Senhor, nas alturas, sem<br>cessar<br>Glória ao Senhor, terra inteira a<br>cantar!",
      "Vou proclamar o decreto que vem do<br>Senhor<br>O que disse o Senhor e dizer me mandou<br>Tu és meu filho, meu filho, a ti hoje eu<br>gerei!<br>Tu me pedes e eu as nações te darei!",
      "Cetro de ferro nas mãos, as nações<br>regerás<br>Como um pote de barro as despedaçarás!<br>Reis e juízes da terra, guiar-vos deixai<br>Ao Senhor, com temor, lhe servi e honrai!"
    ],
    "hinario_numero": "058"
  },
  {
    "id": "hinario-liturgico-bacabal-059",
    "name": "Se levardes em conta nossas faltas, quem haverá, ó Senhor, de subsistir? Mas em vós se encontra o perdão, eu vos temo e em vós espero, ó meu Deus",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=_9_Q0druVK8",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Se levardes em conta nossas faltas,<br>quem haverá, ó Senhor, de subsistir?<br>Mas em vós se encontra o perdão, eu<br>vos temo e em vós espero, ó meu<br>Deus",
      "Das profundezas eu clamo a vós, Senhor,<br>escutai a minha voz!<br>Vossos ouvidos estejam bem atentos, ao<br>clamor da minha prece!",
      "No Senhor ponho a minha esperança,<br>espero em sua palavra.<br>A minh’alma espera no Senhor mais que o<br>vigia pela aurora.",
      "Espere Israel pelo Senhor mais que o<br>vigia pela aurora!<br>Pois no Senhor se encontra toda graça e<br>copiosa redenção."
    ],
    "hinario_numero": "059"
  },
  {
    "id": "hinario-liturgico-bacabal-060",
    "name": "Senhor, quem entrará no santuário pra te louvar?",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=vtUWcsXLce0",
    "cifra_url": "https://www.moru.com.br/CIFRAS/cifras11.htm#_Toc186028234",
    "letra_url": "",
    "content": [
      "Senhor, quem entrará<br>No santuário pra te louvar? (2x)",
      "Quem tem as mãos limpas, e o coração<br>puro<br>Quem não é vaidoso, e sabe amar<br>Quem tem as mãos limpas, e o coração puro<br>Quem não é vaidoso, e sabe amar (bis)",
      "Senhor, eu quero entrar<br>No santuário pra te louvar",
      "Ó dá-me mãos limpas, e um coração puro<br>Arranca a vaidade, ensina-me a amar<br>Ó dá-me mãos limpas, e um coração puro<br>Arranca a vaidade, ensina-me a amar (bis)",
      "Senhor, já posso entrar<br>No santuário pra te louvar",
      "Teu sangue me lava, teu fogo me queima<br>O Espírito Santo inunda meu ser<br>Teu sangue me lava, teu fogo me queima<br>O Espírito Santo inunda meu ser (bis)"
    ],
    "hinario_numero": "060",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-061",
    "name": "Senhor, voltai-vos para mim, tende piedade!",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=krWYD4AMqHY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Senhor, voltai-vos para mim, tende<br>piedade!",
      "Senhor, meu Deus, a vós elevo a minha<br>alma, em vós confio, que eu não seja<br>envergonhado.<br>Mostrai-me, ó Senhor, vossos caminhos, e<br>fazei-me conhecer a vossa estrada.",
      "Vossa verdade me oriente e me conduza,<br>porque sois o Deus da minha salvação;<br>Recordai, Senhor meu Deus, vossa ternura<br>e a vossa compaixão que são eternas!",
      "De mim lembrai-vos, porque sois<br>misericórdia e sois bondade sem limites, ó<br>Senhor!<br>O Senhor é piedade e retidão, e reconduz ao<br>bom caminho os pecadores.",
      "Ele dirige os humildes na justiça, e aos<br>pobres ele ensina o seu caminho.<br>Verdade e amor são os caminhos do Senhor<br>para quem guarda sua aliança e seus<br>preceitos."
    ],
    "hinario_numero": "061",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-062",
    "name": "Shemá Israel, adonai elohenu adonai ehad!",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=RhCl9ZKw4qc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Shemá Israel, adonai elohenu,<br>Adonai ehad!<br>Shemá Israel, adonai elohenu,<br>Adonai ehad!<br>Escuta, Israel, o Senhor é nosso<br>Deus! Um é o Senhor!<br>Escuta, Israel, o Senhor é nosso<br>Deus! Um é o Senhor!"
    ],
    "hinario_numero": "062"
  },
  {
    "id": "hinario-liturgico-bacabal-063",
    "name": "Tu és o Rei dos reis! O Deus do céu deu-te reino, força e glória",
    "artist": "Entrada, Final",
    "youtube_url": "https://www.youtube.com/watch?v=ysbKkk1_tI8",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Tu és o Rei dos reis!<br>O Deus do céu deu-te reino, força e<br>glória,<br>E entregou em tuas mãos a nossa<br>história,<br>Tu és rei, e o amor é tua lei!",
      "Sou o primeiro e o derradeiro,<br>Fui ungido pelo amor!<br>Vós sois meu povo; eu, vosso rei<br>E Senhor Redentor!",
      "Vos levarei ás grandes fontes,<br>Dor e fome não tereis!<br>Vós sois meu povo; eu, vosso rei:<br>Junto a mim vivereis!"
    ],
    "hinario_numero": "063"
  },
  {
    "id": "hinario-liturgico-bacabal-064",
    "name": "Tudo quanto vós fizestes, ó Senhor, com justiça verdadeira o fizestes. Por vosso nome não rompais vossa aliança, mas com amor olhai as nossas muitas faltas",
    "artist": "Entrada",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "R. Tudo quanto vós fizestes, ó<br>Senhor, com justiça verdadeira o<br>fizestes. Por vosso nome não rompais<br>vossa aliança, mas com amor olhai as<br>nossas muitas faltas",
      "Em tudo que fizestes vós sois justo, reto<br>no agir e no julgar sois verdadeiro. Sim,<br>pecamos afastando-nos de vós, agimos<br>mal em tudo aquilo que fizemos",
      "Aceitai o nosso Espírito abatido e<br>recebei o nosso ânimo contrito. Não serão,<br>de modo algum, envergonhados os que<br>põem a esperança em vós, Senhor.",
      "De coração vos seguiremos desde agora,<br>com respeito procurando a vossa face. Sede<br>bendito, Senhor Deus de nossos pais,<br>louvor e glória ao vosso nome para sempre."
    ],
    "hinario_numero": "064"
  },
  {
    "id": "hinario-liturgico-bacabal-065",
    "name": "Vem, Espírito Santo, vem. Vem iluminar",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=J5Glg_L6-Ro",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vem, Espírito Santo, vem.<br>Vem iluminar",
      "Nossos caminhos, vem iluminar!<br>Nossas ideias, vem iluminar!<br>Nossas angústias, vem iluminar!<br>As incertezas, vem iluminar",
      "Toda a Igreja, vem iluminar<br>A nossa vida, vem iluminar!<br>Nossas famílias, vem iluminar!<br>Toda a terra, vem iluminar!"
    ],
    "hinario_numero": "065"
  },
  {
    "id": "hinario-liturgico-bacabal-066",
    "name": "Venham todos, adoremos! “Eis meu filho muito amado!”",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=9Df0WYhCl84",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Nós renascidos das águas do batismo,<br>Fazemos hoje de Cristo a memória.<br>“Escutem todos, a voz do amado filho”<br>É a voz do Pai que ressoa em nossa história.",
      "Venham todos, adoremos!<br>“Eis meu filho muito amado!”<br>Venham todos, adoremos!<br>Deus tem nele o seu agrado.",
      "João batista aponta o Cordeiro,<br>Que lava o mundo e tira toda a culpa:<br>“Eu vi o Filho de Deus e testemunho:<br>Ele é a luz que brilhou na noite escura.”"
    ],
    "hinario_numero": "066"
  },
  {
    "id": "hinario-liturgico-bacabal-067",
    "name": "Vinde alegres cantemos",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=FM48lWvnFPQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vinde, alegres cantemos<br>A Deus demos louvor.<br>A um pai exaltemos<br>Sempre com mais fervor.",
      "São José, a vós nosso amor<br>Sede o nosso bom protetor.<br>Aumentai o nosso fervor!",
      "São José triunfante<br>Vai a glória gozar.<br>E pra sempre reinante,<br>No Senhor repousar.",
      "Vós, esposo preclaro,<br>Amantíssimo pai.<br>Dos cristãos firme amparo,<br>Este canto aceitai.",
      "José, por um decreto,<br>De Deus, o criador,<br>Desposastes, discreto<br>A mãe do Salvador.",
      "Quis o Verbo divino<br>Dar-vos nome de pai;<br>Um glorioso destino<br>Para nós implorai!",
      "Ao Senhor, já nascido<br>Amoroso abraçais;<br>Lá no egito, fugido<br>Do perigo o salvais.",
      "Ó Trindade inefável<br>A oração escutai<br>De quem nos ama, afável<br>De José, nosso Pai!"
    ],
    "hinario_numero": "067",
    "hinario_creditos": "L.: Pe. Lúcio Floro; M.: Ir. Míria T. Kolling"
  },
  {
    "id": "hinario-liturgico-bacabal-068",
    "name": "Volta, meu povo, ao teu Senhor",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=OJU5fiquIZo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Volta, meu povo, ao teu Senhor<br>E exultará teu coração.<br>Ele será teu condutor,<br>Tua esperança de salvação!:",
      "Se confessas teu pecado,<br>Ele é justo e compassivo.<br>Cantarás purificado<br>Os louvores do Deus vivo.",
      "Nossas vidas tão dispersas<br>Nosso Deus as juntará!<br>E seremos novo povo,<br>Ele nos renovará!",
      "Se voltares ao Senhor,<br>Ele a ti se voltará!<br>Pois imenso é seu amor<br>E jamais se acabará!"
    ],
    "hinario_numero": "068",
    "hinario_creditos": "L.: Maria de Fátima Oliveira e Frei Telles Ramon; M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-069",
    "name": "Vós sois justo, Senhor, ao julgardes",
    "artist": "Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=2ZVFZE0YOQ0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vós sois justo, Senhor, ao<br>Julgardes (bis)<br>E é justa a vossa sentença. (bis)<br>Salmo 118",
      "Conforme o vosso amor, Senhor,<br>Tratai-me,<br>E também vossos desígnios<br>Ensinai-me!<br>Vossa palavra foi provada e<br>Comprovada,<br>Por isso o vosso servo tanto a<br>Ama.",
      "Maravilhosos são os vossos<br>Testemunhos,<br>Eis por que meu coração os<br>Observa!<br>Vossa palavra, ao revelar-se, me<br>Ilumina,<br>Ela dá sabedoria aos pequeninos.",
      "Vossa justiça é justiça<br>Eternamente<br>E vossa lei é a verdade inabalável.<br>Justiça eterna é a vossa aliança;<br>Ajudai-me a compreendê-la e<br>Viverei!"
    ],
    "hinario_numero": "069",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-070",
    "name": "A abstinência quaresmal vós consagrastes, ó Jesus",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=i13kTFHLNM0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A abstinência quaresmal<br>Vós consagrastes, ó Jesus;<br>Pelo jejum e pela prece,<br>Nos conduzis da treva à luz.",
      "Ficai presente agora à Igreja,<br>Ficai presente à penitência,<br>Pela qual nós vos suplicamos<br>Para os pecados indulgência.",
      "Por vossa graça, perdoai<br>As nossas culpas do passado;<br>Contra as futuras, protegei-nos,<br>Manso Jesus, pastor amado.",
      "Para que nós, purificados<br>Por esses ritos anuais,<br>Nos preparemos, reverentes,<br>Para gozar os dons pascais.",
      "Todo o universo vos adore,<br>Trindade santa, sumo bem.<br>Novos, por graça, vos cantemos<br>Um canto novo e belo. Amém."
    ],
    "hinario_numero": "070",
    "hinario_creditos": "M.: Frei Joaquim Fonseca"
  },
  {
    "id": "hinario-liturgico-bacabal-071",
    "name": "A mão direita do Senhor fez",
    "artist": "Oferendas, Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=fjJ3iY8dqys",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A mão direita do<br>Senhor fez<br>Maravilhas, a mão<br>Direita do Senhor me<br>Levantou! Aleluia,<br>Aleluia.",
      "Dou-vos graças, ó<br>Senhor, porque me<br>Ouvistes<br>E vos tornastes para<br>Mim o Salvador!",
      "A mão direita do<br>Senhor fez<br>Maravilhas, a mão<br>Direita do Senhor me<br>Levantou! Aleluia,<br>Aleluia.",
      "A pedra que os<br>Pedreiros rejeitaram,<br>Tornou-se agora a<br>Pedra angular.",
      "A mão direita do<br>Senhor fez<br>Maravilhas, a mão<br>Direita do Senhor me<br>Levantou! Aleluia,<br>Aleluia.",
      "Pelo Senhor é que foi<br>Feito tudo isso:<br>Que maravilhas ele<br>Fez a nossos olhos!",
      "A mão direita do<br>Senhor fez<br>Maravilhas, a mão<br>Direita do Senhor me<br>Levantou! Aleluia,<br>Aleluia.",
      "Empunhai ramos nas<br>Mãos, formai cortejo,<br>Aproximai-vos do altar,<br>Até bem perto!",
      "A mão direita do<br>Senhor fez<br>Maravilhas, a mão<br>Direita do Senhor me<br>Levantou! Aleluia,<br>Aleluia."
    ],
    "hinario_numero": "071",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-072",
    "name": "A mesa santa",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=Ww5xtWufItg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A mesa santa que preparamos,<br>Mãos que se elevam a ti, ó Senhor<br>O pão e o vinho, frutos da terra,<br>Duro trabalho, carinho e amor.",
      "Ô, ô, ô, recebe Senhor<br>Ô, ô recebe Senhor (bis)",
      "Flores, espinhos, dor e alegria,<br>Pais, mães e filhos diante do altar.<br>A nossa oferta em nova festa,<br>A nossa dor, vem Senhor transformar",
      "A vida nova, nova família,<br>Que celebramos aqui tem lugar.<br>Tua bondade vem com fartura<br>É só saber reunir, partilhar"
    ],
    "hinario_numero": "072",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-073",
    "name": "A vida dos justos está nas mãos de Deus",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=OPRoQNkY-jI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A vida dos justos está nas<br>Mãos de Deus,<br>Nenhum tormento os atingirá.<br>Aos olhos dos insensatos<br>Pareceram morrer;<br>Mas eles estão em paz!<br>Aleluia, Aleluia!",
      "Senhor, quem morará em<br>Vossa casa<br>E em vosso monte santo<br>Habitará?<br>É aquele que caminha sem<br>Pecado<br>E pratica a justiça fielmente;",
      "Que pensa a verdade do seu<br>Íntimo<br>E não solta em calúnias sua<br>Língua<br>Que em nada prejudica o seu<br>Irmão,<br>Nem cobre de insultos seu<br>Vizinho;",
      "Que não dá valor algum ao<br>Homem ímpio,<br>Mas honra os que respeitam o<br>Senhor."
    ],
    "hinario_numero": "073",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-074",
    "name": "A vós, Senhor apresentamos estes dons",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=GPbF4kxZgK0",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=97",
    "letra_url": "",
    "content": [
      "A vós, Senhor<br>Apresentamos estes dons<br>O pão e o vinho, Aleluia!",
      "Que poderei retribuir ao Senhor Deus<br>Por tudo aquilo que ele fez em meu favor?r.",
      "Elevo o cálice da minha salvação<br>Invocando o nome santo do Senhor",
      "Vou cumprir minhas promessas ao<br>Senhor<br>Na presença de seu povo reunido",
      "Por isso oferto um sacrifício de louvor<br>Invocando o nome santo do Senhor"
    ],
    "hinario_numero": "074"
  },
  {
    "id": "hinario-liturgico-bacabal-075",
    "name": "Aleluia, Aleluia, Aleluia!",
    "artist": "Oferendas",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Aleluia, Aleluia, Aleluia!",
      "Nós ofertamos, irmãos, ao Senhor uma<br>hóstia pura, em seu louvor, e cantaremos<br>com todo ardor. Aleluia!",
      "Recebe, ó Pai, esta nossa oblação, de<br>nossas faltas concede o perdão, por Jesus<br>Cristo, que é nosso irmão. Aleluia!",
      "As nossas penas, o nosso labor, nossa<br>alegria e nossa amor, por Jesus Cristo,<br>recebe, Senhor. Aleluia!",
      "As nossas almas santificarás, os nossos<br>corpos ressuscitarás, por Jesus Cristo nos<br>transformarás. Aleluia!"
    ],
    "hinario_numero": "075"
  },
  {
    "id": "hinario-liturgico-bacabal-077",
    "name": "Ansioso, desde a aurora vos busco para ver vosso poder, ó Senhor Deus.:/ Aleluia.",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=7FRC0iJCdm8",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ansioso, desde a aurora vos busco<br>para ver vosso poder, ó Senhor<br>Deus.:/ Aleluia.",
      "A minh'alma tem sede de vós,<br>Minha carne também vos deseja.",
      "Venho, assim, contemplar-vos no templo,<br>Para ver vossa glória e poder.",
      "Vosso amor vale mais do que a vida:<br>E por isso meus lábios vos louvam.",
      "Quero, pois, vos louvar pela vida,<br>E elevar para vós minhas mãos!"
    ],
    "hinario_numero": "077",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-078",
    "name": "Ave Maria, cheia de graça (Lc 1,28.42)",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=he0KKVu-oSI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Lucas 1,28.42<br>R. Ave Maria, cheia de<br>Graça, o Senhor está<br>Contigo. Bendita és tu<br>Entre as mulheres,<br>Aleluia.",
      "Salmo 24(25)<br>Senhor meu Deus, a vós<br>Elevo a minha alma,<br>Em vós confio: Que eu não<br>Seja envergonhado.",
      "Lucas 1,28.42<br>R. Ave Maria, cheia de<br>Graça, o Senhor está<br>Contigo. Bendita és tu<br>Entre as mulheres,<br>Aleluia.",
      "De mim lembrai-vos,<br>Porque sois misericórdia<br>E sois bondade sem limites,<br>Ó Senhor!",
      "Lucas 1,28.42<br>R. Ave Maria, cheia de<br>Graça, o Senhor está<br>Contigo. Bendita és tu<br>Entre as mulheres,<br>Aleluia.",
      "O Senhor é piedade e<br>Retidão,<br>E reconduz ao bom<br>Caminho os pecadores.",
      "Lucas 1,28.42<br>R. Ave Maria, cheia de<br>Graça, o Senhor está<br>Contigo. Bendita és tu<br>Entre as mulheres,<br>Aleluia.",
      "Ele dirige os humildes na<br>Justiça,<br>E aos pobres ele ensina o<br>Seu caminho.",
      "Lucas 1,28.42<br>R. Ave Maria, cheia de<br>Graça, o Senhor está<br>Contigo. Bendita és tu<br>Entre as mulheres,<br>Aleluia.",
      "O Senhor se torna íntimo<br>Aos que o temem<br>E lhes dá a conhecer sua<br>Aliança.",
      "Lucas 1,28.42<br>R. Ave Maria, cheia de<br>Graça, o Senhor está<br>Contigo. Bendita és tu<br>Entre as mulheres,<br>Aleluia."
    ],
    "hinario_numero": "078",
    "hinario_creditos": "Antífona do Gradual Romano e Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-079",
    "name": "Ave Maria, cheia de graça, o Senhor está contigo",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=he0KKVu-oSI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ave Maria, cheia de graça, o Senhor<br>está contigo",
      "Bendita és tu entre as mulheres, Aleluia",
      "Favorecestes, ó Senhor, a vossa terra",
      "Libertastes os cativos de jacó",
      "A verdade e o amor se encontrarão",
      "A justiça e a paz se abraçarão",
      "Da terra brotará a fidelidade",
      "E a justiça olhará dos altos céus",
      "O Senhor nos dará tudo o que é bom",
      "E a nossa terra nos dará suas colheitas"
    ],
    "hinario_numero": "079",
    "hinario_creditos": "Antífona do Gradual Romano e Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-080",
    "name": "Bendigamos ao Pai e ao Filho, bendigamos ao Espírito Santo",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=7HOfhd-ZCMM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bendigamos ao Pai e ao Filho,<br>bendigamos ao Espírito Santo,<br>Pois foi grande para nós seu amor e<br>compaixão.",
      "Bendito sois, Senhor, no firmamento dos<br>céus!<br>Sois digno de louvor e de glória<br>eternamente!<br>Obras do Senhor, bendizei o Senhor,<br>Louvai-o e exaltai-o pelos séculos sem fim!",
      "Céus do Senhor, bendizei o Senhor!<br>Anjos do Senhor, bendizei o Senhor! R.<br>Sacerdotes do Senhor, bendizei o Senhor!<br>Servos do Senhor, bendizei o Senhor!",
      "Bendigamos ao Pai e ao Filho,<br>bendigamos ao Espírito Santo,<br>Pois foi grande para nós seu amor e<br>compaixão.",
      "Almas dos justos, bendizei o Senhor!<br>Santos e humildes, bendizei o Senhor! R.<br>Ao Pai e ao Filho e ao Espírito Santo<br>Louvemos e exaltemos pelos séculos sem<br>fim!"
    ],
    "hinario_numero": "080",
    "hinario_creditos": "Antífona do Gradual Romano e Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-082",
    "name": "Bendito seja o nome do Senhor",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=EXFWWjTZ4Ec",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bendito seja o nome do Senhor,<br>Agora e sempre e por toda a<br>eternidade.",
      "Pelo pão que de sua bondade recebemos,<br>/ fruto da terra e do nosso trabalho.",
      "Pelo vinho que de seu amor nós<br>recebemos, / fruto da videira e do nosso<br>trabalho.",
      "Pelo alimento corporal que à criatura ele<br>dá, / o pão de cada dia que sustenta nosso<br>corpo.",
      "Pelo alimento espiritual que as seus<br>filhos ele dá / sua palavra e seu corpo que<br>sustentam nossa alma.",
      "Bendizei ao Senhor, seus filhos todos, /<br>bendizei o nome do Senhor!",
      "Desde o nascer ao pôr do sol, / bendito<br>seja o nome do Senhor!"
    ],
    "hinario_numero": "082",
    "hinario_creditos": "L. e M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-083",
    "name": "Bendito sejais, Senhor, pelos dons que apresentamos. Bendito pelo pão. Bendito pelo vinho. Bendito sejais, também pela graça no caminho!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=k5HFE2sdftw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bendito sejais, Senhor, pelos dons que<br>apresentamos. Bendito pelo pão. Bendito<br>pelo vinho. Bendito sejais, também pela<br>graça no caminho!<br>Bendito sejais, Senhor. Pelos dons que<br>apresentamos. Bendito pela fé. Bendito<br>pela Igreja. Bendito sejais, também. Pela<br>força na peleja!",
      "Bendito sejais, Senhor. Pelos dons que<br>apresentamos. Bendito pelo amor. Bendito<br>pela vida. Bendito sejais, também. Pelas<br>nossas mãos unidas!"
    ],
    "hinario_numero": "083"
  },
  {
    "id": "hinario-liturgico-bacabal-084",
    "name": "Bendito sejas, ó Rei da glória",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=7svdY_Ioj9Q",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=109",
    "letra_url": "",
    "content": [
      "Bendito sejas, ó Rei da glória,<br>Ressuscitado Senhor da Igreja!<br>Aqui trazemos as nossas ofertas!",
      "Vê com bons olhos nossas humildes<br>ofertas,<br>Tudo que temos, seja pra ti, ó<br>Senhor!",
      "Vidas se encontram no altar de Deus,<br>Gente se doa, dom que se imola.<br>Aqui trazemos as nossas ofertas!",
      "Maior motivo de oferenda, pois,<br>O Senhor ressuscitou,<br>Para que todos tivessem vida.",
      "Irmãos da terra, irmãos do céu,<br>Juntos cantemos glória ao Senhor.<br>Aqui trazemos as nossas ofertas!"
    ],
    "hinario_numero": "084",
    "hinario_creditos": "L. e M.: Pe. José Cândido da Silva"
  },
  {
    "id": "hinario-liturgico-bacabal-085",
    "name": "Bom é louvar o Senhor, nosso Deus",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=yqXALpyn5b0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bom é louvar o Senhor, nosso Deus<br>Cantar salmos ao nome do Altíssimo,<br>Com alegria aclamar seu amor,<br>Sua glória, bondade e poder.",
      "Como tuas obras me alegram, Senhor,<br>Os teus prodígios suscitam louvor.<br>Tua presença eu contemplo no céu,<br>Olho a terra também nela estás.",
      "Tu engrandeces o homem mortal<br>Da natureza ele é rei e Senhor.<br>De honra o coroaste, de glória e poder,<br>Pouco menos que aos anjos do céu.",
      "Narram os céus o que fez tua mão,<br>Todo universo teu nome bendiz.<br>A criação é um canto de amor,<br>E esse canto é tambem meu louvor.",
      "Tua bondade cercou-me de bens<br>Tudo que tenho é por graça e favor<br>Quero os dons com os irmãos partilhar<br>Vendo em ti nosso Deus, nosso Pai"
    ],
    "hinario_numero": "085",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-086",
    "name": "Confirmai em nós, ó Deus, o que em nós realizastes",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=G60KxmKJDxI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Confirmai em nós, ó Deus, o que em<br>nós realizastes<br>A partir de vosso templo que está em<br>Jerusalém, Aleluia, Aleluia.",
      "– 2 eis que Deus se põe de pé e os<br>inimigos se dispersam,<br>Fogem longe de sua face os que odeiam o<br>Senhor. R.<br>Sl 67(68)",
      "Ele esmaga a cabeça dos que são seus<br>inimigos,<br>E os crânios contumazes dos que vivem no<br>pecado. R.<br>Sl 67(68)",
      "Contemplamos, ó Senhor, vosso cortejo<br>que desfila,<br>É a entrada do meu Deus, do meu rei no<br>santuário.<br>Sl 67(68)",
      "Em seu templo ele é admirável e a seu<br>povo dá poder.<br>Bendito seja o Senhor Deus, agora e<br>sempre. Amém, amém. R.<br>Sl 67(68)"
    ],
    "hinario_numero": "086",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-087",
    "name": "Criai em nós um coração que seja puro",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=5qoLjfgafzA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Criai em nós um coração que seja<br>puro<br>Dai-nos, Senhor, um coração mais<br>confiante<br>Ó Deus, lembrai-vos do vosso amor:<br>Misericórdia!",
      "Escutai, ó Senhor Deus, minha oração<br>Atendei a minha prece, ao meu clamor<br>Porque sois o meu abrigo e fortaleza<br>Sois a vida, sois amparo protetor",
      "A minh’alma, ó Senhor, de vós tem sede<br>Como a terra sedenta e sem água<br>De ser salvo, me concedei a alegria<br>Perdoai-me toda culpa, toda mágoa",
      "Esta terra, ó Senhor, favorecestes<br>Perdoastes o pecado ao vosso povo<br>Vós sois bom, sois clemente, sois perdão<br>Vós sois, Senhor, o Deus de amor a quem<br>invoco"
    ],
    "hinario_numero": "087",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-088",
    "name": "Deus ama os pobres e se fez pobre tambémdesceu à terra e fez pousada em Belém!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=JuvL3-T5UV8",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=108",
    "letra_url": "",
    "content": [
      "As nossas mãos se abrem<br>Mesmo na luta e na dor<br>E trazem pão e vinho<br>Para esperar o Senhor.",
      "Deus ama os pobres e se fez pobre<br>também desceu à terra e fez pousada em<br>Belém!",
      "As nossas mãos se elevam para num<br>gesto de amor<br>Retribuir a vida, que vem das mãos do<br>Senhor",
      "Deus ama os pobres e se fez pobre<br>tambémdesceu à terra e fez pousada<br>em Belém!",
      "As nossas mãos se encontram na mais<br>fraterna uniãofaçamos deste mundo a<br>grande casa do pão.",
      "As nossas mãos sofridas nem sempre têm<br>o que dar<br>Mas vale a própria vida de quem prossegue<br>a lutar."
    ],
    "hinario_numero": "088"
  },
  {
    "id": "hinario-liturgico-bacabal-089",
    "name": "Do nascer do sol até o seu ocaso",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=TfHPXP4zPso",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Do nascer do sol até<br>O seu ocaso,<br>Louvado seja o nome<br>Do Senhor! (2x)<br>Salmo 112 (113)",
      "Louvai, louvai, ó<br>Servos do Senhor,<br>Louvai, louvai o nome<br>Do Senhor!<br>Salmo 112 (113)",
      "Bendito seja o nome<br>Do Senhor,<br>Agora e por toda a<br>Eternidade!<br>Salmo 112 (113)",
      "Do nascer do sol até<br>O seu ocaso,<br>Louvado seja onome<br>Do Senhor! (2x)<br>Salmo 112 (113)",
      "O Senhor está acima<br>Das nações.<br>Sua glória vai além<br>Dos altos céus.<br>Salmo 112 (113)",
      "Quem pode comparar-<br>Se ao nosso Deus,<br>Que se inclina para<br>Olhar o céu e a terra<br>Salmo 112 (113)"
    ],
    "hinario_numero": "089",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-090",
    "name": "Felizes os que lavam suas vestes no sangue do Cordeiro!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=iP4DAVk7D6s",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Felizes os que lavam suas vestes no<br>sangue do Cordeiro!",
      "Feliz o homem sem pecado em seu<br>caminho, que na lei do Senhor Deus vai<br>progredindo!",
      "Sede bom com vosso servo, e viverei, e<br>guardarei vossa palavra, ó Senhor.",
      "Que os poderosos reunidos me<br>condenem; o que me importa é o vosso<br>julgamento!",
      "Quero falar de vossa lei perante os reis, e<br>darei meu testemunho sem temor"
    ],
    "hinario_numero": "090",
    "hinario_creditos": "Antífona do Gradual Simples"
  },
  {
    "id": "hinario-liturgico-bacabal-091",
    "name": "Felizes os que temem o Senhor!",
    "artist": "Oferendas",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Felizes os que temem o Senhor!",
      "- do trabalho de tuas mãos hás de<br>viver,serás feliz, tudo irá bem!",
      "- será assim abençoado todo homem que<br>teme o Senhor.",
      "- o Senhor te abençoe de Sião, cada dia de<br>tua vida.",
      "- para que vejas prosperar Jerusalém e os<br>filhos dos teus filhos.",
      "- ó Senhor, que venha a paz a Israel, que<br>venha a paz ao vosso povo!"
    ],
    "hinario_numero": "091"
  },
  {
    "id": "hinario-liturgico-bacabal-092",
    "name": "Ficai atento ao clamor da minha prece, ó meu rei e meu Senhor!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=E50CR5zrvBo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ficai atento ao clamor da minha<br>prece, ó meu rei e meu Senhor! (2x)<br>Salmo 5",
      "Escutai, ó Senhor Deus, minhas palavras,<br>Atendei o meu gemido!",
      "É a vós que eu dirijo a minha prece;<br>De manhã já me escutais!",
      "Ficai atento ao clamor da minha<br>prece, ó meu rei e meu Senhor! (2x)<br>Salmo 5",
      "Desde cedo eu me preparo para vós,<br>5 não sois um Deus a quem agrade a<br>iniquidade.",
      "Ficai atento ao clamor da minha<br>prece, ó meu rei e meu Senhor! (2x)<br>Salmo 5",
      "Que me possa conduzir vossa justiça,<br>Por causa do inimigo!",
      "Ficai atento ao clamor da minha<br>prece, ó meu rei e meu Senhor! (2x)<br>Salmo 5",
      "À minha frente aplainai vosso caminho,<br>E guiai meu caminhar!",
      "Ficai atento ao clamor da minha<br>prece, ó meu rei e meu Senhor! (2x)<br>Salmo 5"
    ],
    "hinario_numero": "092",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-093",
    "name": "Fiz de ti uma luz para as nações, para levares a minha salvação",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=3_m1acM0_HA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Fiz de ti uma luz para as nações, para<br>levares a minha salvação<br>Até os confins de toda a terra, até os<br>confins de toda a terra.",
      "Povos todos do universo, batei palmas,<br>Gritai a Deus aclamações de alegria!",
      "Fiz de ti uma luz para as nações, para<br>levares a minha salvação<br>Até os confins de toda a terra, até os<br>confins de toda a terra.",
      "Salmodiai ao nosso Deus ao som da<br>harpa,<br>Salmodiai ao som da harpa ao nosso Rei!",
      "Fiz de ti uma luz para as nações, para<br>levares a minha salvação<br>Até os confins de toda a terra, até os<br>confins de toda a terra.",
      "Porque Deus é o grande Rei de toda a<br>terra,<br>Ao som da harpa acompanhai os seus<br>louvores!",
      "Deus reina sobre todas as nações,<br>Está sentado no seu trono glorioso.",
      "Fiz de ti uma luz para as nações, para<br>levares a minha salvação<br>Até os confins de toda a terra, até os<br>confins de toda a terra."
    ],
    "hinario_numero": "093",
    "hinario_creditos": "M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-094",
    "name": "Muito me alegro com os vossos mandamentos",
    "artist": "Oferendas",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Muito me alegro com os vossos<br>mandamentos,<br>Que eu amo, amo tanto, mais que<br>tudo!<br>Elevarei as minhas mãos para<br>louvar-vos<br>E com prazer meditarei vossa<br>vontade.",
      "Senhor, que desça sobre mim a vossa<br>graça<br>E a vossa salvação que prometestes!",
      "Esta será minha resposta aos que me<br>insultam:<br>“Eu conto com a palavra do Senhor!”",
      "É amplo e agradável meu caminho,<br>Porque busco e pesquiso as vossas ordens.",
      "Quero falar de vossa lei perante os reis,<br>E darei meu testemunho sem temor."
    ],
    "hinario_numero": "094"
  },
  {
    "id": "hinario-liturgico-bacabal-095",
    "name": "Muito suspira por ti teu povo fiel, tua Israel!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=YARtz6puV-Q",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=43",
    "letra_url": "",
    "content": [
      "Solo: Muito suspira por ti<br>Teu povo fiel, tua Israel!",
      "Assembléia: Muito suspira por ti<br>Teu povo fiel, tua Israel!",
      "Solo: Ó santo Messias!",
      "Assembléia: Ó santo Messias!",
      "Solo: Tua lembrança embalsama, dos que<br>te amam os tristes dias.",
      "Assembléia:tua lembrança embalsama,<br>dos que te amam os tristes dias.",
      "Solo: A nação que te adorava,<br>Tornara-na escrava, encheram-na de dor.",
      "Assembléia:a nação que te adorava,<br>Tornara-na escrava, encheram-na de dor.",
      "Solo: Apressa-te em vir libertá-la, em vir<br>salvá-la,bendito Senhor! Bendito Senhor!",
      "Assembléia:apressa-te em vir libertá-la,<br>em vir salvá-la, bendito Senhor! Bendito<br>Senhor!"
    ],
    "hinario_numero": "095"
  },
  {
    "id": "hinario-liturgico-bacabal-096",
    "name": "Nas terras do Oriente",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=NM5aff7OCZE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Nas terras do oriente<br>Surgiu nos céus uma luz<br>Que vem brilhar sobre o mundo<br>E para Deus nos conduz<br>Que vem brilhar sobre o mundo<br>E para Deus nos conduz",
      "Nasceu Jesus Salvador,<br>Aleluia, Aleluia!<br>É ele o Cristo Senhor,<br>Aleluia, Aleluia!",
      "Nasceu-nos hoje um menino<br>Um filho que nos foi dado<br>É grande e tão pequenino<br>Deus forte é ele chamado<br>É grande e tão pequenino<br>Deus forte é ele chamado",
      "Cantai com muita alegria<br>Que grande amor Deus nos tem<br>Pequeno, pobre, escondido<br>Nasceu por nós em Belém<br>Pequeno, pobre, escondido<br>Nasceu por nós em Belém"
    ],
    "hinario_numero": "096",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-097",
    "name": "Nossa glória é a cruz, onde nos salvou Jesus.",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=oVwYuvpJ3zM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Nossa glória é a cruz, onde nos<br>salvou Jesus.",
      "Nós devemos gloriar-nos<br>Nesta cruz de salvação:<br>Traz-nos vida e liberdade<br>E nos dá ressurreição.",
      "Foi preciso ao Senhor,<br>Para entrar na sua glória,<br>Ser na cruz crucificado:<br>É o caminho da vitória.",
      "E quem quer viver unida<br>Sua vida à de Jesus,<br>Não terá outro caminho:<br>\"Pela cruz se chega à luz!\""
    ],
    "hinario_numero": "097"
  },
  {
    "id": "hinario-liturgico-bacabal-098",
    "name": "O céu se rejubile e exulte a terra, na presença do Senhor",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=FwXJX6wpRzk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "R. O céu se rejubile e exulte a terra,<br>na presença do Senhor,<br>Pois ele vem, pois ele vem, pois ele<br>vem!",
      "Cantai ao Senhor Deus um canto novo,<br>cantai ao Senhor deus,ó terra inteira!",
      "R. O céu se rejubile e exulte a terra,<br>na presença do Senhor,<br>Pois ele vem, pois ele vem, pois ele<br>vem!",
      "Cantai e bendizei seu santo nome!<br>Dia após dia anunciai sua salvação.",
      "R. O céu se rejubile e exulte a terra,<br>na presença do Senhor,<br>Pois ele vem, pois ele vem, pois ele<br>vem!",
      "Manifestai a sua glória entre as nações,<br>e entre os povos do universo seus<br>prodígios!",
      "R. O céu se rejubile e exulte a terra,<br>na presença do Senhor,<br>Pois ele vem, pois ele vem, pois ele<br>vem!",
      "Oferecei um sacrifício nos seus átrios,<br>adorai-o no esplendor da santidade.",
      "R. O céu se rejubile e exulte a terra,<br>na presença do Senhor,<br>Pois ele vem, pois ele vem, pois ele<br>vem!",
      "Governará o mundo todo com justiça,  e<br>os povos julgará com lealdade.",
      "R. O céu se rejubile e exulte a terra,<br>na presença do Senhor,<br>Pois ele vem, pois ele vem, pois ele<br>vem!"
    ],
    "hinario_numero": "098",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-099",
    "name": "O insulto me partiu o coração",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=YC5KWLXZV8k",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O insulto me partiu o coração, não<br>suportei, desfaleci de tanta dor.",
      "Deram-me fel como se fosse um<br>alimento, em minha sede,<br>ofereceram-me vinagre",
      "Esperei que alguém de mim tivesse pena,<br>mas foi em vão, pois a ninguém pude<br>encontrar",
      "Esperei que alguém de mim tivesse pena,<br>eu procurei quem me aliviasse e não achei",
      "Pobre de mim, sou infeliz e sofredor! Que<br>vosso auxílio me levante, Senhor Deus!"
    ],
    "hinario_numero": "099",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Marcela Buback"
  },
  {
    "id": "hinario-liturgico-bacabal-100",
    "name": "Ó morte, estás vencida pelo Senhor da vida",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=CztZ8ldLEKg",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=113",
    "letra_url": "",
    "content": [
      "Ó morte, estás vencida<br>Pelo Senhor da vida,<br>Pelo Senhor da vida!",
      "O servo do Senhor<br>Fez sua, nossa dor.",
      "De adão a triste sorte,<br>Ao Cristo trouxe a morte.",
      "Eis o Cordeiro mudo,<br>Vazio está de tudo.",
      "Amou a humilhação,<br>Por ela a redenção.",
      "Ao Filho e a ti, senhora,<br>Chegada é a hora.",
      "A espada te feria,<br>Pois, mãe tu és, Maria."
    ],
    "hinario_numero": "100",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-101",
    "name": "Ó Senhor meu Deus eu te louvarei",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=bA_rgArDAdc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó Senhor meu Deus<br>Eu te louvarei<br>Tua libertação<br>Eu proclamarei!",
      "Amo o Senhor, porque escuta o meu<br>pedido.<br>Quando eu suplico, ele abaixa o seu ouvido",
      "Caí nas malhas da mais densa escuridão.<br>Gritei: Senhor, me traz a tua salvação.",
      "Justo e clemente, nsso Deus é compaixão.<br>Protege os simples, deu-me a sua salvação.",
      "Vai descansar, meu coração, mais uma<br>vez<br>Pois o Senhor bondoso para ti se fez"
    ],
    "hinario_numero": "101"
  },
  {
    "id": "hinario-liturgico-bacabal-102",
    "name": "O Senhor nos dará tudo o que é bom, e a nossa terra nos dará suas colheitas.",
    "artist": "Oferendas, Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=o7YDve6UC2U",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor nos dará tudo o que é bom,<br>e a nossa terra nos dará suas<br>colheitas.",
      "Favorecestes, ó Senhor, a vossa terra,<br>Libertastes os cativos de jacó.<br>Perdoastes o pecado ao vosso povo,<br>Encobristes toda a falta cometida; r.",
      "Retirastes a ameaça que fizestes,<br>Acalmastes o furor de vossa ira.<br>Renovai-nos, nosso Deus e Salvador,<br>Esquecei a vossa mágoa contra nós!",
      "O Senhor nos dará tudo o que é bom,<br>e a nossa terra nos dará suas<br>colheitas.",
      "Não vireis restituir a nossa vida,<br>Para que em vós se rejubile o vosso povo?<br>Mostrai-nos, ó Senhor, vossa bondade,<br>Concedei-nos também vossa salvação!",
      "O Senhor nos dará tudo o que é bom,<br>e a nossa terra nos dará suas<br>colheitas.",
      "Está perto a salvação dos que o temem,<br>E a glória habitará em nossa terra.<br>A verdade e o amor se encontrarão,<br>A justiça e a paz se abraçarão; r."
    ],
    "hinario_numero": "102",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-103",
    "name": "O vosso coração de pedra se converterá em novo",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=g3XG9ZZjsyo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O vosso coração de pedra<br>Se converterá em novo,<br>Em novo coração.",
      "Tirarei de vosso peito<br>Vosso coração de pedra,<br>No lugar colocarei<br>Novo coração de carne.",
      "Dentro em vós eu plantarei,<br>Plantarei o meu Espírito:<br>Amareis os meus preceitos,<br>Seguireis o meu amor.",
      "Dentre todas as nações,<br>Com amor vos tirarei,<br>Qual pastor vos guiarei,<br>Para a terra, a vossa pátria.",
      "Esta terra habitareis:<br>Foi presente a vossos pais<br>E sereis sempre o meu povo,<br>Eu serei o vosso Deus."
    ],
    "hinario_numero": "103"
  },
  {
    "id": "hinario-liturgico-bacabal-104",
    "name": "Olhando a sagrada família Jesus",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=NDlHXts9Eek",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=20",
    "letra_url": "",
    "content": [
      "Olhando a sagrada família Jesus<br>Maria e José<br>Saibamos fazer a partilha<br>Dos gestos de amor e de fé",
      "Maria, mãe santa e esposa exemplar<br>José, pai zeloso voltado ao seu lar<br>Jesus, filho amado em missão de salvar<br>Caminhos distintos, num só caminhar",
      "Maria do sim e do amor doação<br>José, operário a serviço do pão<br>Jesus ocupado com sua missão<br>Três vidas distintas num só coração",
      "Se todas as mães em Maria se acharem<br>E todos os pais em José se espelharem<br>Se todos os filhos em Cristo se olharem<br>Serão mais família, quanto mais se amarem"
    ],
    "hinario_numero": "104",
    "hinario_creditos": "Hinário Litúrgico da CNBB · José Acácio Santana"
  },
  {
    "id": "hinario-liturgico-bacabal-105",
    "name": "Onde o amor e a caridade, Deus aí",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=3Aj8C0KTxgY",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=114",
    "letra_url": "",
    "content": [
      "Onde o amor e a<br>Caridade, Deus aí<br>Está! (2x)",
      "Congregou-nos num só<br>Corpo o amor de Cristo<br>Exultemos, pois, e nele<br>Jubilemos.<br>Ao Deus vivo nós temamos,<br>Mas amemos.<br>E, sinceros, uns aos outros,<br>Nos queiramos.",
      "Todos juntos, num só corpo<br>Congregados:<br>Pela mente não sejamos<br>Separados!<br>Cessem lutas, cessem rixas,<br>Dissensões,<br>Mas esteja em nosso meio<br>Cristo Deus!",
      "Junto um dia, com os<br>Eleitos, nós vejamos<br>Tua face gloriosa, Cristo<br>Deus:<br>Gáudio puro, que é imenso e<br>Ainda vem,<br>Pelos séculos dos séculos.<br>Amém."
    ],
    "hinario_numero": "105",
    "hinario_creditos": "M.: Pe. Ney Brasil"
  },
  {
    "id": "hinario-liturgico-bacabal-106",
    "name": "Podes pedir-me, e em resposta eu te darei por tua herança os povos todos e as nações. A terra inteira há de ser o teu domínio; a terra inteira há de ser o teu domínio!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=SxU2FOENM6c",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Podes pedir-me, e em resposta eu te<br>darei por tua herança os povos todos<br>e as nações. A terra inteira há de ser<br>o teu domínio; a terra inteira há de<br>ser o teu domínio!",
      "Por que os povos agitados se revoltam?<br>Por que tramam as nações projetos vãos?<br>Por que os reis de toda a terra se reúnem<br>Contra o Deus onipotente e o seu ungido?",
      "Ele, então, em sua ira os ameaça,<br>E em seu furor os faz tremer, quando lhes<br>diz:<br>“Fui eu mesmo que escolhi este meu rei,<br>E em Sião, meu monte santo, o consagrei!”"
    ],
    "hinario_numero": "106",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-107",
    "name": "Por entre aclamações Deus se elevou, o Senhor subiu ao toque da trombeta, Aleluia, Aleluia!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=7cTcEsQnYWE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Por entre aclamações Deus se elevou,<br>o Senhor subiu ao toque da trombeta,<br>Aleluia, Aleluia!",
      "Povos todos do universo batei palmas,<br>gritai a Deus aclamações de alegria!",
      "Porque sublime é o Senhor, o Deus<br>Altíssimo, o soberano que domina toda a<br>terra.",
      "Salmodiai ao nosso Deus ao som da<br>harpa, salmodiai ao som da harpa ao nosso<br>Rei!",
      "Deus reina sobre todas as nações,<br>Está sentado no seu trono glorioso."
    ],
    "hinario_numero": "107",
    "hinario_creditos": "M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-108",
    "name": "Preparai os caminhos do Senhor",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=dNkh1WjqVSQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Preparai os<br>Caminhos do Senhor,<br>Pois o reino de Deus<br>Está chegando.<br>Pois o reino de Deus<br>Está chegando.",
      "Ó pastor de Israel, prestai<br>Ouvidos,<br>Vós que a José apascentais qual<br>Um rebanho!<br>Vós que sobre os querubins vos<br>Assentais,<br>Aparecei cheio de glória e<br>Esplendor!",
      "Despertai vosso poder, ó<br>Nosso Deus,<br>E vinde logo nos trazer a<br>Salvação!<br>Convertei-nos, ó Senhor Deus<br>Do universo,<br>Se voltardes para nós, seremos<br>Salvos!"
    ],
    "hinario_numero": "108",
    "hinario_creditos": "Hinário Litúrgico da CNBB · José Henrique Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-109",
    "name": "Que poderei retribuir ao Senhor",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=dilVax6Phg4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Que poderei retribuir ao Senhor, por tudo<br>aquilo que ele me deu?",
      "Oferecerei o seu sacrifício e invocarei<br>o seu santo nome.",
      "Que poderei oferecer ao meu Deus<br>Pelos imensos benefícios que me fez?",
      "Eu cumprirei minhas promessas ao<br>Senhor,<br>Na reunião do povo santo de Deus.",
      "Vós me quebrastes os grilhões da<br>escravidão,<br>E é por isso que hoje eu canto vosso amor."
    ],
    "hinario_numero": "109",
    "hinario_creditos": "M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-110",
    "name": "Quem me protege e me ampara é meu Deus; é o Senhor quem sustenta minha vida!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=yeuBKm59ggg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Quem me protege e me ampara é meu<br>Deus; é o Senhor quem sustenta<br>minha vida!",
      "Por vosso nome, salvai-me Senhor, e<br>dai-me a vossa justiça!",
      "Ó meu Deus, atendei minha prece, e<br>escutai as palavras que eu digo!",
      "Quero ofertar-vos o meu sacrifício de<br>coração e com muita alegria.",
      "Quero louvar, ó Senhor, vosso nome,<br>quero cantar vosso nome que é bom!",
      "Pois me livrastes de toda a angústia, e<br>humilhados vi meus inimigos."
    ],
    "hinario_numero": "110",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-111",
    "name": "Quem nos separará? Quem vai nos separar?",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=wrTyd6vdRmA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Quem nos separará?<br>Quem vai nos separar?<br>Do amor de Cristo,<br>Quem nos separará?<br>Se ele é por nós,<br>Quem será, quem será contra nós?<br>Quem vai nos separar<br>Do amor de Cristo, quem será?",
      "Nem a espada, ou perigo,<br>Nem os erros do meu irmão<br>Nenhuma das criaturas<br>Nem a condenação",
      "Nem a vida, nem a morte,<br>A tristeza ou a aflição,<br>Nem o passado, nem o presente,<br>O futuro, nem opressão",
      "Nem as alturas, nem os abismos,<br>Nem tão pouco a perseguição,<br>Nem a angústia, dor ou a fome, nem a<br>tribulação."
    ],
    "hinario_numero": "111"
  },
  {
    "id": "hinario-liturgico-bacabal-112",
    "name": "Sê bendito, Senhor, para sempre",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=3uTo8RzuQag",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Sê bendito, Senhor para<br>Sempre<br>Pelos frutos das nossas<br>Jornadas!<br>Repartidos na mesa do reino,<br>Anunciam a paz almejada!",
      "Senhor da vida,<br>Tu és a nossa salvação!<br>Ao prepararmos a tua mesa,<br>Em ti buscamos<br>Ressurreição!",
      "Sê bendito, Senhor para<br>Sempre<br>Pelos mares, os rios e as<br>Fontes!<br>Nos recordam a tua justiça,<br>Que nos levam a um novo<br>Horizonte!",
      "Sê bendito, Senhor para<br>Sempre<br>Pelas bênçãos qual chuva<br>Torrente!<br>Tu fecundas o chão desta vida<br>Que abriga uma nova<br>Semente!"
    ],
    "hinario_numero": "112",
    "hinario_creditos": "L.: Fr. José Moacyr Cadenassi; M.: Júlio Cézar Marques Ricarte"
  },
  {
    "id": "hinario-liturgico-bacabal-113",
    "name": "Sede, Senhor, o meu abrigo protetor!",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=F0t5lBAh_9Y",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Sede, Senhor, o meu abrigo protetor!",
      "Eu vos exalto, ó Senhor, pois me livrastes,<br>e não deixastes rir de mim, meu inimigos!",
      "Senhor, clamei por vós pedindo ajuda, e<br>vós, meu Deus, me devolvestes a saúde.",
      "Por acaso, pode o pó agradecer-vos, e<br>anunciar vossa leal fidelidade?",
      "Escutai-me, Senhor Deus, tende piedade!<br>Sede, Senhor, o meu abrigo protetor!"
    ],
    "hinario_numero": "113",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-114",
    "name": "Senhor, meu Deus, obrigado, Senhor",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=dHTC1g21_bs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Senhor, meu Deus, obrigado, Senhor<br>Porque tudo é teu!",
      "É teu o pão que apresentamos<br>É tua dor que suportamos: Obrigado,<br>Senhor!",
      "É teu o vinho que trazemos<br>É tua vida que vivemos: Obrigado, Senhor!",
      "A tua vida é nossa vida<br>Na tua casa recebida: Obrigado, Senhor!",
      "Na tua cruz crucificados seremos teus<br>ressuscitados: Obrigado, Senhor!"
    ],
    "hinario_numero": "114",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-116",
    "name": "Sou bom pastor, ovelhas guardarei",
    "artist": "Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=ddE0VxthD_g",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=51",
    "letra_url": "",
    "content": [
      "Sou bom pastor, ovelhas guardarei:<br>Não tenho outro ofício nem terei.<br>Quantas vidas eu tiver eu lhes darei!",
      "Maus pastores num dia de sombra,<br>Não cuidaram e o rebanho se perdeu.<br>Vou sair pelo campo, reunir o que é meu,<br>Conduzir e salvar.",
      "Verdes prados e belas montanhas<br>Hão de ver o pastor rebanho atrás.<br>Junto a mim as ovelhas terão muita paz,<br>Poderão descansar!"
    ],
    "hinario_numero": "116",
    "hinario_creditos": "Waldeci Farias"
  },
  {
    "id": "hinario-liturgico-bacabal-118",
    "name": "Adorai o Senhor no esplendor da santidade.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=Iu0FA_nlmHM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Adorai o Senhor no esplendor da<br>santidade.",
      "Sl 95(96)",
      "Cantai ao Senhor Deus um canto novo,<br>Cantai ao Senhor Deus, ó terra inteira!",
      "Cantai e bendizei seu santo nome!<br>Dia após dia anunciai sua salvação.",
      "Manifestai a sua glória entre as nações,<br>E entre os povos do universo seus<br>prodígios!",
      "Ó nações, dai ao Senhor poder e glória,<br>Dai-lhe a glória que é devida ao seu nome!"
    ],
    "hinario_numero": "118",
    "hinario_creditos": "Antífona do Gradual Simples"
  },
  {
    "id": "hinario-liturgico-bacabal-120",
    "name": "Amparai-me e serei salvo, ó Senhor!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=xDlCJZsAUCQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Amparai-me e serei salvo, ó Senhor!<br>Amparai-me e serei salvo, ó Senhor!",
      "Feliz o homem sem pecado em seu<br>caminho<br>Que na lei do Senhor Deus vai progredindo!",
      "Feliz o homem que observa seus<br>preceitos,<br>E de todo o coração procura a Deus!",
      "Ó Senhor, vós sois bendito para sempre;<br>Os vossos mandamentos ensinai-me!",
      "Sede bom com vosso servo, e viverei,<br>E guardarei vossa palavra, ó Senhor.",
      "A minha alma está prostrada na poeira,<br>Vossa palavra me devolva a minha vida!"
    ],
    "hinario_numero": "120",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-121",
    "name": "Andavam pensando, tão tristes",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=ho1eZHKGPCs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Andavam pensando, tão<br>Tristes,<br>De Jerusalém a emaús,<br>Os dois seguidores de<br>Cristo,<br>Logo após o episódio da<br>Cruz.",
      "Enquanto assim vão<br>Conversando,<br>Jesus se achegou devagar:<br>De que vocês vão<br>Palestrando?<br>E ao Senhor não puderam<br>Enxergar.",
      "Fica conosco, Senhor,<br>É tarde e a noite já vem!<br>Fica conosco, Senhor,<br>Somos teus seguidores<br>Também!",
      "Não sabes então, forasteiro,<br>Aquilo que aconteceu?<br>Foi preso Jesus nazareno,<br>Redentor que esperou Israel.",
      "Os chefes a morte tramaram<br>Do santo profeta de Deus;<br>O justo foi crucificado,<br>A esperança do povo morreu.",
      "Três dias enfim se passaram,<br>Foi tudo uma doce ilusão;<br>Um susto as mulheres<br>Pregaram:<br>Não encontraram seu corpo<br>Mais não.",
      "Disseram que ele está vivo,<br>Que disso souberam em visão.<br>Estava o sepulcro vazio,<br>Mas, do mestre ninguém sabe<br>Não.",
      "Jesus foi então<br>Relembrando:<br>Pro Cristo na glória entrar,<br>Profetas já tinham falado,<br>Sofrimentos devia enfrentar.",
      "E pelo caminho afora<br>Ardia-lhes o coração:<br>Falava-lhes das escrituras,<br>Explicando a sua missão."
    ],
    "hinario_numero": "121",
    "hinario_creditos": "L. e M.: Pe. João Carlos Ribeiro"
  },
  {
    "id": "hinario-liturgico-bacabal-123",
    "name": "Ao Senhor, eu peço apenas uma coisa, e",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=C-tc0AwSe3E",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ao Senhor, eu peço<br>Apenas uma coisa, e é<br>Só isto que desejo:<br>Habitar no santuário<br>Do Senhor, por toda a<br>Minha vida.",
      "O Senhor é minha luz<br>E salvação;<br>De quem eu terei<br>Medo?",
      "Ao Senhor, eu peço<br>Apenas uma coisa, e<br>Só isto que desejo:<br>Habitar no santuário<br>Do Senhor, por toda a<br>Minha vida.",
      "O Senhor é a<br>Proteção da minha<br>Vida;<br>Perante quem eu<br>Tremerei?",
      "Saborear a suavidade<br>Do Senhor<br>E contemplá-lo no seu<br>Templo.",
      "Sei que a bondade<br>Do Senhor eu hei de<br>Ver<br>Na terra dos<br>Viventes.",
      "Espera no Senhor e<br>Tem coragem,<br>Espera no Senhor!"
    ],
    "hinario_numero": "123",
    "hinario_creditos": "M.: Franco Berettini"
  },
  {
    "id": "hinario-liturgico-bacabal-124",
    "name": "Até mesmo o pardal um abrigo encontra",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=9iPdceKExuw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Até mesmo o pardal um abrigo<br>Encontra,<br>E a andorinha um lugar para pôr<br>Seus filhotes:<br>Teus altares, ó Deus e Senhor do<br>Universo,<br>Teus altares, ó Deus, ó meu rei e<br>Senhor.",
      "São felizes, Senhor, os que<br>Habitam tua casa:<br>Para sempre, ó Deus, eles vão te<br>Louvar.<br>Quão amável, Senhor, é tua<br>Santa morada,<br>Como a amo, ó Deus e Senhor do<br>Universo.",
      "Consumindo-se está de saudades<br>Minh’alma,<br>Por teus átrios anseia, teus<br>Átrios, Senhor.<br>Minha prece escuta, ó Deus do<br>Universo,<br>Teu ouvido, inclina, ó Deus de<br>Jacó.",
      "Olha agora, adonai, tu que és<br>Nosso escudo,<br>Vê a face do eleito, daquele que<br>Ungiste.<br>Na verdade, Senhor, um só dia<br>Em tua casa<br>Vale mais que milhares do lado<br>De fora.",
      "Eu prefiro estar no limiar de tua<br>Casa<br>A hospedar-me no lar de quem<br>Contra ti peca.<br>O Senhor nosso Deus, ele é sol, é<br>Escudo:<br>Distribui largamente a graça e a<br>Glória.",
      "Não recusa o Senhor bem algum<br>Ao que é justo,<br>Nunca nega um favor a quem<br>Anda em justiça.<br>Ó Senhor poderoso, que és Deus<br>Do universo,<br>Bem feliz quem em ti põe a sua<br>Esperança!"
    ],
    "hinario_numero": "124",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-125",
    "name": "Bem aventurados os pobres em Espírito",
    "artist": "Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bem aventurados os pobres em<br>Espírito<br>Pois deles é o reino dos céus!<br>Bem aventurados os que choram de<br>aflição<br>Porque serão consolados!",
      "Com as obras dos malvados não te irrites;<br>Pessoas desonestas não invejes<br>Confia no Senhor e o bem pratica<br>E em segurança habitarás a terra.",
      "Pois valem mais os poucos bens do justo<br>Do que toda fortuna do iníquo<br>Da vida do honesto o Senhor cuida<br>E sua herança dura para sempre.",
      "Não se envergonharão nos maus dias<br>Vão saciar-se em tempos de penúria.<br>Quem firma os passos dos mortais é o<br>Senhor,<br>E dirige o caminhar dos que lhe agradam.",
      "Afasta-te do mal e o bem pratica,<br>E terás tua morada para sempre<br>Porque o Senhor Deus ama a justiçae<br>jamais<br>Ele abandona os seus amigos."
    ],
    "hinario_numero": "125"
  },
  {
    "id": "hinario-liturgico-bacabal-126",
    "name": "Bem-aventurados os que têm um coração de pobre",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=neT4Vp00Crc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bem-aventurados os que têm um<br>coração de pobre<br>Porque deles é o reino dos céus<br>Porque deles é o reino dos céus.",
      "Senhor Deus, a vós elevo a minha alma<br>Em vós confio: Que eu não seja<br>envergonhado!",
      "Mostrai-me, ó Senhor, vossos caminhos<br>E fazei-me conhecer a vossa estrada.",
      "Vossa verdade me oriente e me conduza<br>Porque sois o Deus da minha salvação.",
      "Recordai, Senhor meu Deus, vossa<br>ternura<br>E a vossa compaixão que são eternas.",
      "O Senhor é piedade e retidão<br>E reconduz ao bom caminho os pecadores.",
      "Ele dirige os humildes na justiça<br>E aos pobres ele ensina o seu caminho.",
      "O Senhor se torna íntimo aos que o<br>temem<br>E lhes dá a conhecer sua aliança."
    ],
    "hinario_numero": "126",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-127",
    "name": "Bom é o Senhor para quem confia nele, para aquele que o procura.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=bd1DODd07O0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bom é o Senhor para quem confia<br>nele, para aquele que o procura.",
      "Bendirei o Senhor Deus em todo o tempo,<br>Seu louvor estará sempre em minha boca.<br>Minha alma se gloria no Senhor,<br>Que ouçam os humildes e se alegrem.",
      "Comigo engrandeci ao Senhor Deus,<br>Exaltemos todos juntos o seu nome!<br>Todas as vezes que o busquei, ele me ouviu,<br>E de todos os temores me livrou.",
      "O Senhor pousa seus olhos sobre os<br>justos,<br>Seu ouvido está atento a seu chamado;<br>Clamam os justos e o Senhor bondoso<br>escuta<br>E de todas as angústias os liberta.",
      "Do coração atribulado ele está perto<br>E conforta os de Espírito abatido.<br>Muitos males se abatem sobre os justos,<br>Mas o Senhor de todos eles os liberta."
    ],
    "hinario_numero": "127",
    "hinario_creditos": "M.: Fr. Wanderson Luiz Freitas, O.Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-128",
    "name": "Buscai em primeiro lugar o reino de Deus e a sua",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=KY7PZfU1EjU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Buscai em primeiro lugar<br>O reino de Deus e a sua<br>Justiça<br>E todas estas coisas vos<br>Serão dadas por acréscimo,<br>Aleluia",
      "Não te irrites com as<br>Obras dos malvados,<br>Nem invejes as<br>Pessoas desonestas.",
      "Confia no Senhor e<br>Faze o bem, e sobre a<br>Terra habitarás em<br>Segurança.",
      "Coloca no Senhor tua<br>Alegria, e ele dará o<br>Que pedir teu<br>Coração.",
      "Deixa aos cuidados do<br>Senhor o teu destino;<br>Confia nele, e com<br>Certeza ele agirá.",
      "Fará brilhar tua<br>Inocência como a luz,<br>E o teu direito, como<br>O sol do meio dia.",
      "Os poucos bens do<br>Homem justo valem<br>Mais<br>Do que a fortuna<br>Fabulosa dos iníquos.",
      "O Senhor cuida da<br>Vida dos honestos,<br>E sua herança<br>Permanece<br>Eternamente.",
      "É o Senhor quem<br>Firma os passos dos<br>Mortais<br>E dirige o caminhar<br>Dos que lhe agradam.",
      "Mesmo se caem, não<br>Irão ficar<br>Prostrados,<br>Pois é o Senhor quem<br>Os sustenta pela mão.",
      "Nunca vi um homem<br>Justo abandonado,<br>Nem seus filhos<br>Mendigando o<br>Próprio pão."
    ],
    "hinario_numero": "128",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-129",
    "name": "Cantai ao nosso Deus, porque é suave",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=OWdSo7dLOSc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cantai ao nosso Deus, porque é suave",
      "O Senhor reconstruiu Jerusalém,<br>E os dispersos de Israel juntou de novo;",
      "Ele conforta os corações despedaçados,<br>Ele enfaixa suas feridas e as cura;",
      "Fixa o número de todas as estrelas<br>E chama a cada uma por seu nome.",
      "É grande e onipotente o nosso Deus,<br>Seu saber não tem medida nem limites.",
      "O Senhor Deus é o amparo dos humildes,<br>Mas dobra até o chão os que são ímpios",
      "Ele reveste todo o céu com densas<br>nuvens,<br>E a chuva para a terra ele prepara;",
      "Faz crescer a verde relva sobre os montes<br>E as plantas que são úteis para o homem;",
      "Ele dá aos animais seu alimento,<br>E ao corvo e a seus filhotes que o invocam.",
      "Mas agradam ao Senhor os que o<br>respeitam,<br>Os que confiam, esperando em seu amor!"
    ],
    "hinario_numero": "129",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-130",
    "name": "Cantar a beleza da vida",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=u_cnQujpNfM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cantar a beleza da vida<br>Presente do amor sem igual,<br>Missão do seu povo escolhido,<br>Senhor, vem livrar-nos do mal.",
      "Vem dar-nos teu filho, Senhor,<br>Sustento no pão e no vinho,<br>E a força do Espírito Santo,<br>Unindo seu povo a caminho.",
      "Falar do teu filho às nações<br>Vivendo como ele viveu,<br>Missão do teu povo escolhido,<br>Senhor vem cuidar que é teu.",
      "Viver o perdão sem medida,<br>Servir sem jamais condenar,<br>Missão do teu povo escolhido,<br>Senhor vem conosco ficar.",
      "Erguer os que são humilhados<br>Doar-se aos pequenos, aos pobres,<br>Missão do teu povo escolhido,<br>Senhor, nossas forças redobre.",
      "Buscar a verdade, justiça, nas trevas<br>brilhar como luz, missão do teu povo<br>escolhido, Senhor, nossos passos conduz."
    ],
    "hinario_numero": "130",
    "hinario_creditos": "L.: J. Thomaz Filho; M.: Frei Fabreti"
  },
  {
    "id": "hinario-liturgico-bacabal-131",
    "name": "Cantarei eternamente as misericórdias do Senhor; de geração em geração anunciarei, anunciarei vossa verdade.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=UzGOTxFsTFo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cantarei eternamente as<br>misericórdias do Senhor; de geração<br>em geração anunciarei, anunciarei<br>vossa verdade.",
      "Transborda um poema do meu coração;<br>vou cantar-vos, ó Rei, esta minha canção;<br>sois tão belo, o mais belo entre os filhos dos<br>homens!<br>Vossos lábios espalham a graça, o encanto",
      "Levai vossa espada de glória no flanco,<br>Herói valoroso, no vosso esplendor;<br>Saí para a luta no carro de guerra<br>Em defesa da fé, da justiça e verdade!",
      "Vossa mão vos ensine valentes proezas,<br>Vossas flechas agudas abatam os povos.<br>Vosso trono, ó Deus, é eterno, é sem fim;<br>Vosso cetro real é sinal de justiça",
      "Vós amais a justiça e odiais a maldade.<br>É por isso que Deus vos ungiu com seu<br>óleo,<br>Deu-vos mais alegria que aos vossos<br>amigos.vossas vestes exalam preciosos<br>perfumes.",
      "Deixareis vossos pais, mas tereis muitos<br>filhos;<br>Fareis deles os reis soberanos da terra.<br>Cantarei vosso nome de idade em idade,<br>Para sempre haverão de louvar-vos os<br>povos!"
    ],
    "hinario_numero": "131",
    "hinario_creditos": "L.: Antífona da comunhão da Missa do Crisma - Sl 88,2 [refrão] /; M.: Marcelo Oliveira"
  },
  {
    "id": "hinario-liturgico-bacabal-132",
    "name": "Com a vossa vitória então exultaremos",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=y7s7aJLmIlg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Com a vossa vitória então<br>exultaremos,<br>Levantando as bandeiras em nome<br>do Senhor.",
      "Que o Senhor te escute no dia da aflição,<br>E o Deus de jacó te proteja por seu nome<br>Que do seu santuário te envie seu auxílio<br>E te ajude do alto, do monte de Sião",
      "Que de todos os teus sacrifícios se<br>recorde,<br>E os teus holocaustos aceite com agrado!<br>Atenda os desejos que tens no coração;<br>Plenamente ele cumpra as tuas esperanças!",
      "E agora estou certo de que Deus dará a<br>vitória,<br>Que o Senhor há de dar a vitória a seu<br>ungido;<br>Que haverá de atendê-lo do excelso<br>santuário,<br>Pela força e poder de sua mão vitoriosa."
    ],
    "hinario_numero": "132",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Marcela Buback"
  },
  {
    "id": "hinario-liturgico-bacabal-133",
    "name": "Com teu dedo vem tocar as minhas mãos.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=0VqAVivVM9o",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Com teu dedo vem tocar as minhas<br>mãos.<br>Coloca a tua mão no lado aberto<br>E não sejas um incrédulo, Tomé<br>Mas tenha fé, Aleluia!",
      "Dai graças ao Senhor, porque ele é bom!<br>Eterna é a sua misericórdia!<br>A casa de Israel agora o diga:<br>Eterna é a sua misericórdia!",
      "É melhor buscar refúgio no Senhor<br>Do que pôr no ser humano a esperança;<br>É melhor buscar refúgio no Senhor<br>Do que contar com os poderosos deste<br>mundo!",
      "O Senhor é minha força e o meu canto<br>E tornou-se para mim o Salvador.<br>Clamores de alegria e de vitória<br>Ressoem pelas tendas dos fiéis."
    ],
    "hinario_numero": "133"
  },
  {
    "id": "hinario-liturgico-bacabal-135",
    "name": "Cristo, quero ser instrumento",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=vE23Be1sMAg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cristo, quero ser instrumento<br>De tua paz e do teu infinito amor:<br>Onde houver ódio e rancor,<br>Que eu leve a concórdia, que eu leve o<br>amor!",
      "Onde há ofensa que dói,<br>Que eu leve o perdão.<br>Onde houver a discórdia,<br>Que eu leve a união e tua paz.",
      "Mesmo que haja um só coração<br>Que duvide do bem, do amor e do céu,<br>Quero com firmeza anunciar<br>A palavra que traz a clareza da fé!",
      "Onde houver erro, Senhor,<br>Que eu leve a verdade, fruto de tua luz!<br>Onde encontrar desespero,<br>Que eu leve a esperança do teu nome,<br>Jesus!"
    ],
    "hinario_numero": "135",
    "hinario_creditos": "Frei Fabreti"
  },
  {
    "id": "hinario-liturgico-bacabal-136",
    "name": "Destruí este templo, disse Cristo",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=34DnzUVn70E",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Destruí este templo, disse Cristo<br>E em três dias havereis de reerguê-lo.<br>Ele falava do templo do seu corpo<br>Ele falava do templo do seu corpo.",
      "Ó Senhor, de coração eu vos dou graças,<br>Porque ouvistes as palavras dos meus<br>lábios!<br>Perante os vossos anjos vou cantar-vos<br>E ante o vosso templo vou prostrar-me.",
      "Eu agradeço vosso amor, vossa verdade,<br>Porque fizestes muito mais que<br>prometestes;<br>Naquele dia em que gritei vós me escutastes<br>E aumentastes o vigor da minh'alma.",
      "Os reis de toda a terra hão de louvar-vos,<br>Quando ouvirem, ó Senhor, vossa<br>promessa.<br>Hão de cantar vossos caminhos e dirão:<br>\"Como a glória do Senhor é grandiosa!\""
    ],
    "hinario_numero": "136",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-137",
    "name": "Deus enviou aos vossos corações",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=AyYzfppRLpY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Deus enviou aos vossos corações<br>O Espírito de seu Filho, que clama:<br>Abá pai.",
      "Já não és escravo, mas filho.<br>E, se és filho, então também herdeiro por<br>Deus.",
      "Deus enviou seu Filho, nascido de uma<br>mulher<br>A fim de remir os que estavam sob a lei.",
      "Para que recebêssemos a sua adoção,<br>E nos tornássemos herdeiros dos céus."
    ],
    "hinario_numero": "137"
  },
  {
    "id": "hinario-liturgico-bacabal-138",
    "name": "Eis aquele de quem João dizia",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=wQcwxS3QhDk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eis aquele de quem João<br>Dizia:<br>Eu vi, e dou meu<br>Testemunho: Este é o Filho<br>De Deus, o Filho de Deus!",
      "Filhos de Deus, tributai ao<br>Senhor, tributai-lhe a glória e<br>Poder.<br>Dai-lhe a glória devida ao seu<br>Nome, adorai-o com santo<br>Ornamento!",
      "Eis a voz do Senhor sobre as<br>Águas, sua voz sobre as águas<br>Imensas!<br>Eis a voz do Senhor com poder!<br>Eis a voz do Senhor majestosa!",
      "Eis que a voz do Senhor<br>Quebra os cedros,  eis que a<br>Voz do Senhor lança raios,<br>Voz de Deus faz tremer o<br>Deserto,  faz tremer o<br>Deserto de cades.",
      "É o Senhor que domina os<br>Dilúvios,  o Senhor reinará<br>Para sempre.que o Senhor<br>Fortaleça o seu povo,  e<br>Abençoe com paz o seu povo!"
    ],
    "hinario_numero": "138",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-139",
    "name": "Em memória, em memória, em memória de mim.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=DR9cu3wdH0U",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Em memória, em memória, em<br>memória de mim. (bis)",
      "Em memória de ti, Jesus Cristo, filho do<br>Deus vivo. / palavra amorosa<br>Do Pai / pão para a vida do mundo /<br>evangelho da esperança segura.",
      "Em memória de ti, Jesus Cristo, filho do<br>Deus vivo. / da tua admirável encarnação, /<br>de tua paixão redentora / e gloriosa<br>ressurreição.",
      "Em memória de ti, Jesus Cristo, filho do<br>Deus vivo. / pastor das ovelhas, / Senhor da<br>Igreja, / meu Senhor e meu Deus."
    ],
    "hinario_numero": "139",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-140",
    "name": "Então da nuvem luminosa dizia uma voz",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=MMyL_QZpr5M",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Então da nuvem luminosa<br>Dizia uma voz<br>Este é meu filho amado<br>Escutem sempre o que ele diz",
      "Quão amável, ó Senhor, é a vossa casa<br>quanto eu amo, Senhor Deus do universo",
      "Minha alma desfalece de saudades e<br>anseia pelos átrios do Senhor",
      "Meu coração e minha carne rejubilam a<br>exultam alegria no Deus vivo",
      "Deus do universo, escutei minha oração<br>Inclinai, Deus de jacó, o vosso ouvido"
    ],
    "hinario_numero": "140"
  },
  {
    "id": "hinario-liturgico-bacabal-141",
    "name": "Então irei aos altares do Senhor",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=VByRLa9t09M",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Então irei aos<br>Altares do Senhor,<br>O Deus da minha<br>Alegria!<br>Salmo 42(43)",
      "– fazei justiça, meu Deus, e<br>Defendei-me<br>Contra a gente impiedosa;<br>– do homem perverso e<br>Mentiroso<br>Libertai-me, ó Senhor! R.<br>Salmo 42(43)",
      "– sois vós o meu Deus e meu<br>Refúgio:<br>Por que me afastais?<br>– por que ando tão triste e<br>Abatido<br>Pela opressão do inimigo? R.<br>Salmo 42(43)",
      "– enviai vossa luz, vossa<br>Verdade:<br>Elas serão o meu guia;<br>– que me levem ao vosso<br>Monte santo,<br>Até a vossa morada! R.<br>Salmo 42(43)",
      "– por que te entristeces, ó<br>Minh'alma,<br>A gemer no meu peito?<br>– espera em Deus! Louvarei<br>Novamente<br>O meu Deus Salvador! R.<br>Salmo 42(43)"
    ],
    "hinario_numero": "141",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-142",
    "name": "Estende a mão, toca o lugar dos cravos, não sejas incrédulo, mas fiel, Aleluia!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=A2jKSlLQCwY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Estende a mão, toca o lugar dos cravos, não<br>sejas incrédulo, mas fiel, Aleluia!"
    ],
    "hinario_numero": "142",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Marcela Buback"
  },
  {
    "id": "hinario-liturgico-bacabal-143",
    "name": "Estende a tua mão toca o lugar dos cravos",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=uMXUbfxFlLM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Estende a tua mão,<br>Toca o lugar dos cravos,<br>E não sejas incrédulo, mas fiel,<br>Aleluia, Aleluia!",
      "Dai graças ao Senhor porque ele é bom!<br>Eterna é a sua misericórdia!",
      "A casa de Israel agora o diga:<br>Eterna é a sua misericórdia!",
      "Os que temem o Senhor agora o digam:<br>Eterna é a sua misericórdia!",
      "Na minha angústia eu clamei pelo Senhor<br>E o Senhor me atendeu e libertou!",
      "É melhor buscar refúgio no Senhor,<br>Do que pôr no ser humano a esperança."
    ],
    "hinario_numero": "143"
  },
  {
    "id": "hinario-liturgico-bacabal-144",
    "name": "Eu quis comer esta ceia agora",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=tF0NRx4ZZBY",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=171",
    "letra_url": "",
    "content": [
      "Eu quis comer esta ceia<br>Agora<br>Pois vou morrer, já<br>Chegou minha hora",
      "Tomai, comei, é meu corpo e<br>Meu sangue que dou<br>Vivei no amor!<br>Eu vou preparar a ceia na<br>Casa do Pai (2x)",
      "Comei o pão, é meu corpo<br>Imolado<br>Por vós, perdão para todo<br>Pecado",
      "E vai nascer do meu<br>Sangue a esperança<br>O amor, a paz, uma nova<br>Aliança"
    ],
    "hinario_numero": "144",
    "hinario_creditos": "L.: Carlos Alberto Navarro; M.: Waldeci Farias"
  },
  {
    "id": "hinario-liturgico-bacabal-145",
    "name": "Eu sou a videira, meu pai é agricultor.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=7UPJR137t1E",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu sou a videira, meu pai é<br>agricultor.<br>Vós sois os ramos, permanecei no<br>meu amor!",
      "Para dar muito fruto: Permanecei no meu<br>amor!<br>Para dar amor puro: Permanecei no meu<br>amor!<br>Como ramos ao tronco: Permanecei em<br>mim!",
      "Para amar sem medidas: Permanecei no<br>meu amor!<br>Para dar vossas vidas: Permanecei no meu<br>amor!<br>Para ser meus amigos: Permanecei em<br>mim!",
      "Para ver o caminho: Permanecei no meu<br>amor!<br>Para ver a verdade: Permanecei no meu<br>amor!<br>Para ter sempre vida: Permanecei em mim!"
    ],
    "hinario_numero": "145",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-146",
    "name": "Eu sou o bom pastor, Aleluia. Eu conheço as minhas ovelhas",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=XuCxDQfn0jk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu sou o bom pastor, Aleluia.<br>Eu conheço as minhas ovelhas,<br>E elas me conhecem, Aleluia, Aleluia.",
      "O Senhor é o pastor que me conduz; não<br>me falta coisa alguma.<br>Pelos prados e campinas verdejantes ele<br>me leva a descansar.<br>Para as águas repousantes me encaminha,<br>e restaura as minhas forças.",
      "Ele me guia no caminho mais seguro,<br>pela honra do seu nome.<br>Mesmo que eu passe pelo vale tenebroso,<br>nenhum mal eu temerei;<br>Estais comigo com bastão e com cajado;<br>eles me dão a segurança!",
      "Preparais à minha frente uma mesa,<br>bem à vista do inimigo,<br>E com óleo vós ungis minha cabeça;  o<br>meu cálice transborda.",
      "Felicidade e todo bem hão de seguir-me<br>por toda a minha vida;<br>E, na casa do Senhor, habitarei  pelos<br>tempos infinitos."
    ],
    "hinario_numero": "146",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-147",
    "name": "Eu sou o cami-nho, a verdade e a vida!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=1yCRGrFutxI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu sou o cami-nho, a verdade e a<br>vida!<br>Eu sou o caminho, a verdade e a vida!",
      "Ninguém chegará ao Pai, se não por mim,<br>Porque eu sou o caminho.",
      "As palavras que eu proclamo não<br>São minhas,<br>São do Pai que habita em mim.",
      "Quem me ama guardará minha palavra,<br>Nele o Pai fará morada",
      "Em meu nome o Pai enviará o santo<br>Espírito,<br>Para vos lembrar de tu--do."
    ],
    "hinario_numero": "147"
  },
  {
    "id": "hinario-liturgico-bacabal-148",
    "name": "Eu sou o pão que vem do céu quem crer em mim, irá viver.",
    "artist": "Comunhão, Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=g8WD0ObDyl4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu sou o pão que vem do céu<br>Quem crer em mim, irá viver.",
      "Nós reconhecemos o Senhor,<br>Partindo o pão<br>Mistério de amor, a nossa<br>Refeição.",
      "O Senhor Jesus no sacramento<br>Nos deixou<br>Memorial da cruz: Morte e<br>Ressurreição.",
      "Tão grande mistério<br>Adoramos, neste altar<br>Que nossa fé sustente o nosso<br>Caminhar.",
      "Ao povo de Deus, lá no<br>Deserto, sem pão, sem lar<br>Deus fez cair do céu comida<br>Salutar.",
      "Todos se assentaram, todos<br>Comeram, até fartar<br>Glória e louvor a Deus, que vem<br>Nos saciar.",
      "Corpo do Senhor é o pão que<br>Temos no altar<br>E o vinho consagrado é o<br>Sangue Redentor."
    ],
    "hinario_numero": "148",
    "hinario_creditos": "Pe. José Cândido da Silva"
  },
  {
    "id": "hinario-liturgico-bacabal-149",
    "name": "Eu vos chamo, ó Senhor, porque me ouvis. Inclinai o vosso ouvido e escutai-me!",
    "artist": "Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu vos chamo, ó Senhor, porque me<br>ouvis. Inclinai o vosso ouvido e<br>escutai-me!",
      "Não te irrites com as obras dos malvados,<br>nem invejes as pessoas desonestas.",
      "Confia no Senhor e faze o bem, e sobre a<br>terra habitarás em segurança.",
      "Coloca no Senhor tua alegria, e ele dará o<br>que pedir teu coração.",
      "Deixa aos cuidados do Senhor o teu<br>destino; confia nele, e com certeza ele agirá.",
      "Fará brilhar tua inocência como a luz, e o<br>teu direito, como o sol do meio-dia.",
      "Os poucos bens do homem justo valem<br>mais do que a fortuna fabulosa dos iníquos.",
      "O Senhor cuida da vida dos honestos, e<br>sua herança permanece eternamente.",
      "É o Senhor quem firma os passos dos<br>mortais e dirige o caminhar dos que lhe<br>agradam.",
      "Mesmo se caem, não irão ficar<br>prostrados, pois é o Senhor quem os<br>sustenta pela mão.",
      "Nunca vi um homem justo abandonado,<br>nem seus filhos mendigando o próprio pão.",
      "A salvação dos piedosos vem de Deus; ele<br>os protege nos momentos de aflição."
    ],
    "hinario_numero": "149"
  },
  {
    "id": "hinario-liturgico-bacabal-150",
    "name": "Eu vos digo que a viúva ao doar de sua pobreza",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=Cei_rPMGOcI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu vos digo que a viúva,<br>Ao doar de sua pobreza,<br>Deu quanto possuía,<br>Doou todo o seu sustento.",
      "É feliz todo homem que busca<br>Seu auxílio no Deus de jacó,<br>E que põe no Senhor a esperança;<br>O Senhor ama aquele que é justo.",
      "É o Senhor quem protege o estrangeiro,<br>Quem ampara a viúva e o órfão,<br>Mas confunde os caminhos dos maus.<br>O Senhor reinará para sempre!",
      "O Senhor é fiel para sempre,<br>Faz justiça aos que são oprimidos;<br>Ele dá alimento aos famintos,<br>É o Senhor quem liberta os cativos.",
      "O Senhor abre os olhos aos cegos,<br>O Senhor faz erguer-se o caído,<br>Bendirei ao Senhor toda a vida.<br>Cantarei ao meu Deus sem cessar!"
    ],
    "hinario_numero": "150",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-151",
    "name": "Feliz o homem que ama o Senhor e segue seu mandamento.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=ec4c_HZ9pkU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Feliz o homem que ama o Senhor e<br>segue seu mandamento.<br>O seu coração é repleto de amor,<br>Deus mesmo é seu alimento.",
      "Feliz o que anda na lei do Senhor e segue<br>o caminho que Deus lhe indicou: Terá<br>recompensa no reino do céu, porque muito<br>amou.",
      "Feliz quem se alegra em servir o irmão,<br>segundo os preceitos que Deus lhe ensinou:<br>Verá maravilhas de Deus, o Senhor, porque<br>muito amou.",
      "Feliz quem confia na força do bem,<br>seguindo os caminhos da paz e o perdão:<br>Será acolhido nos braços do Pai, porque<br>muito amou.",
      "Feliz quem dá graças de bom coração e<br>estende sua mão ao sem voz e nem vez:<br>Terá no banquete um lugar para si, porque<br>muito amou."
    ],
    "hinario_numero": "151",
    "hinario_creditos": "Frei Fabreti"
  },
  {
    "id": "hinario-liturgico-bacabal-152",
    "name": "Grande eu proclamo, és meu Deus, sempre irei te",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=5dITpcPZEnk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Grande eu proclamo, és<br>Meu Deus, sempre irei te<br>Louvar<br>Teu nome eu vou bendizer,<br>Todo dia eu vou cantar!",
      "O Senhor é grande e<br>Louvável, sem medida é sua<br>Grandeza<br>Gerações de uma para<br>Outra anunciem as tuas<br>Proezas",
      "Tua fama é glória e<br>Esplendor maravilhas<br>De ti vou cantar<br>Teu poder é terrível,<br>Dirão, tua grandeza eu<br>Vou celebrar.",
      "Vão lembrar tua imensa<br>Bondade, tua justiça<br>Irão proclamar<br>O Senhor, ele é só<br>Compaixão, lento a irar-<br>Se, só sabe amar."
    ],
    "hinario_numero": "152",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-153",
    "name": "Jerusalém, cidade bem edificada",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=9PVoPz9aEEI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Jerusalém, cidade bem edificada<br>Num conjunto harmonioso;<br>Para lá sobem as tribos de Israel,<br>As tribos do Senhor.",
      "Que alegria, quando ouvi que me<br>disseram:<br>'Vamos à casa do senhor!'<br>E agora nossos pés já se detêm,<br>Jerusalém, em tuas portas.",
      "Para louvar, segundo a lei de Israel,<br>O nome do Senhor.<br>5 a sede da justiça lá está<br>E o trono de Davi.",
      "Rogai que viva em paz Jerusalém,<br>E em segurança os que te amam!<br>Que a paz habite dentro de teus muros,<br>Tranquilidade em teus palácios!",
      "Por amor a meus irmãos e meus amigos,<br>Peço: 'A paz esteja em ti!'<br>9 pelo amor que tenho à casa do Senhor,<br>Eu te desejo todo bem!"
    ],
    "hinario_numero": "153",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-154",
    "name": "Jerusalém, povo de Deus, Igreja santa,levanta e vai, sobre as montanhas, ergue o olhar:lá no oriente desponta o sol da alegria,que vem de Deus, aos filhos teus: Eis o teu dia!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=jfTtMA-Z0ug",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Jerusalém, povo de Deus, Igreja<br>santa,levanta e vai, sobre as<br>montanhas, ergue o olhar:lá no<br>oriente desponta o sol da alegria,que<br>vem de Deus, aos filhos teus: Eis o<br>teu dia!",
      "Louva, Jerusalém, louva o Senhor teu<br>deus:tuas portas reforçou e os teus<br>abençoou,te cumulou de paz. E o pão do<br>céu te traz.",
      "Sua palavra envia, corre veloz sua voz.da<br>névoa desce o véu, unindo a terra e o céu;as<br>nuvens se desmancham, o vento sopra e<br>avança.",
      "Ao povo revelou palavras de amor.a sua<br>lei nos deu e o mandamento seu;com<br>ninguém fez assim; amou até o fim.",
      "A virgem, mãe será, um filho à luz<br>dará,seu nome, Emanuel: ”Conosco Deus”<br>do céu;o mal desprezará, o bem escolherá."
    ],
    "hinario_numero": "154",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-155",
    "name": "José, filho de Davi, não receies",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=floo-hUDcV8",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "José, filho de Davi, não receies<br>Receber tua esposa Maria,<br>Pois o Filho que ela gerou<br>É fruto do Espírito Santo.",
      "1 feliz o homem que respeita o Senhor<br>E que ama com carinho a sua lei!",
      "2 sua descendência será forte sobre a<br>terra,  abençoada a geração dos homens<br>retos!",
      "3 haverá glória e riqueza em sua casa,  e<br>permanece para sempre o bem que fez.",
      "4 ele é correto, generoso e compassivo,<br>como luz brilha nas trevas para os justos.",
      "5 feliz o homem caridoso e prestativo,<br>que resolve seus negócios com justiça.",
      "6 porque jamais vacilará o homem reto,<br>sua lembrança permanece eternamente!",
      "7 ele não teme receber notícias más:<br>confiando em Deus, seu coração está<br>seguro.",
      "8 seu coração está tranquilo e nada teme,<br>e confusos há de ver seus inimigos."
    ],
    "hinario_numero": "155"
  },
  {
    "id": "hinario-liturgico-bacabal-156",
    "name": "Lembrai-vos da promessa ao vosso servo",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=7PtViMG1tVc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Lembrai-vos da promessa ao vosso<br>servo<br>Pela qual me cumulastes de<br>esperança.<br>O que me anima na aflição é a<br>certeza:<br>Vossa palavra me dá a vida, ó Senhor.",
      "Feliz o homem sem pecado em seu<br>caminho,<br>Que na lei do Senhor Deus vai progredindo!<br>Feliz o homem que observa seus preceitos<br>E de todo o coração procura a Deus.",
      "A minha alma está prostrada na poeira,<br>Vossa palavra me devolva a minha vida.<br>A minha alma chora e geme de tristeza,<br>Vossa palavra me console e reanime.",
      "Senhor, que desça sobre mim a vossa<br>graça<br>E a vossa salvação que prometestes!<br>Vossos fieis hão de me ver com alegria,<br>Pois, nas palavras que dissestes, esperei.",
      "Vosso amor seja um consolo para mim,<br>Conforme a vosso servo prometestes.<br>Vós sois meu protetor e meu escudo,<br>Vossa palavra é para mim a esperança."
    ],
    "hinario_numero": "156",
    "hinario_creditos": "M.: Fr. Wanderson Luiz Freitas, O.Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-157",
    "name": "Levanta-te, Jerusalém, põe-te no alto e vê: Vem a ti a alegria do teu Deus!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=n2jRvTSsILI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Levanta-te, Jerusalém, põe-te no alto<br>e vê: Vem a ti a alegria do teu Deus!",
      "Glorifica o Senhor, Jerusalém!<br>Ó Sião, canta louvores ao teu Deus!<br>Pois reforçou com segurança as tuas portas,<br>E os teus filhos em teu seio abençoou; r.<br>Baruc 5,5;4,36 | Sl 147(147B)",
      "A paz em teus limites garantiu<br>E te dá como alimento a flor do trigo.<br>Ele envia suas ordens para a terra,<br>E a palavra que ele diz corre veloz; r.<br>Baruc 5,5;4,36 | Sl 147(147B)",
      "Como de pão lança as migalhas do<br>granizo,<br>A seu frio as águas ficam congeladas.<br>Ele envia sua palavra e as derrete,<br>Sopra o vento e de novo as águas correm.<br>Baruc 5,5;4,36 | Sl 147(147B)",
      "Anuncia a jacó sua palavra,<br>Seus preceitos e suas leis a Israel.<br>Nenhum povo recebeu tanto carinho,<br>A nenhum outro revelou os seus preceitos<br>Baruc 5,5;4,36 | Sl 147(147B)"
    ],
    "hinario_numero": "157",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-158",
    "name": "Mostrai serena a vossa face ao vosso",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=BWOL6xz0PZs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Mostrai serena a<br>Vossa face ao vosso<br>Servo, e salvai-me pela<br>Vossa compaixão. Não<br>Serei confudido,<br>Senhor, porque eu vos<br>Invoquei<br>Vinde, exultemos de<br>Alegria no Senhor,<br>Aclamemos o rochedo<br>Que nos salva! Ao seu<br>Encontro caminhemos<br>Com louvores, e com<br>Cantos de alegria o<br>Celebremos!"
    ],
    "hinario_numero": "158",
    "hinario_creditos": "M.: Virgílio Solli (Mosteiro de São Bento - Vinhedo)"
  },
  {
    "id": "hinario-liturgico-bacabal-159",
    "name": "Mulher, ninguém te condenou? Ninguém, Senhor, me condenou",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=loeCRNwUF5U",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Mulher, ninguém te condenou?<br>Ninguém, Senhor, me condenou<br>Pois eu também não te condeno<br>Vai em paz, não peques mais!",
      "O Senhor é o pastor que me conduz<br>Não me falta coisa alguma<br>Pelos prados e campinas verdejantes<br>Ele me leva a descansar",
      "Para as águas repousantes me encaminha<br>E restaura as minhas forças<br>Ele me guia no caminho mais seguro<br>Pela honra de seu nome",
      "Mesmo que eu passe pelo vale tenebroso<br>Nenhum mal eu temerei<br>Estais comigo com bastão e com cajado<br>Eles me dão a segurança!"
    ],
    "hinario_numero": "159",
    "hinario_creditos": "M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-160",
    "name": "Na Galileia vereis Jesus, como ele vos havia dito, Aleluia",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=ev-58_qawdU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Na Galileia vereis Jesus, como ele vos<br>havia dito, Aleluia.",
      "Guardai-me, ó Deus, porque em vós me<br>refugio!<br>Digo ao Senhor: “Somente vós sois meu<br>Senhor:<br>Nenhum bem eu posso achar fora de vós!”",
      "Deus me inspirou uma admirável afeição<br>Pelos santos que habitam sua terra.",
      "Multiplicam, no entanto, suas dores<br>Os que correm para os deuses estrangeiros;",
      "Seus sacrifícios sanguinários não<br>partilho,<br>Nem seus nomes passarão pelos meus<br>lábios.",
      "Ó Senhor, sois minha herança e minha<br>taça,<br>Meu destino está seguro em vossas mãos!",
      "Foi demarcada para mim a melhor terra,<br>E eu exulto de alegria em minha herança!",
      "Eu bendigo o Senhor, que me aconselha,<br>E até de noite me adverte o coração.",
      "Tenho sempre o Senhor ante meus olhos,<br>Pois se o tenho a meu lado não vacilo.",
      "Eis por que meu coração está em festa,<br>Minha alma rejubila de alegria,<br>E até meu corpo no repouso está tranquilo;",
      "Pois não haveis de me deixar entregue à<br>morte,<br>Nem vosso amigo conhecer a corrupção.",
      "Vós me ensinais vosso caminho para a<br>vida;<br>Junto a vós, felicidade sem limites,<br>Delícia eterna e alegria ao vosso lado!"
    ],
    "hinario_numero": "160",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-161",
    "name": "Não conteis a mais ninguém a visão que vós tivestes, enquanto o Filho do homem não tiver ressuscitado!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=dWdFahT5f78",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Não conteis a mais ninguém a visão<br>que vós tivestes, enquanto o Filho do<br>homem não tiver ressuscitado! (2x)",
      "Transborda um poema do meu coração;<br>vou cantar-vos, ó Rei, esta minha canção;<br>minha língua é qual pena de um ágil<br>escriba.",
      "Sois tão belo, o mais belo entre os filhos<br>dos homens!  vossos lábios espalham a<br>graça, o encanto,  porque Deus, para<br>sempre, vos deu sua bênção.",
      "Levai vossa espada de glória no flanco,<br>saí para a luta no carro de guerra  em<br>defesa da fé, da justiça e verdade;",
      "Vossa mão vos ensine valentes proezas,<br>vossas flechas agudas abatam os povos  e<br>firam no seu coração o inimigo!",
      "Vosso trono, ó Deus, é eterno, é sem fim;<br>vosso cetro real é sinal de justiça:  vós<br>amais a justiça e odiais a maldade."
    ],
    "hinario_numero": "161",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-162",
    "name": "Nem só de pão a gente vive, somente de comer, mas das palavras todas que saem da boca de Deus.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=uHLffng20fg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Nem só de pão a gente vive, somente de<br>comer, mas das palavras todas que saem da<br>boca de Deus.<br>Quem habita ao abrigo do Altíssimo e vive à<br>sombra do Senhor onipotente, diz ao<br>Senhor: \"Sois meu refúgio e proteção, sois o<br>meu Deus, no qual confio inteiramente\".",
      "Nem só de pão a gente vive, somente de<br>comer, mas das palavras todas que saem da<br>boca de Deus.<br>Do caçador e do seu laço ele te livra. Ele te<br>salva da palavra que destrói. Com suas asas<br>haverá de proteger-te, com seu escudo e<br>suas armas, defender-te.",
      "Nem só de pão a gente vive, somente de<br>comer, mas das palavras todas que saem da<br>boca de Deus.",
      "Não temerás terror algum durante a<br>noite, nem a flecha disparada em pleno dia;<br>nem a peste que caminha pelo escuro nem a<br>desgraça que devasta ao meio dia."
    ],
    "hinario_numero": "162",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-163",
    "name": "No presépio, pequenino Deus é hoje nosso irmão",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=w5CHNHqedEc",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=157",
    "letra_url": "",
    "content": [
      "No presépio, pequenino,<br>Deus é hoje nosso irmão<br>E nos dá seu corpo e sangue nesta<br>santa comunhão.",
      "Para os homens que erravam nas trevas<br>Lá do céu resplandece uma luz,<br>Hoje Deus visitou nossa terra<br>E nos deu o seu Filho Jesus.",
      "Duma flor germinada na terra,<br>Fecundada por sopro de Deus,<br>Hoje um novo começo desponta,<br>E se abraçam a terra e os céus.",
      "Boas novas de grande alegria<br>Mensageiros do céu vem cantar,<br>E aos pastores um anjo anuncia:<br>Deus nasceu em Belém de judá.",
      "Para nós hoje nasce um menino,<br>Do seu povo ele é Salvador.<br>Glória a Deus no mais alto dos céus,<br>Paz aos homens aos quais tanto amou."
    ],
    "hinario_numero": "163",
    "hinario_creditos": "L.: Maria de Fátima de Oliveira; M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-164",
    "name": "Nós vimos a sua estrela",
    "artist": "Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Nós vimos a sua estrela no oriente, e<br>viemos com presentes adorar o<br>Senhor, adorar o Senhor!",
      "Dai ao Rei vossos poderes, Senhor Deus,<br>Vossa justiça ao descendente da realeza",
      "Com justiça ele governe o vosso povo,<br>Com equidade ele julgue os vossos pobre",
      "Das montanhas venha a paz a todo o<br>povo, e desça das colinas a justiça",
      "Nos seus dias a justiça florirá<br>E grande paz, até que a lua perca o brilho."
    ],
    "hinario_numero": "164"
  },
  {
    "id": "hinario-liturgico-bacabal-165",
    "name": "O céu e a terra passarão, diz o Senhor",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=iopARUIZTS4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O céu e a terra passarão, diz o<br>Senhor;<br>Porém jamais minhas palavras<br>passarão!<br>Porém jamais minhas palavras<br>passarão!",
      "A lei do Senhor Deus é perfeita,<br>Conforto para alma!<br>O testemunho do Senhor é fiel,<br>Sabedoria dos humildes.",
      "Os preceitos do Senhor são precisos,<br>Alegria ao coração.<br>O mandamento do Senhor é brilhante,<br>Para os olhos é uma luz.",
      "É puro o temor do Senhor,<br>Imutável para sempre.<br>Os julgamentos do Senhor são corretos<br>E justos igualmente.",
      "Mais desejáveis do que o ouro são eles,<br>Do que o ouro refinado<br>Suas palavras são mais doces que o mel,<br>Que o mel que sai dos favos."
    ],
    "hinario_numero": "165",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-166",
    "name": "O Cristo, nossa páscoa, foi imolado",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=-6Wxl8i_IdU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Cristo, nossa páscoa, foi imolado;<br>Celebremos a festa com pão sem<br>fermento,<br>Com o pão da retidão e da verdade,<br>Aleluia, Aleluia, Aleluia!",
      "Dai graças ao Senhor, porque ele é bom!<br>“Eterna é a sua misericórdia!”<br>A casa de Israel agora o diga:<br>“Eterna é a sua misericórdia.”",
      "Na minha angústia eu clamei pelo<br>Senhor,<br>E o Senhor me atendeu e libertou!<br>É melhor buscar refúgio no Senhor,<br>Do que pôr no ser humano a esperança.",
      "Povos pagãos me rodearam todos eles,<br>Mas em nome do Senhor os derrotei;<br>De todo lado todos eles me cercaram,<br>Mas em nome do Senhor os derrotei.",
      "“Clamores de alegria e de vitória<br>Ressoem pelas tendas dos fiéis.<br>A mão direita do Senhor fez maravilhas,<br>A mão direita do Senhor me levantou!”",
      "Não morrerei, mas, ao contrário, viverei<br>Para cantar as grandes obras do Senhor!<br>O Senhor severamente me provou,<br>Mas não me abandonou às mãos da morte.",
      "A pedra que os pedreiros rejeitaram,<br>Tornou-se agora a pedra angular.<br>Pelo Senhor é que foi feito tudo isto:<br>Que maravilhas ele fez aos nossos olhos!",
      "Este é o dia que o Senhor fez para nós,<br>Alegremo-nos e nele exultemos!”<br>Dai graças ao Senhor, porque ele é bom!<br>“Eterna é a sua misericórdia!”"
    ],
    "hinario_numero": "166",
    "hinario_creditos": "M.: Gílson Celerino"
  },
  {
    "id": "hinario-liturgico-bacabal-167",
    "name": "O dono arrendará sua vinha para",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=NhBJU3jRb64",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O dono arrendará sua vinha para<br>Outros, /:que a seu tempo lhe<br>Entreguem os frutos merecidos.:/",
      "Ó pastor de Israel, prestai<br>Ouvidos,  vós que a José<br>Apascentais qual um rebanho. Vós que<br>sobre os querubins vos<br>Assentais,  aparecei cheio de glória e<br>esplendor!",
      "Despertai vosso poder, ó nosso Deus,  e<br>vinde logo nos trazer a<br>Salvação! Convertei-nos, ó Senhor Deus do<br>universo. Se voltardes para<br>Nós, seremos salvos!",
      "Voltai-vos para nós, Deus do universo,<br>olhai dos altos céus e observai! Visitai a<br>vossa vinha e protegei-a!<br>Se voltardes para nós,<br>Seremos salvos!",
      "Pousai a mão por sobre o vosso<br>protegido,  o Filho do homem que<br>escolhestes para vós! E nunca mais<br>Vos deixaremos, Senhor Deus!<br>Dai-nos vida, e louvaremos vosso nome!"
    ],
    "hinario_numero": "167"
  },
  {
    "id": "hinario-liturgico-bacabal-168",
    "name": "Ó Pai, se este cálice não pode passar sem que eu o beba, faça-se a tua vontade, a tua vontade!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=bqn9r81-Rfk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó Pai, se este cálice não pode passar<br>sem que eu o beba, faça-se a tua<br>vontade, a tua vontade!",
      "Guardei a minha fé, mesmo dizendo: ‘É<br>demais o sofrimento em minha vida’<br>Confiei, quando dizia na aflição<br>‘Todo homem é mentiroso! Todo homem!",
      "Que poderei retribuir ao Senhor Deus,<br>portudo aquilo que ele fez em meu<br>favor?elevo o cálice da minha salvação,<br>invocando o nome santo do Senhor.",
      "É sentida por demais por demais pelo<br>Senhor, a morte dos seus santos, seus<br>amigos. Eis que sou o vosso servo, ó<br>Senhor, vosso servo que nasceu de vossa<br>serva"
    ],
    "hinario_numero": "168",
    "hinario_creditos": "L.: Antífona de Comunhão do Domingo de Ramos (Mt 26, 42) [refrão; M.: Marcelo Oliveira"
  },
  {
    "id": "hinario-liturgico-bacabal-169",
    "name": "O que medita dia e noite na lei do Senhor",
    "artist": "Comunhão, Entrada, Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=Nsw0df3eExU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O que medita dia e noite na lei do<br>Senhor<br>Dará seu fruto no devido tempo!",
      "Feliz é todo aquele que não anda<br>Conforme os conselhos dos perversos;<br>Que não entra no caminho dos malvados,<br>Nem junto aos zombadores vai sentar-se;",
      "Mas encontra seu prazer na lei de Deus<br>E a medita, dia e noite, sem cessar.<br>Eis que ele é semelhante a uma árvore<br>Que à beira da torrente está plantada; r.",
      "Ela sempre dá seus frutos a seu tempo,<br>E jamais as suas folhas vão murchar.<br>Mas bem outra é a sorte dos perversos.<br>Ao contrário, são iguais à palha seca!",
      "O que medita dia e noite na lei do<br>Senhor<br>Dará seu fruto no devido tempo!",
      "Por isso os ímpios não resistem no juízo<br>Nem os perversos, na assembléia dos fiéis.<br>Pois Deus vigia o caminho dos eleitos,<br>Mas a estrada dos malvados leva à morte.",
      "O que medita dia e noite na lei do<br>Senhor<br>Dará seu fruto no devido tempo!"
    ],
    "hinario_numero": "169",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-170",
    "name": "O Senhor é minha luz; minha luz e salvação!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=gsOp6VBH2b8",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor é minha luz; minha luz e<br>salvação!",
      "1 o Senhor é minha luz e salvação;<br>De quem eu terei medo?<br>O Senhor é a proteção da minha vida;<br>Perante quem eu tremerei?",
      "O Senhor é minha luz; minha luz e<br>salvação!",
      "2 quando avançam os malvados contra<br>mim,<br>Querendo devorar-me,<br>São eles, inimigos e opressores,<br>Que tropeçam e sucumbem.",
      "O Senhor é minha luz; minha luz e<br>salvação!",
      "3 se os inimigos se acamparem contra<br>mim,<br>Não temerá meu coração;<br>Se contra mim uma batalha estourar,<br>Mesmo assim confiarei.",
      "O Senhor é minha luz; minha luz e<br>salvação!",
      "4 ao Senhor eu peço apenas uma coisa,<br>E é só isto que eu desejo:<br>Habitar no santuário do Senhor<br>Por toda a minha vida; r.",
      "13 sei que a bondade do Senhor eu hei de<br>ver<br>Na terra dos viventes.<br>14 espera no Senhor e tem coragem, espera<br>no Senhor!",
      "O Senhor é minha luz; minha luz e<br>salvação!"
    ],
    "hinario_numero": "170",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-171",
    "name": "O Senhor em seu trono reina para sempre.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=S3HXoENsVHo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor em seu trono reina para<br>sempre.<br>O Senhor abençoa o seu povo na paz.",
      "Filhos de Deus, tributai ao Senhor,<br>Tributai-lhe a glória e o poder!<br>Dai-lhe a glória devida ao seu nome;<br>Adorai-o com santo ornamento!",
      "Eis a voz do Senhor sobre as águas,<br>Sua voz sobre as águas imensas!<br>Eis a voz do Senhor com poder!<br>Eis a voz do Senhor majestosa,<br>Sua voz no trovão reboando!",
      "Eis que a voz do Senhor quebra os cedros,<br>O Senhor quebra os cedros do líbano.<br>Eis que a voz do Senhor lança raios,<br>Voz de Deus faz tremer o deserto,<br>Faz tremer o deserto de cades."
    ],
    "hinario_numero": "171",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Marcela Buback"
  },
  {
    "id": "hinario-liturgico-bacabal-172",
    "name": "O Senhor Jesus ungiu os meus olhos.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=PhIZf4MH4AU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor é minha luz e salvação<br>De quem pois eu terei medo?<br>O Senhor é a proteção da minha vida;<br>Perante quem eu temerei?",
      "O Senhor Jesus ungiu os meus olhos.<br>Fui, lavei-me, agora posso ver.",
      "Ao Senhor eu peço apenas uma coisa,<br>E é só isto que eu desejo<br>Habitar no santuário do Senhor<br>Por toda a minha vida;",
      "Um abrigo me dará sob o seu teto<br>Nos dias da desgraça me abriga<br>No interior de sua tenda há de esconder-me<br>E proteger-me sobre a rocha;",
      "Ofertarei um sacrifício de alegria<br>No templo do Senhor me alegrarei<br>Cantarei salmos ao Senhor ao som da<br>harpa,<br>Hinos de louvor entoarei.",
      "Não afasteis em vossa ira o vosso servo,<br>Sois vós o meu auxílio!<br>Não me esqueçais nem me deixeis<br>abandonado,<br>Ó meu Deus e Salvador!"
    ],
    "hinario_numero": "172",
    "hinario_creditos": "M.: Marco Frisina (\"Alzerò I Miei Occhi\")"
  },
  {
    "id": "hinario-liturgico-bacabal-173",
    "name": "O Senhor subiu ao céu Aleluia, Aleluia!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=GPczpTn-haE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor subiu ao céu,<br>Aleluia, Aleluia!<br>O Senhor subiu ao céu,<br>Aleluia, Aleluia!",
      "Levanta-se Deus, cadê os inimigos?<br>Na sua presença perecem os iníquos!<br>São como fumaça que desaparece,<br>São cera no fogo, que logo derrete!",
      "Dos órfãos é pai, das viúvas juiz,<br>Em sua morada só ele é quem diz:<br>Quem estava sozinho, família encontrou;<br>quem estava oprimido, sua mão libertou!",
      "À frente do povo saíste, ó Deus,<br>Os céus gotejaram, a terra tremeu:<br>Na sua presença se abala o sinai,<br>É Deus que avança, que avança e vai!",
      "Uma chuva abundante do céu derramaste<br>E a tua herança exausta saciaste;<br>Fizeste em tua paz viver teu rebanho<br>E os necessitados tiveram seu ganho.",
      "Falou sua palavra, saem os portadores,<br>Debandam os reis e fartam-se os pobres!<br>Imenso é o poder de nosso Senhor,<br>Subindo às alturas, cativos levou.",
      "Bendito tu sejas, Senhor, todo dia,<br>Tu és quem nos salva, quem nos alivia;<br>És tu nosso Deus, o libertador!<br>Quem livra da morte, só mesmo o Senhor!"
    ],
    "hinario_numero": "173"
  },
  {
    "id": "hinario-liturgico-bacabal-174",
    "name": "O Verbo se fez carne, e vimos a sua glória",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=B3kdTEmXbgY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Verbo se fez carne, e<br>Vimos a sua glória<br>O Verbo se fez carne, e<br>Vimos a sua glória",
      "Salmo 109<br>–1 palavra do Senhor ao meu<br>Senhor:<br>'Assenta-te ao meu lado direito<br>– até que eu ponha os inimigos<br>Teus<br>Como escabelo por debaixo de<br>Teus pés!'",
      "2 o Senhor estenderá desde<br>Sião<br>Vosso cetro de poder, pois<br>Ele diz:<br>'Domina com vigor teus<br>Inimigos;",
      "Tu és príncipe desde o dia<br>Em que nasceste;<br>Na glória e esplendor da<br>Santidade,<br>Como o orvalho, antes da<br>Aurora, eu te gerei!'",
      "Jurou o Senhor e manterá<br>Sua palavra:<br>'Tu és sacerdote<br>Eternamente,<br>Segundo a ordem do Rei<br>Melquisedec!'",
      "À vossa destra está o Senhor, ele<br>Vos diz:<br>'No dia da ira esmagarás os reis<br>Da terra!<br>–7 beberás água corrente no<br>Caminho,<br>Por isso seguirás de fronte<br>Erguida!'"
    ],
    "hinario_numero": "174",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-175",
    "name": "Os vossos mandamentos vós nos destes",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=0D6aJ1RlTUs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Os vossos mandamentos vós nos<br>destes<br>Para serem fielmente observados.<br>Oxalá seja bem firme a minha vida<br>Em cumprir vossa vontade e vossa<br>lei!",
      "Feliz o homem sem pecado em seu<br>caminho,<br>Que na lei do Senhor Deus vai progredindo!<br>Feliz o homem que observa seus preceitos<br>E de todo o coração procura a Deus.",
      "Que não pratica a maldade em sua vida<br>Mas vai andando nos caminhos do Senhor.<br>Quero guardar vossa vontade e vossa lei;<br>Senhor, não me deixeis desamparado!",
      "Como um jovem poderá ter vida pura?<br>Observando, ó Senhor, vossa palavra.",
      "Eu vos narrei a minha sorte e me<br>atendestes,<br>Ensinai-me, ó Senhor, vossa vontade!",
      "Fico pensando, ó Senhor, nos meus<br>caminhos;<br>Escolhi por vossa lei guiar meus passos.<br>Eu me apresso sem perder um só instante<br>Em praticar todos os vossos mandamentos.",
      "Libertai-me da opressão e da calúnia,<br>Para que eu possa observar vossos<br>preceitos.<br>Serei fiel à vossa lei, vossa aliança;<br>Os meus caminhos estão todos ante vós."
    ],
    "hinario_numero": "175",
    "hinario_creditos": "Hinário Litúrgico da CNBB · M.: Fr. Wanderson Luiz Freitas, O.Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-176",
    "name": "Ouço uma voz lá no deserto a gritar",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=Bc344S5zWWU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ouço uma voz lá no deserto a gritar:<br>Uma estrada preparai para o Senhor.<br>Endireitai os seus caminhos pois ele<br>vem<br>E logo mais avistareis o Salvador!",
      "Louva, Jerusalém, louva o Senhor teu<br>Deus:<br>Tuas portas reforçou e os teus abençoou.<br>Te cumulou de paz e o pão do céu te traz.",
      "Sua palavra, envia, corre veloz sua voz.<br>Da névoa desce o véu, unindo a terra e o<br>céu.<br>As nuvens se desmancham, o vento sopra e<br>avança.",
      "Ao povo revelou palavras de amor.<br>A sua lei nos deu e o mandamento seu.<br>Com ninguém fez assim, amou até o fim."
    ],
    "hinario_numero": "176",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-177",
    "name": "Para mim só há um bem: É estar com Deus",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=rFmD0JfxXcQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Para mim só há um bem: É estar com<br>Deus,<br>É colocar o meu refúgio no Senhor.",
      "Como Deus é tão bondoso para os justos,<br>Para aqueles que têm puro o coração.<br>Mas por pouco os meus pés não<br>resvalaram,<br>E quase escorregaram os meus passos.",
      "Mas agora estarei sempre convosco,<br>Porque vós me segurastes pela mão;<br>Vosso conselho vai guiar-me e conduzir-me<br>Para levar-me finalmente à vossa glória.",
      "Para mim, o que há no céu fora de vós?<br>Se estou convosco, nada mais me atrai na<br>terra!<br>Deus é o apoio e o fundamento da<br>minh'alma,<br>É minha parte e minha herança para<br>sempre!"
    ],
    "hinario_numero": "177",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Frei Wanderson Luiz Freitas, O. Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-178",
    "name": "Pelo sinal da santa cruz livrai-nos, Deus, nosso Senhor, de nossos inimigos, de nossos inimigos.",
    "artist": "Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Pelo sinal da santa cruz livrai-nos,<br>Deus, nosso Senhor, de nossos<br>inimigos, de nossos inimigos.",
      "Eu vos amo, ó Senhor! Sois minha força,<br>minha rocha, meu refúgio e Salvador!",
      "Pelo sinal da santa cruz livrai-nos,<br>Deus, nosso Senhor, de nossos<br>inimigos, de nossos inimigos.",
      "Ó meu Deus, sois o rochedo que me<br>abriga, minha força e poderosa salvação.",
      "Pelo sinal da santa cruz livrai-nos,<br>Deus, nosso Senhor, de nossos<br>inimigos, de nossos inimigos.",
      "Invocarei o meu Senhor: A ele a glória!<br>e dos meus perseguidores serei salvo!",
      "Libertou-me do inimigo poderoso e de<br>rivais muito mais fortes do que eu.",
      "Persegui meus inimigos e alcancei-os,<br>não voltei sem os haver exterminado."
    ],
    "hinario_numero": "178"
  },
  {
    "id": "hinario-liturgico-bacabal-179",
    "name": "Pelos prados e campinas",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=XRf24IM-nII",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=198",
    "letra_url": "",
    "content": [
      "Pelos prados e campinas verdejantes eu<br>vou<br>É o Senhor que me leva a descansar<br>Junto às fontes de águas puras repousantes<br>eu vou<br>Minhas forças o Senhor vai animar",
      "Tu és, Senhor, o meu pastor<br>Por isso nada em minha vida faltará!",
      "Nos caminhos mais seguros junto d'ele eu<br>vou<br>E pra sempre o seu nome eu honrarei<br>Se eu encontro mil abismos nos caminhos<br>eu vou<br>Segurança sempre tenho em suas mãos",
      "Ao banquete em sua casa muito alegre eu<br>vou<br>Um lugar em sua mesa me preparou<br>Ele unge minha fronte e me faz ser feliz<br>E transborda a minha taça em seu amor",
      "Bem a frente do inimigo confiante eu vou<br>Tenho sempre o Senhor junto de mim<br>Seu cajado me protege eu jamais temerei<br>Sempre junto do Senhor eu estarei"
    ],
    "hinario_numero": "179",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-180",
    "name": "Povo de Deus, foi assim",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=lEmfZDpf9rg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Povo de Deus, foi assim:<br>Deus cumpriu a palavra que diz:<br>Uma virgem irá conceber,<br>E a visita de Deus me fez mãe!",
      "Mãe do Senhor, nossa Mãe,<br>Nós queremos contigo aprender<br>A humildade, a confiança total,<br>E escutar o teu filho que diz:",
      "Senta comigo à minha mesa,<br>Nutre a esperança, reúne os irmãos!<br>Planta meu reino, transforma a<br>terra,<br>Mais que coragem, tens minha mão!",
      "Povo de Deus foi assim:<br>Nem montanha ou distância qualquer<br>Me impediu de servir e sorrir.<br>Visitei com meu Deus. Fui irmã!",
      "Mãe do Senhor, nossa Mãe,<br>Nós queremos contigo aprender<br>Desapego, bondade, teu sim,<br>E acolher o teu filho que diz:",
      "Povo de Deus, foi assim:<br>Meu menino cresceu e entendeu,<br>Que a vontade do Pai conta mais,<br>E a visita foi Deus quem nos fez.",
      "Mãe do Senhor, nossa Mãe,<br>Nós queremos contigo aprender<br>A justiça, a vontade do Pai,<br>E entender o teu filho que diz:"
    ],
    "hinario_numero": "180",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-181",
    "name": "Primeiro quem será? O último há de ser",
    "artist": "Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Primeiro quem será?<br>O último há de ser<br>A todos vai servir,<br>Jesus nos vem dizer..<br>Primeiro há de ser,<br>Quem mais servir!",
      "Meu coração penetras<br>E lês meus pensamentos.<br>Se luto ou se descanso,<br>Tu vês meus movimentos.<br>De todas as minhas palavras<br>Tu tens conhecimento.",
      "Quisesse eu me esconder<br>Do teu imenso olhar,<br>Subir até o céu,<br>Na terra me entranhar,<br>Atrás do horizonte,<br>Lá, iria te encontrar!",
      "Por trás e pela frente,<br>Teu ser me envolve e cerca.<br>O teu saber me encanta,<br>Me excede e me supera.<br>Tua mão me acompanha,<br>Me guia e me acoberta.",
      "Se a luz do sol se fosse,<br>Que escuridão seria!<br>Se as trevas me envolvessem,<br>O que adiantaria?<br>Pra ti, Senhor, a noite<br>É clara como o dia!",
      "As fibras do meu corpo<br>Teceste e entrançaste.<br>No seio de minha mãe<br>Bem cedo me formaste.<br>Melhor do que ninguém<br>Me conheceste e amaste!",
      "Teus planos insondáveis!<br>Sem fim, tuas maravilhas!<br>Contá-las eu quisera,<br>Mas quem o poderia?<br>Como da praia a areia,<br>Só tu as saberias!",
      "Que os maus da terra sumam,<br>Pereçam os violentos,<br>Que tramam contra ti<br>Com vergonhoso intento,<br>Abusam do teu nome<br>Para seus planos sangrentos.",
      "Mas vê meu coração<br>E minha angústia sente.<br>Olha, Senhor, meus passos,<br>Se sou erradamente,<br>Me bota no caminho<br>Da vida para sempre!"
    ],
    "hinario_numero": "181"
  },
  {
    "id": "hinario-liturgico-bacabal-182",
    "name": "Prova de amor maior não há que doar a vida pelo irmão!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=-l3r-w-om0E",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=173",
    "letra_url": "",
    "content": [
      "Prova de amor maior não há<br>Que doar a vida pelo irmão! (bis)",
      "Eis que eu vos dou<br>Um novo mandamento:<br>Amai-vos uns aos outros<br>Como eu vos tenho amado",
      "Vós sereis os meus amigos<br>Se seguirdes meu preceito:<br>Amai-vos uns aos outros<br>Como eu vos tenho amado",
      "Permanecei em meu amor<br>E segui meu mandamento:<br>Amai-vos uns aos outros<br>Como eu vos tenho amado"
    ],
    "hinario_numero": "182",
    "hinario_creditos": "L. e M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-183",
    "name": "Provai e vede quão suave é o Senhor!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=ncVOu9HhBAM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Provai e vede quão suave é o Senhor!",
      "Bendirei o Senhor Deus em todo o tempo,<br>seu louvor estará sempre em minha boca.",
      "Minha alma se gloria no Senhor; que<br>ouçam os humildes e se alegrem!",
      "Comigo engrandecei ao Senhor Deus,<br>exaltemos todos juntos o seu nome!",
      "Todas as vezes que o busquei, ele me<br>ouviu, e de todos os temores me livrou.",
      "Contemplai a sua face e alegrai-vos, e<br>vosso rosto não se cubra de vergonha!",
      "Este infeliz gritou a Deus, e foi ouvido, e<br>o Senhor o libertou de toda angústia.",
      "O anjo do Senhor vem acampar ao redor<br>dos que o temem, e-os salva.",
      "Respeitai o Senhor Deus, seus santos<br>todos, porque nada faltará aos que o<br>temem.",
      "Os ricos empobrecem, passam fome, mas<br>aos que buscam o Senhor não falta nada."
    ],
    "hinario_numero": "183",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-184",
    "name": "Que eu vos cante, ó Senhor, pelo bem que me fizestes!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=FNe4fu_SXBk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Que eu vos cante, ó Senhor, pelo bem<br>que me fizestes!",
      "Até quando, ó Senhor, me esquecereis?<br>Até quando escondereis a vossa face?",
      "Até quando estará triste a minha alma?<br>E o coração angustiado cada dia?",
      "Até quando o inimigo se erguerá?<br>Olhai, Senhor, meu Deus, e respondei-me!<br>Não deixeis que se me apague a luz dos<br>olhos<br>E se fechem, pela morte,<br>Adormecidos!",
      "Que o inimigo não me diga: ‘Eu triunfei!’<br>Nem exulte o opressor por minha queda.",
      "Uma vez que confiei no vosso amor, meu<br>coração, por vosso auxílio, rejubile."
    ],
    "hinario_numero": "184",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Angelo La Serra"
  },
  {
    "id": "hinario-liturgico-bacabal-185",
    "name": "Quem quer vir após mim, negue-se a si mesmo, tome a sua cruz e siga-me.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=L6wDqHASa_w",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Quem quer vir após mim, negue-se a<br>si mesmo, tome a sua cruz e siga-me.",
      "Bendirei o Senhor Deus em todo o tempo,<br>seu louvor estará sempre em minha boca.",
      "Este infeliz gritou a Deus, e foi ouvido, e o<br>Senhor o libertou de toda angústia.",
      "O Senhor pousa seus olhos sobre os<br>justos, e seu ouvido está atento ao seu<br>chamado.",
      "Mas ele volta a sua face contra os maus,<br>para da terra apagar sua lembrança.",
      "Clamam os justos, e o Senhor bondoso<br>escuta e de todas as angústias os liberta.",
      "Do coração atribulado ele está perto e<br>conforta os de Espírito abatido.",
      "Muitos males se abatem sobre os justos,<br>mas o Senhor de todos eles os liberta.",
      "Mesmo os seus ossos ele os guarda e os<br>protege, e nenhum deles haverá de se<br>quebrar."
    ],
    "hinario_numero": "185",
    "hinario_creditos": "Antífona do Gradual Simples · M.: Quem quer vir após mim, negue-se a si mesmo"
  },
  {
    "id": "hinario-liturgico-bacabal-186",
    "name": "Ressuscitei, Senhor, contigo estou,senhor, teu grande amor, Senhor, de mim se recordou, tua mão se levantou, me libertou!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=8Hpb1-L9HJI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ressuscitei, Senhor, contigo<br>estou,senhor, teu grande amor,<br>Senhor, de mim se recordou, tua mão<br>se levantou, me libertou!",
      "Meu coração penetras e lês meus<br>pensamentos; se sento ou se levanto, tu vês<br>meus movimentos, de todas as minhas<br>palavras, tu tens conhecimento.",
      "Por trás e pela frente me envolves, Deus e<br>cercas, pões sobre mim tua mão, me guias e<br>me acobertas. O teu saber me encanta, me<br>excede e me supera.",
      "Quisesse eu me esconder, do teu imenso<br>olhar, subir até o céu, na terra me<br>entranhar, atrás do sol que nasce, lá irias<br>me encontrar.",
      "Se a luz do sol se fosse, que escuridão<br>seria! Se as trevas me envolvessem, o que<br>adiantarias? Pra ti, Senhor, a noite é clara<br>como o dia.",
      "No seio de minha mãe tu me teceste um<br>dia. Senhor, eu te agradeço por tantas<br>maravilhas, meus ossos e minha alma de há<br>muito conhecias."
    ],
    "hinario_numero": "186"
  },
  {
    "id": "hinario-liturgico-bacabal-187",
    "name": "Se alguém me quer seguir a si tem que negar, tomar",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=h74sa2v3arI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Se alguém me quer seguir,<br>A si tem que negar, tomar<br>A cruz e vir comigo a<br>Caminhar!<br>Se alguém me quer seguir,<br>A cruz tomar!",
      "Meu coração penetras e lês<br>Meus pensamentos<br>Se luto ou se descanso, tu vês<br>Meus movimentos<br>De todas minhas palavras tu<br>Tens conhecimento.",
      "Se a luz do sol se fosse, / que<br>Escuridão seria! Se as trevas<br>Me envolvessem, / o que<br>Adiantaria?<br>Pra ti, Senhor, a noite / é clara<br>Como o dia!",
      "As fibras do meu corpo /<br>Teceste e entrançaste.no seio<br>De minha mãe / bem cedo me<br>Formaste;melhor do que<br>Ninguém / me conheceste e<br>Amaste!",
      "Teus planos, insondáveis,sem<br>Fim tuas maravilhas!contá-las<br>Eu quisera, / mas quem o<br>Poderia?como da praia a areia,<br>/ só tu as saberias!",
      "Mas vê meu coração / e minha<br>Angústia sente! Olha, Senhor,<br>Meus passos, / se vou<br>Erradamente, me bota no<br>Caminho / da vida, para<br>Sempre!"
    ],
    "hinario_numero": "187"
  },
  {
    "id": "hinario-liturgico-bacabal-188",
    "name": "Se alguém quiser me seguir renegue a si mesmo",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=NqyntIT1qj8",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Se alguém quiser me seguir,<br>Renegue a si mesmo,<br>E tome sua cruz e me siga!<br>(bis)",
      "Vossas mãos me modelaram,<br>Me fizeram,<br>Fazei-me sábio e aprenderei a<br>Vossa lei!<br>Vossos fiéis hão de me ver com<br>Alegria,<br>Pois as palavras que dissestes<br>Esperei.",
      "Sei que os vossos julgamentos<br>São corretos,<br>E com justiça me provastes, ó<br>Senhor!<br>Vosso amor seja um consolo para<br>Mim,<br>Conforme a vosso servo<br>Prometestes.",
      "Venha a mim o vosso amor e viverei,<br>Porque tenho em vossa lei o meu<br>Prazer!<br>Humilhação para os soberbos que me<br>Oprimem!<br>Eu, porém, meditarei vossos preceitos.",
      "Que se voltem para mim os que vos<br>Temem e conhecem, ó Senhor, vossa<br>Aliança!<br>Meu coração seja perfeito em vossa<br>Lei, e não serei, de modo algum,<br>Envergonhado!"
    ],
    "hinario_numero": "188",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-189",
    "name": "Se me amardes realmente, observai meus mandamentos",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=RnL6gjidXRA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Se me amardes realmente, observai meus<br>mandamentos<br>Ao meu pai eu rogarei,e vos dará outro<br>paráclito<br>Ele permanecerá convosco para sempre<br>(2x)",
      "Nações gflorificai ao nosso Deus<br>Anunciai em alta voz o seu louvor<br>É ele quem dá vida a nossa vida<br>E não permite que vacile nosso pais<br>(Jo 14, 15-16)"
    ],
    "hinario_numero": "189"
  },
  {
    "id": "hinario-liturgico-bacabal-190",
    "name": "Senhor, mostra-nos o Pai e isto nos basta.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=kDaAX7jgT8I",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Senhor, mostra-nos o Pai e isto nos<br>basta.<br>Filipe, que me vê, vê também o Pai.<br>(2x)<br>Aleluia.",
      "Os céus proclamam a glória do Senhor,<br>E o firmamento, a obra de suas mãos;<br>O dia ao dia transmite esta mensagem,<br>A noite à noite publica esta notícia.",
      "Não são discursos nem frases ou<br>palavras,<br>Nem são vozes que possam ser ouvidas;<br>Seu som ressoa e se espalha em toda a<br>terra,<br>Chega aos confins do universo a sua voz.",
      "Armou no alto uma tenda para o sol;<br>Ele desponta no céu e se levanta<br>Como um esposo do quarto nupcial,<br>Como um herói exultante em seu caminho."
    ],
    "hinario_numero": "190",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Leonardo Damasceno."
  },
  {
    "id": "hinario-liturgico-bacabal-191",
    "name": "Senhor, tu me entregastes cinco talentos",
    "artist": "Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Senhor, tu me entregastes cinco<br>talentos<br>Aqui estão mais cinco que lucrei<br>Parabéns servo bom e fiel<br>Vem participar da alegria do Senhor<br>Feliz o homem sem pecado em seu caminho<br>Que na lei do Senhor Deus vai progredindo!<br>Feliz o homem que observa seus preceitos,<br>E de todo o coração procura a Deus!"
    ],
    "hinario_numero": "191"
  },
  {
    "id": "hinario-liturgico-bacabal-192",
    "name": "Senhor, vem dar-nos sabedoria",
    "artist": "Comunhão, Unção (Crisma)",
    "youtube_url": "https://www.youtube.com/watch?v=OYQa5KrQvb8",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Senhor vem dar-nos sabedoria<br>Que faz ter tudo como Deus quis<br>E assim faremos da eucaristia<br>O grande meio de ser feliz.",
      "Dá-nos, Senhor, esses dons, essa luz<br>E nós veremos que pão é Jesus!",
      "Dá-nos, Senhor, o entendimento<br>Que tudo ajuda a compreender<br>Para nós vermos como é alimento<br>O pão e o vinho que Deus quer ser.",
      "Senhor, vem dar-nos divina ciência<br>Que, como o eterno, faz ver sem véus<br>Tu vês por fora, Deus vê a essência<br>Pensas que é pão, mas é nosso Deus.",
      "Dá-nos, Senhor, o teu conselho<br>Que nos faz sábios para guiar<br>Homem, mulher, jovem e velho<br>Nós guiaremos ao santo altar.",
      "Senhor, vem dar-nos a fortaleza<br>A santa força do coração<br>Só quem vencer vai sentar-se à mesa<br>Para quem luta Deus quer o pão.",
      "Dá-nos, Senhor, filial piedade<br>A doce forma de amar enfim<br>Para que amemos quem, na verdade<br>Aqui amou-nos até o fim.",
      "Dá-nos, enfim, temor sublime<br>De não ama-los como convém<br>O cristo-hóstia, que nos redime<br>O Pai celeste, que nos quer bem."
    ],
    "hinario_numero": "192",
    "hinario_creditos": "L.: Pe. Lúcio Floro; M.: Ir. Míria T. Kolling"
  },
  {
    "id": "hinario-liturgico-bacabal-193",
    "name": "Sobre Cristo o Espírito pousou",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=WgKYHoyCebI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Sobre Cristo o Espírito pousou<br>E do céu uma voz comunicou:<br>\"Eis meu filho muito amado, muito<br>amado,<br>Nele pus o meu agrado!\"",
      "Eis que o tempo se cumpriu, boa nova aos<br>corações:<br>É o fim de toda a treva, luz eterna às<br>nações!",
      "O eleito do Senhor vem trazendo em suas<br>mãos<br>A justiça que liberta os cativos da prisão!",
      "Foi nas águas do Jordão que o Messias se<br>mostrou<br>E a partir da galiléia o seu reino anunciou!",
      "O ungido de Deus Pai é a paz que nos<br>sustém:<br>Convivendo nesta terra, caminhou fazendo<br>o bem!"
    ],
    "hinario_numero": "193"
  },
  {
    "id": "hinario-liturgico-bacabal-194",
    "name": "Todas as gerações me chamarão bem-aventurada",
    "artist": "Comunhão, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=P1U7bJTw9Vc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A minh'alma engrandece o Senhor<br>E se alegrou o meu Espírito em Deus,<br>Meu Salvador;<br>Pois, ele viu a pequenez de sua serva,<br>Desde agora as gerações hão de<br>Chamar-me de bendita.",
      "Todas as gerações me<br>Chamarão bem-aventurada<br>Porque o poderoso fez em<br>Mim grandes coisas<br>E santo é o seu nome",
      "O poderoso fez em mim maravilhas<br>E santo é o seu nome!<br>Seu amor, de geração em geração,<br>Chega a todos que o respeitam;",
      "Demonstrou o poder de seu<br>Braço,<br>Dispersou os orgulhosos.<br>Derrubou os poderosos de seus<br>Tronos<br>E os humildes exaltou.",
      "De bens saciou os famintos,<br>E despediu, sem nada os ricos.<br>Acolheu Israel, seu servidor,<br>Fiel ao seu amor,"
    ],
    "hinario_numero": "194",
    "hinario_creditos": "Antífona do Gradual Romano"
  },
  {
    "id": "hinario-liturgico-bacabal-195",
    "name": "Todos ficaram cheios do Espírito Santo e proclamavam as maravilhas de Deus, Aleluia, Aleluia!",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=_gEnacvnn5Y",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Todos ficaram cheios do Espírito<br>Santo e proclamavam as maravilhas<br>de Deus, Aleluia, Aleluia!",
      "Eis que Deus se põe de pé, e os inimigos<br>se dispersam!<br>Fogem longe de sua face os que odeiam o<br>Senhor.<br>At 2, 4. 11",
      "Mas os justos se alegram na presença do<br>Senhor,<br>Rejubilam satisfeitos e exultam de alegria.<br>At 2, 4. 11",
      "Dos órfão ele é pai, e das viúvas protetor;<br>É assim o nosso Deus em sua santa<br>habitação.<br>At 2, 4. 11",
      "Quando saístes com o povo, caminhando<br>à sua frente<br>E atravessando o deserto, a terra toda<br>estremeceu.<br>At 2, 4. 11",
      "Orvalhou o próprio céu ante a face do<br>Senhor,<br>E o sinai também tremeu perante o Deus de<br>Israel.<br>At 2, 4. 11",
      "Bendito seja Deus, bendito seja cada dia,<br>O Deus da nossa salvação, que carrega os<br>nossos fardos.<br>At 2, 4. 11",
      "Nosso Deus é um Deus que salva, é um<br>Deus libertador;<br>O Senhor, só o Senhor, nos poderá livrar da<br>morte.<br>At 2, 4. 11",
      "Suscitai, ó Senhor Deus, suscitai vosso<br>poder,<br>Confirmai este poder que por nós<br>manifestastes.<br>At 2, 4. 11",
      "Em seu templo é admirável e a seu povo<br>dá poder.<br>Bendito seja o Senhor Deus, agora e<br>sempre. Amém, amém!<br>At 2, 4. 11"
    ],
    "hinario_numero": "195",
    "hinario_creditos": "M.: Frei Wanderson Luiz Freitas, O.Carm."
  },
  {
    "id": "hinario-liturgico-bacabal-196",
    "name": "Todos os olhos, ó Senhor em vós esperam",
    "artist": "Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Todos os olhos, ó Senhor,<br>Em vós esperam,<br>E lhes dais no tempo certo<br>No tempo certo o alimento",
      "Por vossa causa é que sofri tantos<br>insultos, e o meu rosto se cobriu de<br>confusão<br>Eu me tornei como um estranho a meus<br>irmãos, como estrangeiro para os filhos de<br>minha mãe",
      "Todos os olhos, ó Senhor,<br>Em vós esperam,<br>E lhes dais no tempo certo<br>No tempo certo o alimnto",
      "Pois meu zelo e meu amor por vossa casa,<br>me devoram comu um fogo abrasador<br>Por isso elevo para vós minha oração, neste<br>tempo favorável Senhor Deus."
    ],
    "hinario_numero": "196"
  },
  {
    "id": "hinario-liturgico-bacabal-197",
    "name": "Tu és a luz, Senhor do meu andar, Senhor",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=KSIhoSzxPvU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Tu és a luz, Senhor,<br>Do meu andar, Senhor,<br>Do meu lutar, Senhor,<br>Força do meu sofrer.<br>Em tuas mãos, Senhor,<br>Quero viver.",
      "Meu coração penetras<br>E lês meus pensamentos;<br>Se luto ou se descanso,<br>Tu vês meus movimentos;<br>De todas minhas palavras<br>Tu tens conhecimento.",
      "Quisesse eu me esconder<br>Do teu imenso olhar,<br>Subir até o céu,<br>Na terra me entranhar,<br>Atrás do horizonte<br>Lá iria te encontrar!",
      "Por trás e pela frente<br>Teu ser me envolve e cerca,<br>O teu saber me encanta,<br>Me excede e me supera,<br>Tua mão me acompanha,<br>Me guia e me acoberta!",
      "Se a luz do sol se fosse,<br>Que escuridão seria!…<br>Se as trevas me envolvessem,<br>O que adiantaria?…<br>Pra ti, Senhor, a noite<br>É clara como dia!"
    ],
    "hinario_numero": "197"
  },
  {
    "id": "hinario-liturgico-bacabal-199",
    "name": "Tu és Pedro e sobre esta pedra construirei a minha Igreja.",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=IySRosk_l6o",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Tu és Pedro e sobre esta pedra construirei<br>a minha Igreja.<br>Ó pastor de Israel prestai ouvidos<br>Vós, que a José apacentais qual um<br>rebanho",
      "Tu és Pedro e sobre esta pedra construirei<br>a minha Igreja.<br>Vós que sobre os querubins vos assentais<br>Aparecei cheio de glória e explendor",
      "Tu és Pedro e sobre esta pedra<br>construirei a minha Igreja.<br>Convertei-nos, ó Senhor, Deus do universo<br>E sobre nós iluminai a vossa face",
      "Tu és Pedro e sobre esta pedra<br>construirei a minha Igreja.<br>Arrancaste do egito esta videira,<br>E expulsastes as nações para plantá-la",
      "Tu és Pedro e sobre esta pedra<br>construirei a minha Igreja.<br>Diante dela preparastes o terreno,<br>Lançou raízes e encheu a terra inteira.",
      "Tu és Pedro e sobre esta pedra<br>construirei a minha Igreja.<br>Voltai-vos para nós, Deus do universo,<br>Olhai dos altos céus e observai.",
      "Tu és Pedro e sobre esta pedra construirei<br>a minha Igreja.<br>Visitai a vossa vinha e protegei-a<br>Foi a vossa mão direita que a plantou."
    ],
    "hinario_numero": "199",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Marcela Buback"
  },
  {
    "id": "hinario-liturgico-bacabal-200",
    "name": "Um cálice foi levantado",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=GoN_2oXJ5Po",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Um cálice foi levantado, um pão<br>entre nós partilhado.<br>O povo comeu e bebeu e anunciou: O<br>amor venceu!",
      "Ó Pai, tua eterna palavra enviaste! Ó<br>Verbo, tua tenda entre nós levantaste!<br>Senhor, ao mundo vieste qual luz, e a todos,<br>tu nos iluminas, Jesus!",
      "Ó povo, escuta a palavra do mestre! Pra<br>nós, Jesus olha e se compadece!<br>Ovelhas, dispersas lutamos em vão, sem<br>rumo; Jesus, tem de nós compaixão.",
      "Ó gente, que estás no deserto com fome, a<br>noite já vem e do dia a luz some.<br>Reparte a terra, o trabalho e o pão, dos céus<br>nos vem a multiplicação.",
      "Ó ceia, Jesus pão e vinho tomou, e o<br>cálice e o pão, igualmente, abençoou;<br>Ó mesa, o Cristo se dá em comida.<br>Comunga, e entrega também a tua vida!",
      "Cristãos de todo recanto ajuntai-vos, em<br>torno da única mesa encontrai-vos!<br>Unidos fazei o anúncio mais forte da vida<br>que vence pra sempre a morte!"
    ],
    "hinario_numero": "200"
  },
  {
    "id": "hinario-liturgico-bacabal-203",
    "name": "Vem Senhor! Vem salvar teu povo",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=LhSxu9jjw9g",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=151",
    "letra_url": "",
    "content": [
      "Vão brotar em desertos mil fontes<br>Que canteiros de paz vão regar<br>Também vidas sem luz de horizontes<br>Na luz viva do céu vão brilhar!",
      "Vem Senhor! Vem salvar teu povo<br>Deus conosco Emanuel!<br>Neste pão, um mundo novo<br>Quer teu povo, Deus fiel!",
      "Nosso Deus vem plantar a justiça<br>Neste mundo de sonhos tão vãos<br>E banir para sempre a cobiça<br>Que destrói sempre a vida de irmãos"
    ],
    "hinario_numero": "203",
    "hinario_creditos": "L.: João de Araújo; M.: Ir. Míria T. Kolling · Também: As colinas vão ser abaixadas"
  },
  {
    "id": "hinario-liturgico-bacabal-204",
    "name": "Vimos sua estrela no Oriente",
    "artist": "Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=1LIXjfSETy0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vimos sua estrela no oriente<br>E assim vimos adorar o Rei da gente.",
      "Onde foi que nasceu o Rei dos judeus?<br>Em Belém da judéia, conforme diz<br>miquéias.",
      "No lugar da estrebaria,<br>Se deteve a estrela guia.<br>Encontraram com alegria,<br>O menino com Maria.",
      "E abrindo os seus tesouros,<br>Deram incenso, mirra e ouro.<br>Glória ao Pai e ao menino,<br>E ao Espírito divino."
    ],
    "hinario_numero": "204",
    "hinario_creditos": "L. e M.: Pe. Geraldo Leite Bastos"
  },
  {
    "id": "hinario-liturgico-bacabal-205",
    "name": "Vinde adoremos e prostremo- nos por terra",
    "artist": "Comunhão, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=a00XcHySgBg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vinde adoremos e prostremo-<br>Nos por terra,<br>E ajoelhemos ante o Deus que<br>Nos criou!<br>Porque ele é o nosso Deus,<br>Nosso pastor,<br>E nós somos o seu povo e seu<br>Rebanho.",
      "Vinde, exultemos de alegria<br>No Senhor,<br>Aclamemos o rochedo que nos<br>Salva!<br>Ao seu encontro caminhemos<br>Com louvores,<br>E com cantos de alegria o<br>Celebremos!",
      "Na verdade, o Senhor é o<br>Grande Deus,<br>O grande Rei, muito maior que<br>Os deuses todos.<br>Tem nas mãos as profundezas<br>Dos abismos,<br>E as alturas das montanhas lhe<br>Pertencem.",
      "Não fecheis os corações<br>Como em meriba,<br>Como em massa, no deserto,<br>Aquele dia,<br>Em que outrora vossos pais me<br>Provocaram,<br>Apesar de terem visto as minhas<br>Obras."
    ],
    "hinario_numero": "205"
  },
  {
    "id": "hinario-liturgico-bacabal-206",
    "name": "Alma de Cristo, santificai-me corpo de Cristo, salvai-me",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=IDvEDu9UIvo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Alma de Cristo, santificai-me<br>Corpo de Cristo, salvai-me<br>Sangue de Cristo, inebriai-me<br>Água do lado de Cristo,<br>Lavai-me",
      "Paixão de Cristo,<br>Confortai-me<br>Ó bom Jesus, ouvi-me<br>Dentro de vossas chagas,<br>Escondei-me",
      "Não permitais que eu me<br>Separe de vós<br>Do Espírito maligno<br>Defendei-me<br>Na hora da morte<br>Chamai-me",
      "E mandai-me ir para vós<br>Para que com vossos<br>Santos vos louve<br>Por todos os séculos dos<br>Séculos, amém"
    ],
    "hinario_numero": "206",
    "hinario_creditos": "M.: Marco Frisina; adapt.: Clayton Dias"
  },
  {
    "id": "hinario-liturgico-bacabal-208",
    "name": "Como dizer quem tu és? Teu nome é deu é amor",
    "artist": "Pós-comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O silêncio inevável de amor, ó luz de<br>amor. Amém<br>Como dizer quem tu és? Teu nome é deu é<br>amor",
      "Ó Trindade de amorsumo bem ó vida<br>feliz, amém",
      "Como dizer quem tu és? Teu nome é<br>deu é amor",
      "Oceano infinito de amor, ó fogo de amor,<br>amém",
      "Violência suave de amor, explosão de<br>amor, amém"
    ],
    "hinario_numero": "208"
  },
  {
    "id": "hinario-liturgico-bacabal-209",
    "name": "Creio em Ti",
    "artist": "Pós-comunhão, Final, Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=TEnDbpWUPqI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Creio em ti, Senhor, creio no teu<br>Amor<br>Na tua força que sustenta o<br>Mundo<br>Creio no teu sorriso que faz<br>Brilhar o céu<br>E no teu canto que me dá<br>Alegria",
      "Creio em ti, Senhor, creio na tua<br>Paz<br>Na tua vida que faz bela a terra<br>Na tua luz que clareia a noite<br>Rota segura no meu caminho",
      "Creio em ti, Senhor, creio que tu<br>Me amas",
      "Que me sustentas, que me dás o<br>Perdão<br>Que tu me guias pelas estradas<br>Do mundo<br>Que me darás a vida eterna"
    ],
    "hinario_numero": "209",
    "hinario_creditos": "L.: Marco Frisina; M.: Marco Frisina"
  },
  {
    "id": "hinario-liturgico-bacabal-210",
    "name": "Dai graças a Deus, seu amor é para sempre, pois fez maravilhas, maravilhas entre os homens.",
    "artist": "Pós-comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Dai graças a Deus, seu amor é para<br>sempre, pois fez maravilhas,<br>maravilhas entre os homens.",
      "Deu de beber aos que tinham tanta sede,<br>Saciou com bens os famintos. Dai-lhe<br>graças, porque o Senhor é bom,<br>Pois eterno é seu amor.",
      "Que o digam os libertos do Senhor,<br>Pois da mão de opressores os salvou<br>E das terras do oriente, ocidente, norte e<br>sul<br>O Senhor os reuniu.",
      "Mas gritaram ao Senhor na aflição,<br>E da angústia os Senhor os libertou,<br>Por caminhos seguros, ele os conduziu<br>E chegaram onde morar"
    ],
    "hinario_numero": "210"
  },
  {
    "id": "hinario-liturgico-bacabal-211",
    "name": "Deus de amor, nós te adoramos",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=Fo8L8ns-0g4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Deus de amor, nós te<br>Adoramos neste sacramento<br>Corpo e sangue que fizeste<br>Nosso alimento<br>És o Deus escondido, vivo e<br>Vencedor<br>A teus pés depositamos todo<br>Nosso amor.",
      "Meus pecados redimiste sob a<br>Tua cruz<br>Com teu corpo e com teu<br>Sangue, ó Senhor Jesus!<br>Sobre os nossos altares, vítima<br>Sem par<br>Teu divino sacrifício queres<br>Renovar!",
      "No calvário se escondia tua<br>Divindade<br>Mas aqui também se esconde tua<br>Humanidade<br>Creio em ambas e peço, como o<br>Bom ladrão",
      "No teu reino, eternamente, tua<br>Salvação!<br>Creio em ti ressuscitado, mais que<br>São Tomé<br>Mas aumenta na minh'alma o<br>Poder da fé",
      "Guarda a minha esperança,<br>Cresce o meu amor<br>Creio em ti ressuscitado, meu<br>Deus e Senhor!",
      "Ó Jesus, que nesta vida pela fé eu<br>Vejo<br>Realiza, eu te suplico, este meu<br>Desejo<br>Ver-te, enfim, face a face, meu<br>Divino amigo<br>Lá no céu, eternamente, ser feliz<br>Contigo!"
    ],
    "hinario_numero": "211",
    "hinario_creditos": "L.: Paráfrase do Adoro te Devote; M.: José Alves"
  },
  {
    "id": "hinario-liturgico-bacabal-212",
    "name": "Eu te adoro, hóstia divina eu te adoro, hóstia de amor!",
    "artist": "Pós-comunhão, Comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Eu te adoro, hóstia divina,<br>Eu te adoro, hóstia de amor!",
      "És dos anjos o tesouro<br>E dos homens o dulçor.",
      "És na vida alento e força,<br>E na morte o defensor.",
      "És na terra fiel amigo,<br>E do céu, feliz penhor.",
      "És meu Deus, excelso e grande,<br>E dos séculos, o Senhor."
    ],
    "hinario_numero": "212"
  },
  {
    "id": "hinario-liturgico-bacabal-213",
    "name": "Glória a Jesus na Hóstia santa",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=hnPYEGHRT_g",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Glória a Jesus na hóstia santa<br>Que se consagra sobre o altar<br>E aos nossos olhos se levanta<br>Para o brasil abençoar",
      "Que o santo sacramento<br>Que é o próprio Cristo Jesus<br>Seja adorado e seja amado<br>Nesta terra de santa cruz<br>Seja adorado e seja amado<br>Nesta terra de santa cruz",
      "Glória a Jesus, Deus escondido<br>Que, vindo a nós na comunhão<br>Purificado, enriquecido<br>Deixa-nos sempre o coração"
    ],
    "hinario_numero": "213"
  },
  {
    "id": "hinario-liturgico-bacabal-214",
    "name": "Hino a São José (Protetor do Senhor)",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=KEdZ6ji6VJY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Pai amoroso, protetor do Senhor,<br>Em teu coração a caridade esplende.<br>És modelo e guia de quem crê e ama,<br>Testemunha de esperança.",
      "Sombra de Deus Pai e sinal de seu amor,<br>Ó justo José, mestre da humildade.<br>Canta teu silêncio a palavra viva<br>Que a Nazaré ressoa.",
      "Patriarca santo, fiel e obediente,<br>Dócil e paciente aos acenos do Senhor.<br>Contigo se realiza a promessa antiga:<br>“Ele será o Filho de Davi”.",
      "Tu que acolheste à virgem Maria<br>Como esposo casto e doce defensor,<br>Olhe às famílias em sofrimento:<br>Sobre elas desça alegria e paz.",
      "Dignidade e amor, silêncio e oração,<br>São a força e a luz e guiam teus dias.<br>A tua casa santa modelo vivo seja<br>Que inspira cada família.",
      "Ó santo José, patrono da Igreja<br>A tua intercessão proteja o seu caminho.<br>Vigie e defenda a unidade e a paz<br>Na caridade de Cristo.",
      "A ti glória e louvor, ó Trindade eterna,<br>Que em teus servos revelas o teu rosto;<br>É ,abençoado o homem que contigo<br>caminha<br>Nos caminhos da fé."
    ],
    "hinario_numero": "214",
    "hinario_creditos": "L. e M.: Marco Frisina; trad.: Leandro Granado"
  },
  {
    "id": "hinario-liturgico-bacabal-215",
    "name": "Hoje aos teus pés deixamos nossa vida hoje",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=Cbq6WX2cCec",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Hoje aos teus pés<br>Deixamos nossa vida hoje<br>Aos teus pés, glorioso são<br>José.ouça a nossa oração<br>E por tua<br>Intercessãoalcançaremos<br>A paz do coração.",
      "Em Nazaré com Maria,<br>Virgem santa<br>Em Nazaré, glorioso são<br>José<br>Por tua grande virtude,<br>Cuidou de Jesus<br>Foi guardião da divina luz",
      "Teu jeito simples, humilde de<br>Carpinteiro;<br>Teu jeito simples, glorioso<br>São José!<br>Cumpriu sua missão, missão<br>Para o Senhor,<br>Oferecendo trabalho e<br>Oração.",
      "Tiveste fé em Deus e em sua<br>Promessa;<br>Tiveste fé, glorioso são<br>José!<br>Mestre de oração que vem<br>Nos ensinar<br>Escutar e seguir a voz de<br>Deus."
    ],
    "hinario_numero": "215",
    "hinario_creditos": "L. original: José Antonio Poblete"
  },
  {
    "id": "hinario-liturgico-bacabal-216",
    "name": "Jesus, lembra-te de mim",
    "artist": "Pós-comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Jesus, lembra-te de mim<br>Quando entrares no teu reino.",
      "Bendirei o Senhor em todo o tempo.<br>Seu louvor estará sempre em minha boca.<br>Minha alma se gloria no Senhor;<br>Que ouçam os humildes e se alegrem!",
      "Contemplai a sua face e alegrai-vos,<br>E vosso rosto não se cubra de vergonha!<br>Este infeliz gritou a Deus, e foi ouvido,<br>E o Senhor o libertou de toda angústia.",
      "Respeitai o Senhor Deus, seus santos<br>todos,<br>Porque nada faltará aos que o temem.<br>Os ricos empobrecem, passam fome,<br>Mas aos que buscam o Senhor não falta<br>nada."
    ],
    "hinario_numero": "216"
  },
  {
    "id": "hinario-liturgico-bacabal-218",
    "name": "Ó Hóstia Santa",
    "artist": "Pós-comunhão, Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=Tn5M-ZkTwiU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó hóstia santa<br>Tu és o testamento<br>Da tão grande divina<br>Misericórdia<br>Tu és o corpo e o sangue do<br>Senhor<br>Sinal de amor por nós<br>Pecadores",
      "Ó hóstia santa<br>Tu és a nascente<br>Da água viva pra nós pecadores<br>Em ti, o fogo puríssimo do amor<br>A tua divina misericórdia",
      "Ó hóstia santa<br>Em ti o remédio<br>Que dá alívio à nossa fraqueza<br>União sagrada entre Deus e<br>Cada homem<br>Que confia no teu amor",
      "Confio em ti<br>Ó hóstia santa<br>Confio em ti, hóstia santa"
    ],
    "hinario_numero": "218",
    "hinario_creditos": "L. e M.: Marco Frisina; adapt.: Clayton Dias"
  },
  {
    "id": "hinario-liturgico-bacabal-219",
    "name": "O Poderoso fez em mim maravilhas",
    "artist": "Pós-comunhão, Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=8ldxBo3xC5c",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Poderoso fez em mim maravilhas<br>Santo é o seu nome!<br>Seu amor para sempre<br>chega a todos que o respeitam;",
      "Magnificat anima mea Dominum<br>Et exultavit spiritus meus in Deo salutari<br>meo.<br>espírito exulta de alegria, em Deus, meu<br>Salvador",
      "Demonstrou o poder de seu braço,<br>dispersou os orgulhosos.<br>Derrubou os poderosos<br>e os humildes exaltou.",
      "De bens saciou os famintos,<br>despediu, sem nada os ricos.<br>Acolheu Israel<br>fiel ao seu amor"
    ],
    "hinario_numero": "219",
    "hinario_creditos": "L.: Lc 1,46-55; M.: Giorgio Casini e Piero Ciardella"
  },
  {
    "id": "hinario-liturgico-bacabal-220",
    "name": "Ó vem, Emanuel (Veni, veni, Emmanuel)",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=XlVIYt3vG_s",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó vem, ó vem, Emanuel<br>Redime o cativo Israel<br>Que geme em triste exílio e dor<br>Privado do Filho Redentor!",
      "R: Aleeeegra-te ó Israel! Irá nascer o<br>Emanuel!",
      "Ó vem, ó vem, ó sapiência<br>Ao mundo vem em tua glória<br>O teu caminho revelar<br>E a prudência nos ensinar.",
      "Ó vem, ó vem sagrado adonai!<br>Que em grande glória no monte sinai<br>Por entre nuvens como um rei<br>Nos deste, ó justo, a santa lei!",
      "Ó vem, depressa raiz de jessé<br>E aos servos teus renova a fé;<br>Que possam o inferno dominar<br>E sobre a morte triunfar!",
      "R: Aleeeegra-te ó Israel! Irá nascer o<br>Emanuel!",
      "Ó vem, ó vem chave de Davi<br>E o céu fechado vem abrir!<br>Suprema glória nos darás<br>E o inferno fecharás!",
      "R: Aleeeegra-te ó Israel! Irá nascer o<br>Emanuel!"
    ],
    "hinario_numero": "220",
    "hinario_creditos": "Melodia gregoriana"
  },
  {
    "id": "hinario-liturgico-bacabal-221",
    "name": "Ó, vinde, Espírito criador as nossas almas visitai",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=tgZEK5IEDEs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó, vinde, Espírito criador,<br>As nossas almas visitai<br>E enchei os nossos corações<br>Com vossos dons celestiais.",
      "Vós sois chamado o intercessor,<br>Do Deus excelso o dom sem par,<br>A fonte viva, o fogo, o amor,<br>A unção divina e salutar.",
      "Sois doador dos sete dons,<br>E sois poder nas mãos do Pai,<br>Por ele prometido a nós,<br>Por nós seus feitos proclamais.",
      "A nossa mente iluminai,<br>Os corações enchei de amor,<br>Nossa fraqueza encorajai,<br>Qual força eterna e protetor.",
      "Nosso inimigo repeli,<br>E concedei-nos vossa paz;<br>Se pela graça nos guiais,<br>O mal deixamos para trás.",
      "Ao Pai e ao Filho Salvador<br>Por vós possamos conhecer.<br>Que procedeis do seu amor<br>Fazei-nos sempre firmes crer."
    ],
    "hinario_numero": "221",
    "hinario_creditos": "Antífona do Gradual Romano · Gregoriano (Veni Creator)"
  },
  {
    "id": "hinario-liturgico-bacabal-222",
    "name": "Onde reina o amor fraterno amor.",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=CbVCrj9q7NA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Onde reina o amor,<br>Fraterno amor.",
      "Onde reina o amor,<br>Deus aí está."
    ],
    "hinario_numero": "222"
  },
  {
    "id": "hinario-liturgico-bacabal-223",
    "name": "Provai e vede (Sl 33)",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=zOLzDPYhJnw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Provai e vede quão suave é o Senhor,<br>Feliz é o homem que tem nele o seu<br>refúgio.<br>Temei o Senhor, seus santos, todos,<br>Porque nada faltará aos que o<br>temem.",
      "Bendirei o Senhor Deus em todo o tempo,<br>Seu louvor estará sempre em minha boca.",
      "Minha alma se gloria no Senhor,<br>Que ouçam os humildes e se alegrem."
    ],
    "hinario_numero": "223",
    "hinario_creditos": "Antífona do Gradual Romano · Marco Frisina"
  },
  {
    "id": "hinario-liturgico-bacabal-224",
    "name": "Quem nos separará?",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=srS9a_kWKV0",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Quem nos separará do seu amor?<br>A tribulação, talvez a espada?<br>Nem a morte e nem a vida nos separará<br>Do amor de Cristo, nosso Senhor",
      "Quem nos separará da sua paz?<br>A perseguição, talvez a dor?<br>Nenhum poder nos separará<br>Daquele que venceu a morte por nós",
      "Quem nos separará da sua alegria?<br>Quem poderá tirar-nos do seu perdão?<br>Ninguém no mundo nos afastará<br>Da vida em Cristo, nosso Senhor."
    ],
    "hinario_numero": "224",
    "hinario_creditos": "Marco Frisina"
  },
  {
    "id": "hinario-liturgico-bacabal-225",
    "name": "Quero bendizer-vos todos os dias da minha vida",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=kOLzVZwLLPc",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Quero bendizer-vos todos<br>Os dias da minha vida,<br>Porque sois bom, Senhor,<br>Porque sois bom, Senhor<br>Para aqueles que em vós<br>Esperam<br>Salmo 144 (145)",
      "Porque sois bom,<br>Senhor, para aqueles<br>Que em vós esperam<br>Salmo 144 (145)",
      "Misericórdia e piedade<br>É o Senhor,<br>Ele é amor, é paciência,<br>É compaixão.<br>Salmo 144 (145)<br>Salmo 144 (145)",
      "O Senhor é muito bom<br>Para com todos,<br>Sua ternura abraça<br>Toda criatura.",
      "Todos os olhos, ó<br>Senhor, em vós esperam<br>E vós lhes dais no tempo<br>Certo o alimento;<br>Salmo 144 (145)",
      "Vós abris a vossa mão<br>Prodigamente<br>E saciais todo ser vivo<br>Com fartura.<br>Salmo 144 (145)"
    ],
    "hinario_numero": "225"
  },
  {
    "id": "hinario-liturgico-bacabal-226",
    "name": "Seguir-Te-ei",
    "artist": "Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=nTdhx9Zz04U",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Seguir-te-ei, seguir-te-ei, ó<br>Senhor<br>E na tua estrada caminharei",
      "Seguir-te-ei no caminho do<br>Amor<br>E doarei ao mundo a vida",
      "Seguir-te-ei no caminho da dor<br>E a tua cruz nos salvará",
      "Seguir-te-ei no caminho da<br>Alegria<br>E a tua luz nos guiará"
    ],
    "hinario_numero": "226",
    "hinario_creditos": "L. e M.: Marco Frisina; adapt.: Clayton Dias"
  },
  {
    "id": "hinario-liturgico-bacabal-228",
    "name": "Anunciai com gritos de alegria",
    "artist": "Final, Entrada, Comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=ygGISX2a6Rs",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Anunciai com gritos de alegria,<br>Proclamai aos confins de toda<br>Terra:<br>O Senhor nos libertou, Aleluia.<br>O Senhor nos libertou, Aleluia!",
      "A escuridão passou... A luz do sol<br>Surgiu.<br>O Cristo, nosso irmão, seu povo<br>Redimiu!",
      "A nova lei do amor conduz o povo<br>Seu.<br>Vivendo a lei do amor por todos nós<br>Se deu!",
      "Por sua ressurreição, cantamos<br>Seu amor,<br>Libertos do povo das garras do<br>Opressor.",
      "Cantemos 'aleluia' ao que venceu o<br>Mal,<br>Ao que do céu nos vem com poder<br>Triunfal."
    ],
    "hinario_numero": "228",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Telles Ramon do Nascimento e Arnaldo Temochko"
  },
  {
    "id": "hinario-liturgico-bacabal-229",
    "name": "Ao entregar o paraíso ao ser humano",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=puXg_QBgzY4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O cristo-deus se fez humano nesta terra<br>E às criaturas deu valor e atenção<br>A vida plena, que no mundo já se espera<br>Ganha sentido com a nossa redenção",
      "Ao entregar o paraíso ao ser humano<br>Deus contemplou sua beleza e seus<br>dons<br>Louvado seja nosso Pai, o criador<br>\"Deus viu que tudo, tudo era muito<br>bom!\"",
      "No universo tudo está interligado<br>Nele vivemos e, com todos, \"somos um\"<br>Nesta quaresma, à conversão, somos<br>chamados<br>Cuidemos todos desta casa, que é comum"
    ],
    "hinario_numero": "229",
    "hinario_creditos": "L.: Ismael Oliveira do Nascimento (Hino da CF 2025)"
  },
  {
    "id": "hinario-liturgico-bacabal-230",
    "name": "Ave, rainha do céu ave, dos anjos, senhora",
    "artist": "Final, Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=Q6dX68lZutE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ave, rainha do céu<br>Ave, dos anjos, senhora<br>Ave, raiz, ave, porta<br>Da luz do mundo, és aurora",
      "Exulta, ó virgem tão bela<br>As outras seguem-te após<br>Nós te saudamos: Adeus<br>E pede a Cristo por nós",
      "Virgem mãe, ó Maria"
    ],
    "hinario_numero": "230",
    "hinario_creditos": "M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-231",
    "name": "Bem merecestes ter com amor em vossos braços o Salvador",
    "artist": "Final, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=7VZlPytsaZo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Bem merecestes ter com amor<br>Em vossos braços o Salvador<br>Salve, grande Antônio, santo universal<br>Que amparais aflitos contra todo mal",
      "Bem merecestes ter com amor<br>Em vossos braços o Salvador<br>Desprezando as honras pela sã pobreza<br>A Jesus vos destes com ardor e firmeza",
      "Bem merecestes ter com amor<br>Em vossos braços o Salvador<br>Do berço sois glória para os lusitanos<br>E depois grandeza dos italianos",
      "Bem merecestes ter com amor<br>Em vossos braços o Salvador<br>Em santas missões, povos converteu<br>Vossa língua santa que não pereceu",
      "Bem merecestes ter com amor<br>Em vossos braços o Salvador<br>Irmão protetor sois dos brasileiros<br>Que milagres cantam por séculos inteiros"
    ],
    "hinario_numero": "231"
  },
  {
    "id": "hinario-liturgico-bacabal-232",
    "name": "Com minha mãe estarei",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=wYPPfjzaLcw",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Com minha mãe estarei<br>Na santa glória um dia<br>Ao lado de Maria<br>No céu triunfarei",
      "No céu, no céu<br>Com minha mãe estarei<br>No céu, no céu<br>Com minha mãe estarei",
      "Com minha mãe estarei<br>Aos anjos se ajuntando<br>Do onipotente ao mando<br>Hosanas lhe darei",
      "Com minha mãe estarei<br>E então coroa digna<br>De mão tão benigna<br>Feliz receberei"
    ],
    "hinario_numero": "232"
  },
  {
    "id": "hinario-liturgico-bacabal-233",
    "name": "Conduzidos a este deserto Deus nos chama à libertação",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=wEmSaxz8IWY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Conduzidos a este deserto<br>Deus nos chama à libertação<br>Da indiferença e divisão:<br>“Onde está tua irmã, teu irmão?”<br>“Eis a hora! O reino está perto<br>Crê na palavra e na conversão",
      "“Vós sois todos irmãos e irmãs”<br>É palavra de Cristo, o Senhor<br>Pois a fraternidade humana<br>Deve ser conversão e valor<br>Seja este um tempo propício<br>Para abri-nos, enfim, ao amor!"
    ],
    "hinario_numero": "233",
    "hinario_creditos": "L.: Douglas Diego Palmeira Rocha (Hino da CF 2024)"
  },
  {
    "id": "hinario-liturgico-bacabal-234",
    "name": "Corações ardentes, pés a caminho",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=PCBBFkRohao",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Corações ardentes, pés a caminho<br>Da Igreja local aos confins do mundo<br>Corações ardentes, pés a caminho<br>Da Igreja local aos confins do mundo.",
      "Vamos além-fronteiras em missão<br>Numa resposta de amor e de gratidão<br>Conjugando humildes o Verbo amar<br>Resplandecendo a graça da vocação."
    ],
    "hinario_numero": "234",
    "hinario_creditos": "Antonio Cardoso (Hino da Campanha Missionária 2023)"
  },
  {
    "id": "hinario-liturgico-bacabal-235",
    "name": "Cristo ressuscitou, Aleluia! Venceu a morte com amor!",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=1MJbgk3_SCI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cristo ressuscitou, Aleluia!<br>Venceu a morte com amor!<br>Cristo ressuscitou, Aleluia!<br>Venceu a morte com amor!<br>Aleluia!",
      "Tendo vencido a morte, o Senhor ficará<br>Para sempre entre nós<br>Para manter viva a chama do amor<br>Que reside em cada cristão a caminho do<br>Pai.",
      "Tendo vencido a morte, o Senhor<br>Nos abriu o horizonte feliz<br>Pois nosso peregrinar pela face do mundo<br>Terá seu final lá na casa do Pai."
    ],
    "hinario_numero": "235"
  },
  {
    "id": "hinario-liturgico-bacabal-236",
    "name": "Cristo vence (Christus vincit)",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=RilRrgNoT7U",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Cristo vence, Cristo reina, Cristo,<br>Cristo impera!<br>Christus vincit, christus regnat,<br>christus, christus imperat!",
      "Cantai ao Senhor um canto novo, porque<br>ele fez prodígios.<br>Sua mão e o seu braço forte e santo<br>alcançaram-lhe a vitória.",
      "Aclamai o Senhor Deus, ó terra inteira,<br>alegrai-vos e exultai.<br>Cantai ao Senhor ao som da harpa e da<br>cítara suave."
    ],
    "hinario_numero": "236",
    "hinario_creditos": "A. Kunk"
  },
  {
    "id": "hinario-liturgico-bacabal-237",
    "name": "Dos povos todos, missionários da esperança.",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=qeYRRpr6Q7s",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Dos povos todos, missionários da<br>esperança.<br>Em novos rumos, nas pegadas do<br>Senhor.<br>Iluminados pela luz que o mundo<br>alcança,<br>Na maestia do cuidado e do louvor.",
      "De quem se põe a caminhar na confiança,<br>e a proclamar o evangelho da esperança",
      "Vem adiante o estandarte da missão,<br>marcando espaço em nossa peregrinação"
    ],
    "hinario_numero": "237",
    "hinario_creditos": "Antífona do Gradual Simples · L.: Ismael Oliveira (Hino da Campanha Missionária 2025)"
  },
  {
    "id": "hinario-liturgico-bacabal-238",
    "name": "É tempo do meu advento, da vinda surpresa no meio de vós",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=quk1H1da2Jo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "É tempo do meu advento, da vinda<br>surpresa no meio de vós<br>Por isso conclamo profetas que ao longo da<br>terra elevem sua voz<br>É tempo de um novo Isaías, que, atento aos<br>rumos da vida<br>Indique um caminho novo e a libertação<br>para todo o meu povo!",
      "Isaías, Isaías! Anuncia o Messias e<br>consola o povo meu anuncia o Messias e<br>consola o povo meu!"
    ],
    "hinario_numero": "238"
  },
  {
    "id": "hinario-liturgico-bacabal-239",
    "name": "Então, Jesus é missão, a Igreja é missão",
    "artist": "Final, Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=P_9QiAlRmog",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vivo a alegria de ser missionário<br>Recebi de Jesus esta linda missão<br>Mas a américa é grande e há pouco operário<br>Vou fazer romaria, fazer mutirão",
      "Então, Jesus é missão, a Igreja é<br>missão<br>Então, a vida é missão, o amor é<br>missão<br>Então, Jesus é missão, a Igreja é<br>missão<br>Então, nós somos missão, missão<br>local",
      "Vivo a alegria de ser missionário<br>Neste mundo marcado por tantas feridas<br>Há um povo que vive um duro calvário<br>Vou levar no meu barco a palavra da vida"
    ],
    "hinario_numero": "239"
  },
  {
    "id": "hinario-liturgico-bacabal-241",
    "name": "Ide e fazei discípulos meus ide e fazei discípulos meus",
    "artist": "Final, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=bU_Mnxd2Nd4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ide e fazei discípulos meus<br>Ide e fazei discípulos meus<br>Ide, ide e fazei discípulos meus em<br>todas as nações",
      "Ide pelo mundo e a todos proclamai que a<br>graça do batismo nos faz ressuscitados",
      "Vamos pelo mundo seguindo a ti Senhor<br>És nossa liberdade<br>Ó Cristo Redentor"
    ],
    "hinario_numero": "241",
    "hinario_creditos": "L.: Telles Ramon do Nascimento; M.: Telles Ramon do Nascimento"
  },
  {
    "id": "hinario-liturgico-bacabal-243",
    "name": "Jubilosos vos saudamos grande servo do Senhor",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=HEG1VQc384o",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Jubilosos vos saudamos,<br>Grande servo do Senhor,<br>Santo antonio nesta vida<br>Sois o nosso protetor.",
      "Santo Antônio, rogai por nós<br>Santo Antônio, rogai por nós",
      "Entre os santos que já reinam<br>Gloriosos lá no céu,<br>Sois constante despenseiro<br>Dos mais ricos dons de Deus.",
      "Ao menino-deus nos braços<br>Nossos rogos transmiti,<br>Ah! Valei-nos sempre, sempre<br>E a Jesus nos conduzir."
    ],
    "hinario_numero": "243"
  },
  {
    "id": "hinario-liturgico-bacabal-244",
    "name": "Lembra, Senhor, o teu amor, fiel para sempre",
    "artist": "Final, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=L0k50gYmxeA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Lembra, Senhor, o teu<br>Amor, fiel para sempre<br>Que os inimigos não<br>Triunfem sobre o povo<br>De suas angústias, ó,<br>Senhor, livra tua gente",
      "Senhor, meu Deus, a ti elevo a<br>Minha alma<br>Em ti confio que eu não seja<br>Envergonhado<br>Não se envergonhe quem em<br>Ti põe sua esperança<br>Mas sim quem nega por um<br>Nada sua fé",
      "Mostra-me, Senhor, os teus<br>Caminhos<br>E faz-me conhecer a tua estrada<br>Tua verdade me orienta e me<br>Conduza<br>PORQUE ÉS O DEUS DA minha salvação"
    ],
    "hinario_numero": "244"
  },
  {
    "id": "hinario-liturgico-bacabal-245",
    "name": "Maria de Nazaré Maria me cativou",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=Y8ved9AwQpA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=221",
    "letra_url": "",
    "content": [
      "Maria de Nazaré,<br>Maria me cativou<br>Fez mais forte a minha fé<br>E por filho me adotou<br>As vezes eu paro e fico a pensar<br>E sem perceber, me vejo a rezar<br>E meu coração se põe a cantar<br>Pra virgem de Nazaré",
      "Menina que Deus amou e escolheu<br>Pra mãe de Jesus, o Filho de Deus<br>Maria que o povo inteiro elegeu<br>Senhora e mãe do céu<br>Ave Maria<br>Ave Maria<br>Ave Maria<br>Mãe de Jesus",
      "Maria que eu quero bem,<br>Maria do puro amor<br>Igual a você, ninguém<br>Mãe pura do meu Senhor<br>Em cada mulher que a terra criou<br>Um traço de Deus Maria deixou<br>Um sonho de mãe Maria plantou<br>Pro mundo encontrar a paz",
      "Maria que fez o Cristo falar<br>Maria que fez Jesus caminhar<br>Maria que só viveu pra seu Deus<br>Maria do povo meu<br>Ave Maria<br>Ave Maria<br>Ave Maria<br>Mãe de Jesus"
    ],
    "hinario_numero": "245"
  },
  {
    "id": "hinario-liturgico-bacabal-246",
    "name": "Maria, mãe dos caminhantes ensina-nos a caminhar",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=n4bTphGz3js",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Maria, mãe dos caminhantes<br>Ensina-nos a caminhar<br>Nós somos todos viajantes<br>Mas é difícil sempre andar",
      "Fizeste longa caminhada<br>Para servir a isabel<br>Sabendo-te de Deus<br>Morada após teu sim a gabriel",
      "Depois de dura caminhada<br>Para a cidade de Belém<br>Não encontraste lá pousada<br>Mandaram-te passar além"
    ],
    "hinario_numero": "246"
  },
  {
    "id": "hinario-liturgico-bacabal-247",
    "name": "Meu bom José, meu bom José pobre carpinteiro lá de",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=nHskQ4Ys2hQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Meu bom José, meu bom José<br>Pobre carpinteiro lá de<br>Nazaré<br>Meu bom José, meu bom José<br>O santo do povo, modelo de<br>Fé",
      "Viveste num tempo em que o<br>Teu país<br>Sofria esmagado cansado<br>Infeliz<br>Debaixo do império romano<br>Opressor<br>O povo gemia e clamava de<br>Dor",
      "A hora bendita da libertação,<br>Soava na terra minando a<br>Opressão<br>Maria a tua noiva disposta<br>Aceitou<br>Ser mãe do menino divino<br>Senhor",
      "O sonho tão grande de ver<br>Libertada<br>A terra querida por ti<br>Habitada<br>A graça de Deus e a paixão pelo<br>Novo<br>Te fazem casar com a noiva do<br>Povo"
    ],
    "hinario_numero": "247"
  },
  {
    "id": "hinario-liturgico-bacabal-248",
    "name": "Ó do céu rainha, alegrai-vos! Aleluia!",
    "artist": "Final",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó do céu rainha, alegrai-vos! Aleluia!<br>Pois o vosso Filho venceu! Aleluia!",
      "Aleluia, Aleluia, Aleluia, Aleluia!<br>Aleluia, Aleluia, Aleluia, Aleluia!",
      "Quem, ó mãe, trouxestes no seio! Aleluia!<br>Renasceu do ventre da terra! Aleluia!",
      "Como havia dito o Cristo! Aleluia!<br>Ressurgiu deveras, ó mãe! Aleluia!"
    ],
    "hinario_numero": "248"
  },
  {
    "id": "hinario-liturgico-bacabal-249",
    "name": "O Espírito do Senhor o universo todo encheu.",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=c0U17mx8aXU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Espírito do Senhor,<br>O universo todo encheu.<br>Tudo abarca em seu saber,<br>Tudo enlaça em seu amor.",
      "Aleluia, Aleluia, Aleluia, Aleluia!",
      "Levanta-se Deus, cadê os inimigos?<br>Na sua presença parecem os iníquos!<br>São como fumaça que desaparece,<br>São cera no fogo, que logo derrete!",
      "Os justos se alegram diante de Deus<br>Cantai ao Senhor, vibrai, filhos seus!<br>Abri o caminho ao grão-cavaleiro,<br>Dançai diante dele, Senhor justiceiro."
    ],
    "hinario_numero": "249"
  },
  {
    "id": "hinario-liturgico-bacabal-251",
    "name": "Ó sant’ana e também são Joaquim olhem",
    "artist": "Final, Pós-comunhão",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Ó sant’ana e também são Joaquim olhem<br>Teu povo aqui reunidos/ agradecemos a ti<br>Avós queridos neste dia festivo de alegria",
      "Sant’ana e são Joaquim roguem por nós/<br>Pois por vós veio a mãe do Salvador/ com<br>Sant’ana e são Joaquim construamos<br>Mundo novo de irmãos",
      "Ó sant’ana e também são Joaquim vem<br>Caminhar com este povo sofrido/ todos<br>Juntos vamos acreditar/ Emanuel Deus<br>Conosco vem morar",
      "Ó sant’ana e também são Joaquim pais<br>de<br>Amor, esperança e fé / ó sant’ana e também<br>São abençoai todos nossos lavradores"
    ],
    "hinario_numero": "251"
  },
  {
    "id": "hinario-liturgico-bacabal-252",
    "name": "O Senhor fez em mim maravilhas e santo é o seu nome, e santo",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=KNn2AOk_ZAE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "O Senhor fez em mim maravilhas e<br>santo é o seu nome, e santo<br>É o seu nome! Magnificat!<br>Magnificat!",
      "Glorifica a minha alma ao Senhor. De<br>alegria eu exulto em Deus.<br>Pois sobre mim quis derramar seu amor.<br>Canto os louvores seus!",
      "De sua serva ele viu a pobreza. E<br>chamada serei de bendita. Feliz<br>Eu sou, amada pelo Senhor. Meu Deus e<br>meu Salvador",
      "Seu amor para sempre se estende. Sobre<br>todos aqueles que o temem.<br>É compaixão, misericórdia sem fim. Para<br>com o povo seu!",
      "Manifesta o poder do seu braço.<br>Orgulhosos, soberbos, dispersa.<br>Derruba os maus, o humilde eleva aos céus.<br>Senhor da história é Deus!",
      "Deus sacia de bens os famintos. Mas<br>despede os ricos sem nada<br>De coração acolhe o seu servidor. Fiel ao<br>seu grande amor!",
      "Glória ao Deus dos pequenos e pobres.<br>Que confiam a ele sua vida.<br>Pois cumprirá sua promessa de paz. Por<br>todas as gerações!"
    ],
    "hinario_numero": "252",
    "hinario_creditos": "M.: Ir. Miria T. Kolling"
  },
  {
    "id": "hinario-liturgico-bacabal-254",
    "name": "Pecador, agora é tempo de pesar e de temor",
    "artist": "Final, Cinzas",
    "youtube_url": "https://www.youtube.com/watch?v=qg82A1FnASQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Pecador, agora é tempo de pesar e de<br>temor:<br>Serve a Deus despreza o mundo, já não<br>sejas pecador! (bis)",
      "Neste tempo sacrossanto o pecado faz<br>horror:<br>Contemplando a cruz de Cristo, já não sejas<br>pecador! (bis)",
      "Vais pecando, vais pecando, vais de<br>horror em mais horror:<br>Filho, acorda dessa morte, já não sejas<br>pecador! (bis)",
      "Passam meses, passam anos, sem que<br>busques teu Senhor:<br>Como um dia para o outro, assim morre o<br>pecador! (bis)",
      "Pecador arrependido, pobrezinho<br>pecador,<br>Vem, abraça-te contrito com teu pai, teu<br>criador! (bis)",
      "Compaixão, misericórdia vos pedimos,<br>Redentor:<br>Pela virgem, mãe das dores, perdoai-nos,<br>Deus de amor! (bis)"
    ],
    "hinario_numero": "254"
  },
  {
    "id": "hinario-liturgico-bacabal-255",
    "name": "Pelas estradas da vida",
    "artist": "Final, Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=YmRwpO4OehI",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Pelas estradas da vida,<br>Nunca sozinho estás.<br>Contigo pelo caminho,<br>Santa Maria vai.",
      "Ó vem conosco, vem<br>Caminhar,<br>Santa Maria vem.<br>Ó vem conosco, vem<br>Caminhar,<br>Santa Maria vem.",
      "Mesmo que digam os<br>Homens,<br>Tu nada podes mudar<br>Luta por um mundo novo<br>De unidade e paz.",
      "Se pelo mundo os homens,<br>Sem conhecer-se vão,<br>Não negues nunca a tua<br>Mão<br>A quem te encontrar."
    ],
    "hinario_numero": "255"
  },
  {
    "id": "hinario-liturgico-bacabal-257",
    "name": "Quero ouvir teu apelo, Senhor ao teu chamado de amor responder",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=zqmYLwjOu-Q",
    "cifra_url": "https://www.moru.com.br/CIFRAS/cifras11.htm#_Toc186028257",
    "letra_url": "",
    "content": [
      "Quero ouvir teu apelo, Senhor<br>Ao teu chamado de amor responder<br>Na alegria te quero servir<br>E anunciar o teu reino de amor",
      "E pelo mundo eu vou<br>Cantando o teu amor<br>Pois disponível estou<br>Para servir-te, Senhor"
    ],
    "hinario_numero": "257"
  },
  {
    "id": "hinario-liturgico-bacabal-258",
    "name": "Rainha do céu, alegrai-vos, Aleluia.",
    "artist": "Final, Mariano",
    "youtube_url": "https://www.youtube.com/watch?v=qaT5IxQc8qU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Rainha do céu, alegrai-vos, Aleluia.<br>Quia quem meruísti portáre, alleluia;<br>Porque quem merecestes trazer em vosso<br>seio, Aleluia.<br>Resurréxit, sicut dixit, alleluia;<br>Ressuscitou como disse, Aleluia.<br>Ora pro nóbis deum, alleluia.<br>Rogai a Deus por nós, Aleluia.",
      "Gaude et lætáre, virgo Maria, alleluia.<br>Exultai e alegrai-vos, ó virgem Maria,<br>Aleluia.<br>Quia surréxit dóminus vere, alleluia.<br>Porque o Senhor ressuscitou<br>verdadeiramente, Aleluia.<br>Resurréxit, sicut dixit, alleluia;<br>Ressuscitou como disse, Aleluia.<br>Ora pro nóbis deum, alleluia.<br>Rogai a Deus por nós, Aleluia."
    ],
    "hinario_numero": "258",
    "hinario_creditos": "Gregoriano (Regina caeli)"
  },
  {
    "id": "hinario-liturgico-bacabal-260",
    "name": "Salve, ó mãe do nosso Redentor",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=O5EpzQXAJn4",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Salve, ó mãe do nosso Redentor,<br>Mãe de Deus e mãe do pecador.<br>Mãe da esperança e mãe da graça,<br>Mãe da alegria e mãe da paz,<br>Ó Maria, ó Maria!",
      "Intercede, dileta do amor<br>Por esta Igreja, por toda esta nação<br>Que em ti buscou modelo pra servir<br>Teu criador servindo seus irmãos,<br>Ó Maria!"
    ],
    "hinario_numero": "260"
  },
  {
    "id": "hinario-liturgico-bacabal-261",
    "name": "Salve Rainha",
    "artist": "Final, Pós-comunhão",
    "youtube_url": "https://www.youtube.com/watch?v=65AGwRisdoU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Salve rainha mãe de<br>Deus,<br>És senhora nossa Mãe,<br>Nossa doçura, nossa<br>Luz,<br>Doce virgem Maria.",
      "Nós a ti clamamos,<br>Filhos exilados,<br>Nós a ti voltamos<br>Nosso olhar<br>Confiante.",
      "Volta para nós, oh mãe,<br>Teu semblante de amor.<br>Dá-nos teu Jesus, oh<br>Mãe,<br>Quando a noite passar.",
      "Salve rainha mãe de<br>Deus,<br>És auxilio dos cristãos,<br>Oh mãe clemente, mãe<br>Piedosa,<br>Doce virgem Maria."
    ],
    "hinario_numero": "261",
    "hinario_creditos": "Pe. José Alves"
  },
  {
    "id": "hinario-liturgico-bacabal-262",
    "name": "Salve rainha mãe de misericórdia",
    "artist": "Final",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Salve rainha mãe de misericórdia<br>Vida doçura esperança nossa salve<br>A ti clamamos exilados filhos de eva<br>A ti suspiramos sofrendo gemendo e<br>chorado",
      "Eia pôs advogada nossa, esses seus olhos<br>misericordiosos<br>A nós volvei e depois deste desterro,<br>mostrai-nos Jesus<br>Bendito o fruto do teu ventre"
    ],
    "hinario_numero": "262"
  },
  {
    "id": "hinario-liturgico-bacabal-263",
    "name": "Santo Antônio, pregador do evangelho",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=68HFVNnPiPM",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Tantos anos já passaram pela história,<br>Tantos homens este mundo já esqueceu.<br>Mas alguém está presente na memória,<br>Porque vive para sempre junto a Deus.",
      "Santo Antônio, pregador do<br>evangelho,<br>Tanta gente escutou a tua voz,<br>Aproxima da verdade o nosso tempo,<br>Santo Antônio roga a Deus por todos<br>nós!",
      "És amigo do Senhor e dos pequenos,<br>Sempre atento a escutar o seu clamor.<br>Eras ontem o que és em nosso tempo,<br>Porque em ti Deus nos garante o seu amor."
    ],
    "hinario_numero": "263"
  },
  {
    "id": "hinario-liturgico-bacabal-264",
    "name": "São três reis que chegam lá do oriente",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=9dXmZfh0qpo",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=11",
    "letra_url": "",
    "content": [
      "São três reis que chegam lá do oriente<br>Para ver um rei que acaba de nascer.<br>Dizem que um é branco, o outro, cor de<br>jambo,<br>O outro rei é negro e que vieram ver.<br>O novo rei que nasceu, igual estrela no céu!",
      "E trazem ouro, incenso e mirra<br>Pra festejar o novo rei<br>Que tem poder e majestade,<br>Que vem do céu, que é de Deus,<br>Que vai sofrer, que vai morrer,<br>E que nos libertará.(bis)"
    ],
    "hinario_numero": "264"
  },
  {
    "id": "hinario-liturgico-bacabal-266",
    "name": "Teresinha, ó teresinha, recebei as nossas flores, aceitai com elas o hino, pela voz dos pecadores. Teresinha, ó teresinha, pelo amor do bom Jesus, impetrai nosso perdão ao Senhor que está na cruz. Impetrai nosso perdão ao Senhor que está na cruz.",
    "artist": "Final, Entrada",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Teresinha, ó teresinha, recebei as nossas<br>flores, aceitai com elas o hino, pela voz dos<br>pecadores. Teresinha, ó teresinha, pelo<br>amor do bom Jesus, impetrai nosso perdão<br>ao Senhor que está na cruz. Impetrai nosso<br>perdão ao Senhor que está na cruz.",
      "Teresinha, ó teresinha, teresinha de<br>Jesus, vinde dar as vossas graças, nos<br>banhar com vossa luz. Teresinha, ó<br>teresinha, casta flor celestial, ajudai a<br>mocidade para obter vida imortal. Ajudai a<br>mocidade para obter vida imortal.",
      "Teresinha, ó teresinha, de lisieux mimosa<br>flor, protegei os nossos lares, amparai-nos<br>com amor. Teresinha, ó teresinha, estendei<br>as mãos bondosas a lançar em nossa terra<br>perfumadas, lindas rosas. A lançar em<br>nossa terra perfumadas, lindas rosas.",
      "Teresinha, ó teresinha, transformai as<br>nossas dores, pelas graças e milagres em<br>formosas, gratas flores. Teresinha, ó<br>teresinha, hoje, sempre, o ano inteiro,<br>lembrarão vossos favores com amor os<br>brasileiros. Lembrarão vossos favores com<br>amor os brasileiros."
    ],
    "hinario_numero": "266"
  },
  {
    "id": "hinario-liturgico-bacabal-267",
    "name": "Toda a Igreja unida celebra a memória pascal do Cordeiro",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=BfHMZaccuFg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Toda a Igreja unida celebra<br>A memória pascal do Cordeiro<br>Irmanada com Pedro e com Paulo, que<br>seguiram a Cristo por primeiro!<br>Bendizei, louvai por Pedro, pela fé que<br>professou<br>Essa fé é a rocha firme da Igreja do Senhor.",
      "Toda a Igreja unida celebra<br>A memória pascal do Cordeiro<br>Irmanada com Pedro e com Paulo, que<br>seguiram a Cristo por primeiro!<br>Bendizei, louvai por Paulo, pelo empenho<br>na missão<br>O seu zelo do evangelho leva ao mundo a<br>salvação.",
      "Toda a Igreja unida celebra<br>A memória pascal do Cordeiro<br>Irmanada com Pedro e com Paulo, que<br>seguiram a Cristo por primeiro!<br>Alegrai-vos, neste dia, que o martírio<br>iluminou.<br>O triunfo destes santos nos confirme no<br>amor."
    ],
    "hinario_numero": "267",
    "hinario_creditos": "L.: Fr. José Moacyr Cadenassi; M.: Pe. Ney Brasil"
  },
  {
    "id": "hinario-liturgico-bacabal-268",
    "name": "Tu és a glória de Jerusalém! Ave Maria!",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=kDfO-znKKHg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Tu és a glória de<br>Jerusalém! Ave Maria!<br>És alegria de Israel! Ave<br>Maria!<br>Tu és a honra do nosso<br>Povo! Ave Maria!<br>És advogada dos<br>Pecadores! Ave Maria!"
    ],
    "hinario_numero": "268"
  },
  {
    "id": "hinario-liturgico-bacabal-269",
    "name": "Vem Senhor, vem nos salvar com teu povo vem caminhar.",
    "artist": "Final, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=0lEsW4qK5aU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Senhor, vem salvar teu povo,<br>Das trevas, da escravidão,<br>Só tu és nossa esperança,<br>És nossa libertação.",
      "Vem Senhor, vem nos salvar,<br>Com teu povo vem caminhar.<br>Vem Senhor, vem nos salvar,<br>Com teu povo vem caminhar.",
      "Contigo o deserto é fértil,<br>A terra se abre em flor,<br>Da rocha brota água viva,<br>Da treva nasce esplendor.",
      "Tu marchas à nossa frente,<br>És força, caminho e luz,<br>Vem logo salvar teu povo,<br>Não tardes, Senhor Jesus."
    ],
    "hinario_numero": "269",
    "hinario_creditos": "Hinário Litúrgico da CNBB"
  },
  {
    "id": "hinario-liturgico-bacabal-270",
    "name": "Vinde, cristãos, vinde à porfia",
    "artist": "Final, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=YNr-A_wnESQ",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vinde, cristãos, vinde à porfia<br>Hinos cantemos de louvor<br>Hinos de paz e de alegria<br>Hinos de anjos do Senhor",
      "Glória a Deus nas alturas<br>Glória a Deus nas alturas",
      "Foi nesta noite venturosa<br>Do nascimento do Senhor<br>Que anjos de voz harmoniosa<br>Deram a Deus o seu louvor",
      "Vinde juntar-vos aos pastores<br>Vinde com eles a Belém<br>Vinde correndo pressurosos<br>O Salvador que enfim nos vem"
    ],
    "hinario_numero": "270"
  },
  {
    "id": "hinario-liturgico-bacabal-271",
    "name": "Vitória! Tu reinarás! Ó cruz, tu nos salvarás!",
    "artist": "Final",
    "youtube_url": "https://www.youtube.com/watch?v=wuNYiZ69cuk",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vitória! Tu reinarás!<br>Ó cruz, tu nos salvarás! (bis)",
      "Nós vamos à cidade e lá eu irei sofrer.<br>Serei crucificado mais hei de reviver!",
      "Vocês não são do mundo, do mundo os<br>escolhi<br>Se o mundo os odeia, primeiro odiou a mim",
      "Vocês vão ter no mundo, tristezas e<br>aflição<br>Mas eu venci o mundo coragem e vencerão."
    ],
    "hinario_numero": "271",
    "hinario_creditos": "L.: David Julien e Dom Carlos Alberto Navarro; M.: melodia eslava"
  },
  {
    "id": "hinario-liturgico-bacabal-272",
    "name": "A vós, ó Deus, louvamos a vós, Senhor, cantamos.",
    "artist": "Te Deum",
    "youtube_url": "https://www.youtube.com/watch?v=huSuAwhdzfg",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "A vós, ó Deus, louvamos,<br>A vós, Senhor, cantamos.<br>A vós, eterno Pai,<br>Adora toda a terra.",
      "A vós cantam os anjos,<br>Os céus e seus poderes:<br>Sois santo, santo, santo,<br>Senhor, Deus do universo!",
      "Proclamam céus e terra<br>A vossa imensa glória.<br>A vós celebra o coro<br>Glorioso dos apóstolos.",
      "Louva-vos dos profetas<br>A nobre multidão<br>E o luminoso exército<br>Dos vossos santos mártires.",
      "A vós por toda a terra<br>Proclama a santa Igreja,<br>Ó Pai onipotente,<br>De imensa majestade.",
      "E adora juntamente<br>O vosso Filho único,<br>Deus vivo e verdadeiro,<br>E ao vosso santo Espírito.",
      "Ó Cristo, Rei da glória, do Pai eterno<br>filho, nascestes duma virgem, a fim de nos<br>salvar.",
      "Sofrendo vós a morte,<br>Da morte triunfastes,<br>Abrindo aos que têm fé<br>Dos céus o reino eterno.",
      "Sentastes à direita de Deus,<br>Do Pai na glória.<br>Nós cremos que de novo<br>Vireis como juiz.",
      "Portanto, vos pedimos:<br>Salvai os vossos servos,<br>Que vós, Senhor, remistes<br>Com sangue precioso.",
      "Fazei-nos ser contados,<br>Senhor, vos suplicamos,<br>Em meio a vossos santos<br>Na vossa eterna glória."
    ],
    "hinario_numero": "272",
    "hinario_creditos": "L.: Liturgia das Horas; M.: Marcela Buback"
  },
  {
    "id": "hinario-liturgico-bacabal-274",
    "name": "Chama viva da minha esperança",
    "artist": "Hino, Final",
    "youtube_url": "https://www.youtube.com/watch?v=o_eDx5yxXzo",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Chama viva da minha esperança,<br>Este canto suba para ti!<br>Seio eterno de infinita vida,<br>No caminho eu confio em ti! (bis)<br>Toda a língua, povo e nação<br>Tua luz encontra na palavra.<br>Os teus filhos, frágeis e dispersos<br>Se reúnem no teu filho amado.",
      "Chama viva da minha esperança,<br>Este canto suba para ti!<br>Seio eterno de infinita vida,<br>No caminho eu confio em ti! (bis)<br>Deus nos olha, terno e paciente:<br>Nasce a aurora de um futuro novo.<br>Novos céus, terra feita nova:<br>Passa os muros, ‘spirito de vida.",
      "Chama viva da minha esperança,<br>Este canto suba para ti!<br>Seio eterno de infinita vida,<br>No caminho eu confio em ti! (bis)<br>Ergue os olhos, move-te com o vento,<br>Não te atrases: Chega Deus, no tempo.<br>Jesus Cristo por ti se fez homem:<br>Aos milhares seguem o caminho."
    ],
    "hinario_numero": "274",
    "hinario_creditos": "Hino oficial do Jubileu 2025"
  },
  {
    "id": "hinario-liturgico-bacabal-275",
    "name": "Convertei-vos, povo meu do Senhor vamos lembrar.",
    "artist": "Cinzas",
    "youtube_url": "https://www.youtube.com/watch?v=9rD9k-w81Kk",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=230",
    "letra_url": "",
    "content": [
      "Converter ao evangelho,<br>Na palavra acreditar,<br>Caridade e penitencia,<br>Quem as cinzas abraçar.<br>Não esqueças: Somos pó<br>E ao pó vamos voltar. (bis)",
      "Não as vestes, mas o peito<br>O Senhor manda rasgar.<br>\"Jejuai, mudai de vida.<br>Em sua face a chorar.\"<br>Não esqueças: Somos pó<br>E ao pó vamos voltar. (bis)",
      "Quão bondoso é o nosso Deus<br>Inclinado a perdoar.<br>Quem dos males se arrepende,<br>Compaixão vai encontrar.<br>Não esqueças: Somos pó<br>E ao pó vamos voltar. (bis)",
      "Chora e diz o sacerdote<br>Entre a porta e o altar:<br>\"Pela vida do meu povo<br>Vão meus lábios suplicar.\"<br>Não esqueças: Somos pó<br>E ao pó vamos voltar. (bis)",
      "Convertei-vos, povo meu,<br>Do Senhor vamos lembrar.<br>Eis o tempo prometido<br>As ovelhas vem salvar.<br>Não esqueças: Somos pó<br>E ao pó vamos voltar. (bis)"
    ],
    "hinario_numero": "275",
    "hinario_creditos": "L.: Pe. Josenildo Nunes de Oliveira; M.: Pe. José Weber"
  },
  {
    "id": "hinario-liturgico-bacabal-276",
    "name": "Entre o pórtico e o altar chorando dirão os",
    "artist": "Cinzas",
    "youtube_url": "https://www.youtube.com/watch?v=hSM5nSdZXQA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Entre o pórtico e o altar,<br>Chorando dirão os<br>Sacerdotes, ministros do<br>Senhor:<br>Poupai, Senhor nosso Deus,<br>Poupai vosso povo<br>E não fecheis, Senhor,<br>Os lábios que vos louvam.",
      "Tende piedade, ó meu Deus,<br>Misericórdia!<br>Na imensidão de vosso amor,<br>Purificai-me!<br>Lavai-me todo inteiro do<br>Pecado,<br>E apagai completamente a<br>Minha culpa!",
      "Eu reconheço toda a minha<br>Iniquidade,<br>O meu pecado está sempre à<br>Minha frente.<br>Foi contra vós, só contra<br>Vós, que eu pequei,<br>E pratiquei o que é mau aos<br>Vossos olhos!",
      "Mostrais assim quanto sois<br>Justo na sentença,<br>E quanto é reto o<br>Julgamento que fazeis.<br>Vede, Senhor, que eu nasci na<br>Iniquidade<br>E pecador já minha mãe me<br>Concebeu.",
      "Mas vós amais os corações<br>Que são sinceros,<br>Na intimidade me ensinais<br>Sabedoria.<br>Aspergi-me e serei puro do<br>Pecado,<br>E mais branco do que a neve<br>Ficarei.",
      "Fazei-me ouvir cantos de<br>Festa e de alegria,<br>E exultarão estes meus ossos<br>Que esmagastes.<br>Desviai o vosso olhar dos<br>Meus pecados<br>E apagai todas as minhas<br>Transgressões!"
    ],
    "hinario_numero": "276",
    "hinario_creditos": "Antífona do Gradual Romano · M.: Marcela Buback"
  },
  {
    "id": "hinario-liturgico-bacabal-277",
    "name": "Espírito criador! Com o Pai fazeis fecundo",
    "artist": "Unção (Crisma), Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=kwd_qDa4ckU",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Espírito criador!<br>Com o Pai fazeis fecundo<br>O solo imenso do mundo<br>Pra nos dar trigo e flor.<br>Bendito sois noite e dia<br>Por tão grande doação<br>Fonte sem fim de alegria<br>São matérias pro nosso pão.",
      "Espírito criador!<br>Foi dom de vossa bondade<br>Encher-nos de habilidade,<br>Pro trabalho Senhor.<br>Com o Pai vós sois bendito,<br>Porque dais à nossa mão<br>Com poder que é quase infinito,<br>Continuar a criação.",
      "Espírito criador!<br>Bendito sempre sejais!<br>Por tudo isso, e bem mais,<br>Pelo imenso dom do amor.<br>Pela força no terreno,<br>Pelo dom de fazer pão,<br>Por esse impulso sereno<br>Pra nos pôr em comunhão."
    ],
    "hinario_numero": "277",
    "hinario_creditos": "M.: Ir. Míria T. Kolling"
  },
  {
    "id": "hinario-liturgico-bacabal-278",
    "name": "Espírito de Deus enviai dos céus",
    "artist": "Sequência",
    "youtube_url": "https://www.youtube.com/watch?v=NbbgMejbwPg",
    "cifra_url": "https://www12.senado.leg.br/institucional/ouvidoria/arquivos-pdfs/teste-de-pdf#page=221",
    "letra_url": "",
    "content": [
      "Espírito de Deus,<br>Enviai dos céus<br>Um raio de luz!<br>Vinde, pai dos pobres,<br>Dai aos corações<br>Vossos sete dons.",
      "Consolo que acalma,<br>Hóspede da alma,<br>Doce alívio, vinde!<br>No labor, descanso;<br>Na aflição, remanso;<br>No calor, aragem.",
      "Enchei, luz bendita,<br>Chama que crepita,<br>O íntimo de nós!<br>Sem a luz que acode,<br>Nada o homem pode,<br>Nenhum bem há nele.",
      "Ao sujo, lavai;<br>Ao seco, regai;<br>Curai o doente.<br>Dobrai o que é duro,<br>Guiai no escuro,<br>O frio aquecei.",
      "Dai à vossa Igreja,<br>Que espera e deseja,<br>Vossos sete dons.<br>Dai, em prêmio ao forte,<br>Uma santa morte,<br>Alegria eterna. Amém!"
    ],
    "hinario_numero": "278",
    "hinario_creditos": "M.: Ir. Míria T. Kolling"
  },
  {
    "id": "hinario-liturgico-bacabal-279",
    "name": "Espírito Santo de Deus Espírito Santo de Deus",
    "artist": "Unção (Crisma)",
    "youtube_url": "https://www.youtube.com/watch?v=01AFklebP14",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Espírito Santo de Deus<br>Espírito Santo de Deus<br>Vem sobre nós (bis)",
      "Vem Espírito Santo de Deus<br>E envia do céus sobre nós tua luz",
      "Vem, óh pai dos pobres, doador de todos<br>dons<br>Luz dos corações<br>Hóspede da alma, perfeito consolo<br>Doce alívio, vem sobre nós",
      "Sem a tua força, nada pode o homem<br>Luz bendita, enche o nosso coração<br>Na aflição conforto.<br>Na fadiga repouso<br>Santo Espírito vem sobre nós",
      "Lava o que é sujo, cura o que é doente; no<br>escuro vem nos guiar<br>Dobra o que é duro, aquece no frio, na<br>aridez vem nos regar<br>Dá a tua Igreja os teus sete dons, da alegria<br>eterna participar<br>Amém, amém"
    ],
    "hinario_numero": "279"
  },
  {
    "id": "hinario-liturgico-bacabal-280",
    "name": "Kyrie, eleison. Kyrie, eleison.",
    "artist": "Ladainha",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Kyrie, eleison. Kyrie, eleison.<br>Christe, eleison. Christe, eleison.<br>Kyrie, eleison. Kyrie, eleison.",
      "Santa Maria, Mãe de Deus, rogai por<br>nós.<br>São Miguel e Santos Anjos,<br>São José e João Batista,<br>São Pedro e São Paulo,<br>São Tiago e São João,<br>Santo André e São Felipe,<br>Bartolomeu e São Mateus,<br>São Tomé e São Simão,",
      "Todos os santos de Deus, rogai por<br>nós.",
      "São Judas Tadeu, rogai por nós.<br>São Matias e Estevão,<br>Santa Ana e São Joaquim,<br>Santa Maria Madalena,<br>Inácio e Lourenço,<br>Felicidade e Perpétua,<br>São Brás e São Basílio,<br>São Martinho e São Bento,<br>Todos os santos de Deus, rogai por<br>nós.",
      "Santa Inês e São Gregório, rogai por<br>nós.<br>Agostinho e Atanásio,<br>São Francisco de Assis,<br>São Domingos de Gusmão,<br>São Francisco Xavier,<br>São João Maria Vianney,<br>Catarina de Sena,<br>Santa Teresa de Jesus,<br>Todos os santos de Deus, rogai por<br>nós.",
      "São José de Anchieta, rogai por nós.<br>Santo Antônio Galvão,<br>Santa Madre Paulina,<br>Santa Rosa de Lima,<br>São Oscar Romero,",
      "Santa Teresa de Calcutá,<br>Santa Dulce dos pobres,<br>São Juan Diego,<br>Todos os santos de Deus, rogai por<br>nós.",
      "Sede-nos propício, ouvi-nos, Senhor<br>E Livrai-nos do mal,<br>E de todo o pecado,<br>E da morte eterna,<br>Pela vossa encarnação,<br>Morte e Ressurreição,<br>E pela efusão do Espírito Santo,<br>Apesar dos nossos pecados,",
      "Se houver BATISMO:",
      "Dai, ó Senhor, a vida nova, ouvi-nos,<br>Senhor<br>aos que chamastes ao Batismo,<br>e santificai-nos esta água,<br>de onde renascem vossos filhos,",
      "Ó Cristo, ouvi-nos, Cristo, ouvi-nos!<br>Ó Cristo, atendei-nos, Cristo,<br>atendei-nos!<br>Ó Cristo, ouvi-nos, Cristo, ouvi-nos!<br>Ó Cristo, atendei-nos, Cristo,<br>atendei-nos!",
      "Cristo, ouvi-nos, Cristo, atendei-nos."
    ],
    "hinario_numero": "280"
  },
  {
    "id": "hinario-liturgico-bacabal-281",
    "name": "Recupera-se o perdido rompe-se a dura prisão",
    "artist": "Responsório",
    "youtube_url": "https://www.youtube.com/watch?v=n1cEm113AaY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Se milagres desejais,<br>Recorrei a santo Antônio;<br>Vereis fugir o demônio<br>E as tentações infernais.",
      "Recupera-se o perdido,<br>Rompe-se a dura prisão<br>E no auge do furacão<br>Cede o mar embravecido.",
      "Todos os males humanos<br>Se moderam, se retiram,<br>Digam-no aqueles que o viram,<br>E digam-no os paduanos.",
      "Pela sua intercessão<br>Foge a peste, o erro, a morte,<br>O fraco torna-se forte<br>E torna-se o enfermo são.",
      "Glória ao Pai, e glória ao Filho<br>E ao Espírito Santo também<br>Glória ao Pai e glória ao Filho<br>Agora e sem fim, amém"
    ],
    "hinario_numero": "281"
  },
  {
    "id": "hinario-liturgico-bacabal-282",
    "name": "Santa teresinha, rogai por nós. Nossa padroeira, rogai, rogai por nós! Fiel ao evangelho, rogai por nós. Santa das missões, rogai, rogai por nós.",
    "artist": "Ladainha",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Santa teresinha, rogai por nós. Nossa<br>padroeira, rogai, rogai por nós! Fiel ao<br>evangelho, rogai por nós. Santa das<br>missões, rogai, rogai por nós.",
      "Piedosa carmelita, rogai por nós.<br>Exemplo para os jovens, rogai, rogai por<br>nós! Sofredora da Igreja, rogai por nós.<br>Teresinha de Jesus, rogai, rogai por nós.",
      "Estrela da Igreja, rogai por nós. Chuva de<br>rosas, rogai, rogai por nós! Castelo de paz,<br>rogai por nós. Caminho para Deus, rogai,<br>rogai por nós.",
      "Olhar carinhoso, rogai por nós.<br>Mensageira do amor, rogai, rogai por nós!<br>Esperança das almas perdidas, rogai por<br>nós. Rosa que nos fala de Deus, rogai, rogai<br>por nós.",
      "Santa humilde, rogai por nós. Esposa de<br>Jesus, rogai, rogai por nós! Sorriso do Pai<br>celeste, rogai por nós. Teresinha do menino<br>Jesus, rogai, rogai por nós. Teresinha do<br>menino Jesus, rogai, rogai por nós."
    ],
    "hinario_numero": "282"
  },
  {
    "id": "hinario-liturgico-bacabal-283",
    "name": "Santo Antônio, rogai por nós! Intercedei a Deus por nós!",
    "artist": "Ladainha, Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=AWHb5OdgvsA",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Santo Antônio, rogai por nós!<br>Intercedei a Deus por nós!",
      "Pregador do evangelho - intercedei!<br>Pelo povo abandonado - intercedei!<br>Para sermos mensageiros - intercedei!<br>Da justiça e da esperança - intercedei!",
      "Mestre sábio da verdade - intercedei!<br>Pela Igreja peregrina - intercedei!<br>Pelos jovens namorados - intercedei!<br>Pelos lares em perigo - intercedei!",
      "Vós, irmão dos pequeninos - intercedei!<br>Pelos pobres e doentes - intercedei!<br>Pelos tristes e abatidos - intercedei!<br>Pelos povos oprimidos - intercedei!",
      "Para o mundo ser mais justo - intercedei!<br>Pela paz da humanidade - intercedei!<br>Para sermos mais fraternos - intercedei!<br>Para acharmos o perdido - intercedei!"
    ],
    "hinario_numero": "283"
  },
  {
    "id": "hinario-liturgico-bacabal-284",
    "name": "Senhor, tende piedade de nós",
    "artist": "Ladainha, Pós-comunhão, Oferendas",
    "youtube_url": "https://www.youtube.com/watch?v=e0fq1CDoAMY",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Senhor, tende piedade de nós<br>(bis)<br>Ó Cristo, tende piedade de nós<br>(bis)<br>Senhor, tende piedade de nós<br>(bis)",
      "Sant’ana e são Joaquim, rogai<br>Por nós! Ó vós,<br>Pais da imaculada, / rogai por<br>Nós!<br>Ó vós, avós de Jesus Cristo, /<br>Rogai por nós!<br>Ó vós pais de amor e caridade, /<br>Rogai por nós!",
      "Sant’ana, árvore fecunda, /<br>Rogai por nós!<br>São Joaquim homem de fé, /<br>Rogai por nós!<br>Sant’ana, descendente de reis, /<br>Rogai por nós!<br>São Joaquim sacerdote do<br>Templo, / rogai por nós!",
      "Sant’ana de celeste orvalho /<br>Rogai por nós!<br>Sant’ana de esplendente<br>Alvura / rogai por nós!<br>Sant’ana, vaso cheio de graça /<br>Rogai por nós!<br>São Joaquim modelo de<br>Paciência / rogai por nós!",
      "Sant’ana e são Joaquim, rogai<br>Por nós<br>Por todos nossos avós/ rogai<br>Por nós!<br>Por todos os nossos enfermos, /<br>Rogai por nós!<br>Por todas nossas famílias, /<br>Rogai por nós!",
      "Sant’ana, consolo das esposas, /<br>Rogai por nós!<br>Sant’ana, a mãe das viúvas, /<br>Rogai por nós!<br>Sant’ana, a mestra das virgens,<br>/ rogai por nós!<br>Sant’ana, porto dos<br>Navegantes, / rogai por nós!",
      "Cristo, ouvi-nos! Cristo, ouvi-<br>Nos!<br>Cristo, atendei-nos! Cristo,<br>Atendei-nos!"
    ],
    "hinario_numero": "284"
  },
  {
    "id": "hinario-liturgico-bacabal-286",
    "name": "Terra, exulta de alegria Louva teu pastor e guia",
    "artist": "Sequência",
    "youtube_url": "https://www.youtube.com/watch?v=XYDo2FwzvSE",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Terra, exulta de alegria<br>Louva teu pastor e guia<br>Com teus hinos, tua voz<br>Com teus hinos, tua voz",
      "Tanto possas, tanto ouses<br>Em louvá-lo não repouses<br>Sempre excede o teu louvor<br>Sempre excede o teu louvor",
      "Hoje a Igreja te convida<br>Ao pão vivo que dá vida<br>Vem com ela celebrar<br>Vem com ela celebrar",
      "Este pão, que o mundo creia<br>Por Jesus, na santa ceia<br>Foi entregue aos que escolheu<br>Foi entregue aos que escolheu",
      "Nosso júbilo cantemos<br>Nosso amor manifestemos<br>Pois transborda o coração<br>Pois transborda o coração",
      "Quão solene a festa, o dia<br>Que da santa Eucaristia<br>Nos recorda a instituição<br>Nos recorda a instituição",
      "Novo Rei e nova mesa<br>Nova Páscoa e realeza<br>Foi-se a páscoa dos judeus<br>Foi-se a páscoa dos judeus",
      "Era sombra o antigo povo<br>O que é velho cede ao novo<br>Foge a noite, chega a luz<br>Foge a noite, chega a luz",
      "O que o Cristo fez na ceia<br>Manda a Igreja que o rodeia<br>Repeti-lo até voltar<br>Repeti-lo até voltar",
      "Seu preceito conhecemos<br>Pão e vinho consagremos<br>Para a nossa salvação<br>Para a nossa salvação"
    ],
    "hinario_numero": "286",
    "hinario_creditos": "M.: Ir. Míria T. Kolling / José Acácio Santana"
  },
  {
    "id": "hinario-liturgico-bacabal-287",
    "name": "Vem, Espírito de Deus; vem Espírito Santo",
    "artist": "Unção (Crisma), Entrada",
    "youtube_url": "https://www.youtube.com/watch?v=01AFklebP14",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vem, Espírito de Deus; vem Espírito<br>Santo<br>Manda teu fogo, dá-nos teu poder!<br>(bis)",
      "Vem, Espírito Santo, és a luz infinita<br>Tua glória sublime nos envia do céu",
      "Fonte de água viva, és a eterna esperança<br>Nossas vidas te damos, vem nos acalentar",
      "Testemunha fiel, és a nossa verdade<br>Juntos proclamaremos: Cristo ressuscitou!"
    ],
    "hinario_numero": "287"
  },
  {
    "id": "hinario-liturgico-bacabal-288",
    "name": "Vem, santo Espírito",
    "artist": "Unção (Crisma)",
    "youtube_url": "",
    "cifra_url": "",
    "letra_url": "",
    "content": [
      "Vem, santo Espírito (bis)",
      "És intercessor, dom de Deus Altíssimo, o<br>fogo, a luz, o<br>Amor, vem, santo Espírito!",
      "Vem, generoso Espírito, vem a nós, pai<br>dos pobres! Vem,<br>Luz dos corações! Vem, santo Espírito!",
      "Tu, perfeito auxiliador, suave consolação,<br>em nossa alma faze habitar a paz! No<br>sofrimento, tu és repouso, na provação, és<br>força; na tristeza, és consolação. Vem, santo<br>Espírito!<br>Momento da unção",
      "Luz benfazeja, a nós que somos fiéis a ti,<br>penetra o coração!<br>Vem, santo Espírito!",
      "Nosso inimigo, repeli; dai-nos logo a tua<br>paz; vem e enche os corações!<br>Vem, santo Espírito!",
      "Tendo um guia como tu evitaremos todo<br>mal. És intercessor, dom de Deus, a fonte<br>viva, fogo, amor, alegria da alma. E<br>reconforta-nos sempre.<br>Vem, santo Espírito!",
      "Sem tua presença, nada há no homem,<br>nada que seja puro.<br>Vem, santo Espírito!",
      "Nós te glorificamos e te louvamos, nos<br>deste a nobreza do<br>Pensar, do querer. Por ti nós fomos<br>vivificados. Vem, santo<br>Espírito!"
    ],
    "hinario_numero": "288"
  },
  {
    "id": "catanduvas-001",
    "name": "Vem oh! Água viva",
    "artist": "Flavinho",
    "youtube_url": "https://www.youtube.com/watch?v=7YxqUc7RpyY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=7",
    "letra_url": "",
    "content": [
      "Batiza-me Senhor no Teu Espírito<br>Pois minh alma sedenta está. (2X)",
      "Vem oh! Água viva , oh! Água pura<br>Fecundar meu coração.<br>Vem oh! Água viva , oh! Água pura<br>Transformar meu coração.",
      "Cura-me Senhor no Teu Espírito<br>Pois meu coração ferido está. (2X)",
      "em oh! Água viva , oh! Água pura..."
    ]
  },
  {
    "id": "catanduvas-002",
    "name": "É justo",
    "artist": "Alexandre Pivato",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=8",
    "letra_url": "",
    "content": [
      "É justo que eu te louve<br>Pois para mim é cura e salvação<br>É justo que eu te louve<br>Pois pra Ti, é prova do meu amor",
      "Posso louvar ao Senhor<br>Posso adorar ao meu criador<br>Posso cantar ao Senhor<br>Pois estou entregue ao seu amor (2X)",
      "É justo que eu te louve...",
      "Posso louvar ao Senhor..."
    ]
  },
  {
    "id": "catanduvas-003",
    "name": "Mãe Fiel",
    "artist": "Marcos e Cintya de castro",
    "youtube_url": "https://www.youtube.com/watch?v=_EQUW0zHGpc",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=10",
    "letra_url": "",
    "content": [
      "Mostra-me o caminho<br>Mostra-me a luz, mostra-me Jesus",
      "Quando o anjo do Senhor apareceu<br>A mais humilde serva disse sim a Deus<br>Então nasceu o Rei<br>Então nasceu Jesus<br>Vida e salvação que me redime pela cruz<br>Salve, oh! Rainha Imaculada",
      "Mãe da Igreja e minha advogada<br>Consola os pecadores, virgem fiel<br>Roga por mim, oh! Mãe de Deus<br>E leva-me ao céu<br>Tua graça me envolve e aquece<br>Teu amor me conduz e fortalece",
      "Pois contigo, oh! Mãe Maria quero estar<br>E nas minhas aflições, em Ti eu posso confiar"
    ]
  },
  {
    "id": "catanduvas-004",
    "name": "Confia em mim",
    "artist": "Vida Reluz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=11",
    "letra_url": "",
    "content": [
      "Vem, que a tempestade já não pode te abalar<br>A segurança em meu barco encontrarás<br>Confia em mim o meu amor te abrigará",
      "Sei que angustiado, o coração se endureceu<br>Mas eu entendo tudo o que te aconteceu<br>Ainda é tempo de voltar para o teu Deus",
      "Não tenhas medo, poís eu estou aqui!<br>É o teu Senhor quem diz<br>Quero guiar os passos teus<br>Vem, entrega-te então<br>Farei morada em teu coração<br>E quando anoitecer",
      "Cansado eu te encontrar<br>No silêncio teu eu irei te consolar<br>Nos braços meus descansarás<br>Forças te darei, forças te darei"
    ]
  },
  {
    "id": "catanduvas-005",
    "name": "Virgem do silêncio",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=12",
    "letra_url": "",
    "content": [
      "Nossa Senhora virgem do silêncio<br>Quero sempre te amar<br>Deitar no teu colo, sentir teu perfume<br>Teu carinho materno ganhar (2x)",
      "Lágrimas de sangue nos teus olhos<br>Estigma e martírio da alma<br>Mãezinha, minha vida<br>Pra igreja quero me consumir",
      "Quero estar ao teu lado na cruz<br>Sofrendo as dores de Jesus<br>E dizer que na loucura<br>Da cruz vou seguir",
      "Nossa Senhora, virgem do silêncio..."
    ]
  },
  {
    "id": "catanduvas-006",
    "name": "E sou o que sou",
    "artist": "Rildo Barros, Elaine Mendonça e Elisângela Barros · DOM",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=13",
    "letra_url": "",
    "content": [
      "Eu Sou o que Sou<br>Sou o Deus de amor<br>Estou aqui pra te curar",
      "Vem a Mim<br>Dá-me tuas tristezas<br>Tuas dores e o teu coração<br>Te amo, és precioso<br>Teu nome gravado está em Minhas mãos",
      "Vai, meu filho vai, pois curado estás"
    ]
  },
  {
    "id": "catanduvas-007",
    "name": "Imagem e semelhança",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=15",
    "letra_url": "",
    "content": [
      "Se alguém duvidar de ti dizendo que não a.....mas<br>E pelos erros teus, julgar o teu viver<br>Não desanimes, não. Deus vê teu cora.......ção<br>A menor intenção de ser melhor já é amor<br>Desde um sorriso a um olhar, sim é amor<br>Se à imagem e semelhança do Amor foste criado,",
      "Então dos teus atos o mais sincero e natural é o teu amar<br>Eu pergunto se existe alguém aqui que nunca falhou na vida<br>Ou arrependido quis voltar atrás?<br>Não importa se tu és pecador que às vezes sem forças quer lutar<br>O caminho de Deus é teu lugar<br>Jesus disse: “Ninguém te condenou? Nem mesmo eu condeno a ti.",
      "Vai e não tornes a pecar”<br>Todo ouro do mundo não pode comprar o que tu tens pra dar<br>Precioso és ao teu Senhor. Toma posse comigo e diz:<br>Deus me ama! Sou capaz de amar<br>Pois Deus me ama! Eu nasci pra amar"
    ]
  },
  {
    "id": "catanduvas-008",
    "name": "Estar contigo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=16",
    "letra_url": "",
    "content": [
      "Grande mistério de amor<br>Tão verdadeiro e tão singelo<br>Se fez tão pequeno neste simples pão<br>É todo alimento de minh’alma",
      "Neste momento santo, que alegria é te encontrar<br>E te sentir tocando em mim, me transformando<br>Quero dizer te amo, meu Jesus<br>Teu gesto humilde vem me ensinar<br>Me revelando como devo andar...<br>Estar contigo"
    ]
  },
  {
    "id": "catanduvas-009",
    "name": "Hoje é tempo de louvar a Deus",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=dZYvr_7hbW0",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=17",
    "letra_url": "",
    "content": [
      "Hoje é tempo de louvar a Deus, em nós agora habita o Seu Espírito.",
      "Então é só cantar e a Cristo exaltar, e sua glória encherá este lugar.<br>Vem louvar, vem louvar. Vem louvar, vem louvar.",
      "No meio dos louvores Deus habita, é seu prazer cumprir o que nos diz.",
      "Então é só cantar e a Cristo exaltar, e sua glória encherá este lugar.<br>Vem louvar, vem louvar. Vem louvar, vem louvar."
    ]
  },
  {
    "id": "catanduvas-010",
    "name": "Já é tempo de amar",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=19",
    "letra_url": "",
    "content": [
      "Já é tempo de amar, de ver a fé crescer<br>E deixar brotar a paz no coração<br>Todos querem ter amor, mas precisam descobrir<br>Que o amor está presente em cada irmão",
      "Um sorriso e uma canção de amor<br>A ternura de um olhar<br>Quantos sonhos e esperança em ter<br>Simplesmente um coração<br>Olha bem ao teu redor a ternura de uma flor<br>Que desabrochou em meio a criação",
      "Grande prova de amor, de um Deus que tudo fez<br>Pra te ver feliz vivendo em comunhão<br>Volta o teu olhar ao céu e vê quão grande amor<br>Há na imensidão... A vida é uma lição<br>Vem, que o sol já fez brilhar a luz do amanhecer<br>Vamos despertar unidos como irmãos"
    ]
  },
  {
    "id": "catanduvas-011",
    "name": "Eu tenho paz como um rio",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=20",
    "letra_url": "",
    "content": [
      "Eu tenho paz como um rio, eu tenho paz como um rio<br>Eu tenho paz como um rio em meu ser<br>Eu tenho paz como um rio, eu tenho paz como um rio<br>Eu tenho paz como um rio em meu ser.",
      "Eu tenho amor como um rio, eu tenho amor como um rio<br>Eu tenho amor como um rio em meu ser<br>Eu tenho amor como um rio, eu tenho amor como um rio<br>Eu tenho amor como um rio em meu ser.",
      "Eu tenho gozo como um rio, eu tenho gozo como um rio<br>Eu tenho gozo como um rio em meu ser<br>Eu tenho gozo como um rio, eu tenho gozo como um rio<br>Eu tenho gozo como um rio em meu ser.",
      "Eu tenho paz, amor e gozo como um rio<br>Eu tenho paz amor e gozo como um rio<br>Eu tenho paz, amor e gozo como um rio em meu ser"
    ]
  },
  {
    "id": "catanduvas-012",
    "name": "Toque de Deus",
    "artist": "Vida Reluz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=21",
    "letra_url": "",
    "content": [
      "O que você está sentindo<br>É toque de Deus<br>O que está acontecendo aqui<br>É ação de Deus",
      "Abra o coração pra receber o amor que Deus lhe dá<br>Ele está aqui bem junto a nós, transformando nosso viver<br>Rendei glória a Deus com grande amor<br>Ele é digno de todo louvor<br>Exaltai a Deus e o bendizei<br>Aleluia ao grande Rei!",
      "Se você sente a paz e chora é graça de Deus<br>Se a tristeza vai chegando ao fim é força de Deus",
      "Abra o coração..."
    ]
  },
  {
    "id": "catanduvas-013",
    "name": "Jóia Rara",
    "artist": "Felipe Souza",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=22",
    "letra_url": "",
    "content": [
      "Este é o momento de mais pura doação<br>De quem sabe amar como ninguém jamais amou<br>Ele nos dá sua vida, o seu plano de amor nos revela.<br>É alimento da alma o pão que desceu do céu,<br>Nos dá o seu corpo e seu sangue para a nossa comunhão.",
      "Jesus, tu és a jóia mais rara, fonte de vida que não se acaba.<br>Te entrego todo o meu ser em gratidão, permanece em mim com teu amor<br>Teu amor infinito, sela em mim a tua salvação."
    ]
  },
  {
    "id": "catanduvas-015",
    "name": "Eu louvarei",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=24",
    "letra_url": "",
    "content": [
      "Eu louvarei, eu louvarei, eu louvarei, eu louvarei, eu louvarei o meu Senhor.<br>Eu louvarei, eu louvarei, eu louvarei, eu louvarei, eu louvarei o meu Senhor.",
      "João viu o número dos redimidos e todos louvavam o Senhor.<br>Uns oravam, outros cantavam e todos louvavam o Senhor. REFRÃO",
      "Todos unidos, alegres cantavam glória e louvores ao Senhor,<br>Glória ao Pai, glória ao Filho, glória ao Espírito de Amor. REFRÃO",
      "Somos filhos de Ti Pai Eterno, Tu nos criaste por amor,",
      "Nós te adoramos, te bendizemos e todos cantamos teu louvor . REFRÃO"
    ]
  },
  {
    "id": "catanduvas-017",
    "name": "Por isso eu te louvo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=27",
    "letra_url": "",
    "content": [
      "Senhor, quando eu estou perto de ti<br>A alegria brota em meu coração<br>Nada continua como era antes<br>A tristeza logo vai chegando ao fim",
      "Algo novo em minha vida realizas<br>Restaurando-me com teu imenso amor<br>Tudo isso eu posso ter na minha vida<br>Na presença preciosa do Senhor",
      "Hoje eu sei que fui criado pra te amar<br>O meu coração pertence ao Senhor<br>Toda vez que em tua casa venho celebrar<br>Se Renova no altar a maior prova de amor",
      "Por isso eu te louvo de todo o coração<br>Te dar minha vi__da é minha gratidão<br>Dá-me tuas bênçãos, derrama tua graça em mim, Senhor (2X)",
      "(Repete inteir"
    ]
  },
  {
    "id": "catanduvas-019",
    "name": "Eu creio nas promessas",
    "artist": "Martín Valverde",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=29",
    "letra_url": "",
    "content": [
      "Eu creio nas promessas de Deus<br>Eu creio nas promessas de Deus<br>Eu creio nas promessas do meu Senhor (2x)",
      "Se sou fiel no pouco, Ele me confiará mais<br>Se sou fiel no pouco, meus passos guiará.",
      "Eu creio na misericórdia de Deus<br>Eu creio na misericórdia de Deus<br>Eu creio na misericórdia do meu Senhor.(2x)",
      "Eu creio no amor de Deus...",
      "Eu creio na palavra de Deus..."
    ]
  },
  {
    "id": "catanduvas-021",
    "name": "Deus é mais",
    "artist": "Nelsinho Corrêa",
    "youtube_url": "https://www.youtube.com/watch?v=BE2ZbbzbFYE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=31",
    "letra_url": "",
    "content": [
      "Deus é mais, Deus é mais, Deus é mais que eu<br>Deus é mais, Deus é mais, Deus é mais que tudo.",
      "Deus é mais Forte que minha fraqueza<br>Deus é mais Santo que minha impureza<br>Deus é mais Justo que minha injustiça<br>Deus é mais, Deus é mais.",
      "Deus é mais Amor do que minhas mágoas<br>Deus é mais Sorriso do que minhas lágrimas<br>Deus é mais Tudo que não consigo ser ainda<br>Deus é o Ponto de chegada, Deus é o Ponto de partida. REFRÃO",
      "Deus é mais...<br>Deus é mais Coragem que meus medos<br>Deus é mais Transparente que os meus segredos<br>Deus me completa, Deus me levanta<br>Se vacila o meu passo, Deus é mais que o meu cansaço"
    ]
  },
  {
    "id": "catanduvas-022",
    "name": "Só por Ti Jesus",
    "artist": "Eugênio Jorge",
    "youtube_url": "https://www.youtube.com/watch?v=F5CVUg6KZko",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=32",
    "letra_url": "",
    "content": [
      "Só por Ti, Jesus, quero me consumir,<br>Como vela que queima no altar, me consumir de amor.<br>Só em Ti, Jesus, quero me derramar,<br>Como o rio se entrega ao mar, me derramar de amor. (2X)",
      "Pois Tu és o meu amparo, o meu refúgio,<br>és alegria de minh’alma.<br>Só em Ti repousa a minha esperança, não vacilarei,<br>e mesmo na dor, quero seguir até o fim."
    ]
  },
  {
    "id": "catanduvas-023",
    "name": "Fico feliz",
    "artist": "Aline Barros",
    "youtube_url": "https://www.youtube.com/watch?v=SzWOaesjFOg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=33",
    "letra_url": "",
    "content": [
      "Fico feliz em vir em Tua casa, erguer minha voz e cantar<br>Fico feliz em vir em Tua casa, erguer minhas mãos e adorar.(2x)",
      "Bendito é o Nome do Senhor, bendito é o Nome do Senhor.<br>Bendito é o Nome do Senhor pra sempre.",
      "Fico feliz em vir em Tua casa, erguer minha voz e cantar<br>Fico feliz em vir em Tua casa, erguer minhas mãos e adorar.(2x)",
      "Bendito é o Nome do Senhor, bendito é o Nome do Senhor.<br>Bendito é o Nome do Senhor pra sempre.",
      "Pra sempre, pra sempre, pra sempre"
    ]
  },
  {
    "id": "catanduvas-024",
    "name": "Doce Jesus",
    "artist": "Flavinho",
    "youtube_url": "https://www.youtube.com/watch?v=xhEYjQ6OkQ8",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=34",
    "letra_url": "",
    "content": [
      "Minha vida se modificou<br>Quando teu nome eu invoquei<br>Como brisa sobre mim pousou<br>Teu amor e tua luz",
      "Pude sentir tua doce Paz<br>Que me refaz xe me seduz",
      "Estende tua mão<br>Assim digo adeus a solidão<br>Por amor coloco minha vida<br>Sobre o teu altar",
      "Ó Doce Jesus"
    ]
  },
  {
    "id": "catanduvas-025",
    "name": "A Chave do coração",
    "artist": "Dalvimar Gallo",
    "youtube_url": "https://www.youtube.com/watch?v=6hYb6WB_bbg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=35",
    "letra_url": "",
    "content": [
      "Qual é a chave?<br>Qual é o segredo?<br>Que abre as portas do teu coração (2x)",
      "Porque não falar se Ele quer te ouvir<br>Porque se esconder se Ele está aqui<br>Porque não aceitar se Ele quer te dar<br>Porque insistir em resistir",
      "Pois Ele tem tanto pra te falar<br>Quer te amar te perdoar<br>Mais é você que tem que abrir<br>O coração",
      "Deixa Jesus te consolar<br>Deixa Jesus te abençoar<br>Deixa Jesus te dar a tua Salvação (2x)"
    ]
  },
  {
    "id": "catanduvas-026",
    "name": "Anjos de resgate",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=37",
    "letra_url": "",
    "content": [
      "Manda teus anjos sobre nós<br>E abençoa a todos que esperam em vós<br>Manda teus anjos pra nos ensinar<br>A te louvar e glorificar<br>Envia também Teu Espírito de paz e amor,<br>O meu coração tem sede do meu criador.",
      "Envia Senhor os teus anjos pra nos resgatar,<br>Pra nos proteger de todo mal, para nos guiar, Senhor.<br>Manda teus anjos...",
      "Quando acordo olho o céu e canto o meu louvor<br>De todas as manhãs Tu és o meu Senhor.<br>Levantai-Nos ó meu Deus e estende Tuas mãos,<br>Tu és o meu refúgio nas minhas opressões, Senhor.",
      "Confio em Vós, Revele Tua face para nós.<br>Levanta-Te, e põe o Teu escudo sobre nós."
    ]
  },
  {
    "id": "catanduvas-027",
    "name": "Amor que não se cansa",
    "artist": "Fábio de Melo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=38",
    "letra_url": "",
    "content": [
      "Se a tristeza te rouba as palavras<br>Se as razões se perderam no tempo<br>Relembrar as histórias passadas desperta saudades",
      "Se alguém prometeu te amar, mas depois partiu<br>Te deixando sem mesmo explicar, sem dizer adeus<br>Deus conhece a tua verdade e as saudades do teu coração<br>Em segredo teu Deus te espera, quer te consolar",
      "Então volta<br>Só Deus é amor que não passa e não passará<br>Então volta<br>Só Deus é resposta que vale a pena esperar<br>De amor vive o coração de Deus, de amor<br>Amor que não se cansa de amar"
    ]
  },
  {
    "id": "catanduvas-028",
    "name": "Vinho novo",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=39",
    "letra_url": "",
    "content": [
      "O amor me faz compreender<br>Que me basta o que vem de meu Deus<br>A graça que me sustenta<br>Vem do Espírito de Deus",
      "Então vem, Espírito Santo<br>Com tudo que tens e tudo que és<br>Oh! Oh! Vem, Espírito de Deus<br>Do alto de Tua casa<br>Traz vinho novo aos odres meus<br>E não me deixa esquecer",
      "Que o caminho que trilho é de cruz<br>E que apesar dos espinhos<br>A eterna vida me conduz",
      "Então vem..."
    ]
  },
  {
    "id": "catanduvas-029",
    "name": "Ave Maria",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=40",
    "letra_url": "",
    "content": [
      "Toda natureza faz ressoar<br>O teu canto de amor, oh! Mãe<br>Quando na visita do mensageiro<br>De Deus responderá, sim<br>Como uma resposta de gratidão<br>De amor, de alegria",
      "Hoje nós queremos mãe lhe cantar,<br>Nosso Ave Maria",
      "A....ve Mari.....a<br>A....ve Mari.....a"
    ]
  },
  {
    "id": "catanduvas-030",
    "name": "Eis aí Tua Mãe",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=42",
    "letra_url": "",
    "content": [
      "João era o discípulo amado de Jesus.<br>Em seu coração havia grande necessidade do seu amor.<br>Aos pés da cruz, vendo seu mestre partir.<br>Quanta solidão! Já não sabia aonde ir.<br>Disse Jesus: “Mulher eis aí o teu filho, filho eis aí tua mãe”.",
      "Se a saudade aperta ainda o teu coração<br>E a estrada deserta não parece ter fim.<br>Hoje deixo contigo força e direção.<br>Olha pra ela e espera por mim,<br>Não temas em recebê-la por mãe.<br>Será o teu consolo, teu colo materno",
      "Pois lá está o Esposo, ama-a, ama-a, ama-a.<br>Será o teu consolo, teu colo materno<br>Pois lá está o Esposo, ama-a, ama-a, ama-a<br>Ama-a, ama-a, ama-a.<br>Ama-a, ama-a, ama-a."
    ]
  },
  {
    "id": "catanduvas-031",
    "name": "Eu te chamo Jesus",
    "artist": "Maurinho",
    "youtube_url": "https://www.youtube.com/watch?v=N8lRhWAx0Xk",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=43",
    "letra_url": "",
    "content": [
      "Queria poder dizer em palavras o que eu sinto agora.<br>Queria poder dizer para todos que o Senhor<br>É meu amigo mais querido, minha história de amor.",
      "E quando eu ouço a Tua voz me chamando pelo nome<br>Eu sinto uma saudade, uma vontade de viver.",
      "E eu te chamo Jesus, venha viver junto a mim<br>Venha me dar essa vontade essa alegria de viver",
      "E eu te chamo Jesus, venha viver junto a mim<br>Venha me dar essa vontade essa alegria de viver."
    ]
  },
  {
    "id": "catanduvas-032",
    "name": "Amigos Pela Fé",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=44",
    "letra_url": "",
    "content": [
      "Quem me dará um ombro amigo quando eu precisar<br>E se eu cair, se eu vacilar, quem vai me levantar<br>Sou eu quem vai ouvir você quando o mundo não puder te entender.<br>Foi Deus quem te escolheu pra ser o melhor amigo que eu pudesse ter.",
      "Amigos pra sempre, dois amigos que nasceram pela fé.<br>Amigos pra sempre, para sempre amigos sim, se Deus quiser",
      "Quem é que vai me acolher na minha indecisão<br>Se eu me perder pelo caminho, quem me dará a mão<br>Foi Deus quem consagrou você e eu para sermos bons amigos num só coração<br>Por isso eu estarei aqui, quando tudo parecer sem solução",
      "Peço a Deus que te guarde<br>E te dê sua paz.",
      "Amigos pra sempre, dois amigos que nasceram pela fé.<br>Amigos pra sempre, para sempre amigos sim, se Deus quiser"
    ]
  },
  {
    "id": "catanduvas-033",
    "name": "Vem Santo Espírito",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=45",
    "letra_url": "",
    "content": [
      "Vem Santo Espírito, enche o meu coração<br>Sei que tenho sede, dai-me desta água sempre<br>Cura a minha vida, faz uma transformação<br>Lava-me na fonte do perdão.",
      "Eu não sei viver sem receber o amor que Tu tens pra me dar.<br>Para o Teu nome adorar.<br>Ó vem Senhor, mostra a Tua luz na força da oração.<br>Que teu Espírito Santo conduz.",
      "Ergo as mãos pro céu pra louvar a Ti<br>Senhor Deus de amor, com os anjos no céu.<br>Vou cantar, Senhor, pra Te adorar a minha vida te dar."
    ]
  },
  {
    "id": "catanduvas-034",
    "name": "Voltei, Senhor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=46",
    "letra_url": "",
    "content": [
      "Voltei pra te dizer, Senhor.<br>Estou aqui( e vim buscar)<br>E vim buscar o Teu perdão sem fim, consola o meu coração.",
      "Sei que errei fugindo, já não consigo mais seguir<br>Sem a Tua presença, não tenho mais motivos pra sorrir",
      "Perdoa o que eu fiz.",
      "Abre bem os teus braços assim, perdoa os pecados em mim<br>Fala pra mim que me ama, perdoa o que eu fiz.<br>Abre bem os teus braços assim, perdoa os pecados em mim<br>Fala pra mim que me ama (Intr.).",
      "Voltei pra lhe dizer, Jesus:<br>Eu vim aqui, pois(sei que só)<br>sei que só não sei viver. Enfim, Você está perto de mim.",
      "Abre bem os teus braços..."
    ]
  },
  {
    "id": "catanduvas-035",
    "name": "Coração Chagado",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=47",
    "letra_url": "",
    "content": [
      "Um dia falei com Deus, senti que Ele estava ali.<br>E tudo eu lhe entreguei e Ele me ouviu.",
      "Falei do meu coração, das coisas que eu vivi.<br>E em cada momento Deus sempre estava ali.",
      "Eu tentei encontrar a Tua paz, Deus de Amor.<br>Mas foi sua bondade, Senhor, que trouxe a paz no meu Redentor.<br>E no teu coração chagado estão minhas mãos.<br>Eu te peço, Senhor, liberta e renova o meu coração.",
      "Vou te dar o meu coração, entregar-me ao teu perdão,<br>Abraçar-te, deitar em tuas mãos,<br>Vou te dar o meu coração, Entregar-me ao teu perdão<br>Contemplar-te na minha oração. (Intr.)",
      "(repete inteira)"
    ]
  },
  {
    "id": "catanduvas-036",
    "name": "Toma meu ser",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=48",
    "letra_url": "",
    "content": [
      "De tudo o que sou<br>De toda minha vida<br>De todo o meu caminho és Senhor<br>De todos os meus planos<br>De toda minha vontade<br>Tu és meu Deus e Senhor",
      "Toma meu ser<br>E tudo o que tenho<br>Vem dispor do jeito que Tu queres<br>Pois sou todo teu, Jesus.",
      "Toma meu ser<br>E tudo o que tenho<br>Vem dispor do jeito que Tu queres<br>Pois sou todo teu, Jesus."
    ]
  },
  {
    "id": "catanduvas-038",
    "name": "Quem Poderá",
    "artist": "Walmir Alencar/Izaias",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=50",
    "letra_url": "",
    "content": [
      "Quem poderá resistir se Jesus derramando está<br>Seu sangue precioso aqui neste lugar?!<br>Quem poderá resistir se Jesus derramando está<br>Seu sangue precioso aqui neste lugar?!"
    ]
  },
  {
    "id": "catanduvas-039",
    "name": "Uma nova luz",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=52",
    "letra_url": "",
    "content": [
      "Existe um grande céu tão perto de você<br>Eu sei que encontrei esta nova forma de viver.<br>Me tocou com o seu amor e mudou meu coração.<br>Me iluminou com sua luz, me deu a paz com o seu perdão.",
      "Então que brilhe a nova estrela e renove todos nós.<br>Vem mostrar o teu poder que nos cura e faz crescer.<br>Pois que brilhe a nova estrela, eu sei que é Jesus,<br>Que nos chama de irmãos e nos conduz.<br>Meus dias que eram vazios se encheram da alegria.<br>Hoje aprendi viver melhor, com Jesus não me sinto só.",
      "Se você não entendeu que o importante é ser feliz.<br>Abra o coração e entregue a Deus e saberá o que Ele diz.",
      "Então que brilhe..."
    ]
  },
  {
    "id": "catanduvas-040",
    "name": "Quando os anjos cantam glória",
    "artist": "Dalvimar Gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=53",
    "letra_url": "",
    "content": [
      "Conversando com dois anjos que desceram lá do céu<br>Comecei a perguntar então se comigo eles andavam.<br>Responderam: “Quase sempre sim, só num momento te deixamos”.<br>E preocupado, imaginei assim: é quando entra o pecado em mim.",
      "Os dois olharam em meus olhos, responderam dizendo que não.<br>Com um sorriso em seus lábios, revelaram ao meu coração:<br>“Se souberes receber Jesus, do seu peito surge uma luz.<br>Em volta desta luz vamos ficar, todos os anjos a cantar”.",
      "Glória, glória, glória.<br>Glória, glória, glória a Jesus<br>Glória, glória, glória.<br>Glória, glória, glória a Jesus",
      "Glória..."
    ]
  },
  {
    "id": "catanduvas-041",
    "name": "Chamado",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=iEQ41ZGZReQ",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=54",
    "letra_url": "",
    "content": [
      "Se cansado estás de caminhar se uma solidão agora quer te acompanhar<br>E a dor até quer te dominar, dê um basta aqui é o teu lugar",
      "Então vem, tem alguém que quer te abraçar<br>Te acolher nos seus braços e te consolar<br>Ele é a solução de tudo<br>Ele é Je......sus a tua Salvação<br>Teu lugar é no seu coração<br>Deixa Jesus curar tudo que passou teus pecados, tua vida e o teu interior",
      "Ele é o Dom do amor deixa te tocar no seu coração podes repousar",
      "Então vem... (2x)"
    ]
  },
  {
    "id": "catanduvas-045",
    "name": "Canção da unidade",
    "artist": "Saulinho",
    "youtube_url": "https://www.youtube.com/watch?v=jMA-fMYKOVM",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=59",
    "letra_url": "",
    "content": [
      "Que sejam um é o que eu quero mais<br>Que sejam um é o que eu quero mais.<br>O meu amor .............é o que os torna capazes.",
      "Sem medo algum se amem mais<br>Sem medo algum se amem mais.<br>O meu Espírito .......... é quem age e faz.",
      "Que sejam um é o que eu quero mais<br>Que sejam um é o que eu quero mais.<br>O meu amor ...........é o que os torna capazes.",
      "Sem medo algum se amem mais<br>Sem medo algum se amem mais.<br>O meu Espírito ........... é quem age e faz."
    ]
  },
  {
    "id": "catanduvas-046",
    "name": "Maria da Minha Infância",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=60",
    "letra_url": "",
    "content": [
      "Eu era pequeno, nem me lembro, só lembro que a noite aos pés da cama<br>Juntava as mãozinhas e rezava apressado, mas rezava como alguém que ama<br>Nas Ave-Marias que eu rezava eu sempre engolia umas palavras<br>E muito cansado acabava dormindo, mas dormia como quem amava.",
      "Ave Maria, Mãe de Jesus, o tempo passa, não volta mais<br>Tenho saudade daquele tempo que eu te chamava de minha Mãe<br>Ave Maria Mãe de Jesus, Ave Maria, Mãe de Jesus.",
      "Depois fui crescendo, eu me lembro, e fui esquecendo nossa amizade<br>Chegava lá em casa chateado e cansado de rezar não tinha nem vontade<br>Andei duvidando, eu me lembro, das coisas mais puras que me ensinaram<br>Perdi o costume da criança inocente, minhas mãos quase não se ajuntavam.",
      "O teu amor cresce com a gente e a Mãe nunca esquece o filho ausente<br>Eu chego lá em casa chateado e cansado, mas eu rezo como antigamente<br>Nas Ave-Marias que hoje eu rezo, esqueço as palavras e adormeço<br>E embora cansado e sem rezar como eu devo, eu de ti, Maria, não me esqueço"
    ]
  },
  {
    "id": "catanduvas-047",
    "name": "Fogo suave",
    "artist": "Autoria: Ziza Fernandes",
    "youtube_url": "https://www.youtube.com/watch?v=nz8fOnz1CT0",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=61",
    "letra_url": "",
    "content": [
      "Teus dedos tocam meu pensar, carinho em minha alma.<br>Sossega e acalma minha vida agitada.<br>Tua presença me acolhe, não vou embora<br>É Tua essa hora, estou nascendo.",
      "Adorarei Espírito Santo, fogo suave e abrasador, doce hóspede da alma.<br>Adorarei Espírito Santo, fogo suave e abrasador, doce hóspede da alma.",
      "Meus olhos cantam ao chorar arrependida,<br>Ovelha fugid a querendo voltar<br>Aprecia o canto que eu te dou, colhe as palavras<br>Saudosas da alma, sedentas de amor.",
      "Adorarei Espírito Santo, fogo suave e abrasador, doce hóspede da alma.<br>Adorarei Espírito Santo, fogo suave e abrasador, doce hóspede da alma."
    ]
  },
  {
    "id": "catanduvas-048",
    "name": "Quem é Filho de Deus",
    "artist": "Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=v_Axlt9gI7k",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=62",
    "letra_url": "",
    "content": [
      "Como é bom a gente se encontrar aqui neste lugar.<br>Onde dois ou mais estão unidos o Senhor está também.<br>De repente brota lá no fundo algo que o mundo não tem:<br>A alegria de poder dizer “que maravilha é ser um filho de Deus”.",
      "Abre teus bra.........ços ao Pai de amor e vê que Ele te ama!<br>Lança fora a triste......za e não olhe para trás, sorrir é bom demais!<br>Sorrir é bom demais!<br>Quem é filho de Deus pula!<br>Que maravilha é ser um filho de Deus! Que maravilha é ser um filho de Deus!<br>Quem é filho de Deus louva!....",
      "Quem é filho de Deus ama!......<br>Quem é filho de Deus grita!....",
      "Quem é filho de Deus corre!...<br>Quem é filho de Deus baila!....<br>Quem é filho de Deus canta!....<br>Quem é filho de Deus ora!...."
    ]
  },
  {
    "id": "catanduvas-049",
    "name": "Pra que chorar",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=63",
    "letra_url": "",
    "content": [
      "Por que pensar que a tua dor nunca vai ter fim por tudo o que passou?<br>Achar que não vai ser feliz, que o mundo desabou e nada vai mudar?<br>Se Deus te criou por amor Ele não vai te abandonar, pra que chorar?",
      "Pra que chorar se amanhã será um novo dia<br>E nascerá com ele a alegria, se deixa Deus cuidar da tua vida, tudo vai mudar!<br>Pra que chorar se a tua frente há um novo caminho<br>E a certeza de não estar sozinho, se deixa Deus cuidar da tua vida<br>Pode crer que tudo vai mudar!",
      "Se Deus te criou por amor Ele não vai te abandonar, pra que chorar?",
      "Pra que chorar se amanhã será um novo dia<br>E nascerá com ele a alegria, se deixa Deus cuidar da tua vida, tudo vai mudar!<br>Pra que chorar se a tua frente há um novo caminho<br>E a certeza de não estar sozinho, se deixa Deus cuidar da tua vida<br>Pode crer que tudo vai mudar!"
    ]
  },
  {
    "id": "catanduvas-051",
    "name": "Aceita Jesus",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=65",
    "letra_url": "",
    "content": [
      "A vida nos diz que a força está na união<br>Que o homem é a base de quem procura construir<br>Se o homem não ama, eu entendo, é melhor nem viver<br>Na união e no amor sempre vamos crescer",
      "Aceita Jesus nossas vidas em união neste altar<br>Nos mostra o caminho, ilumina e nos faz caminhar<br>Se o amor nunca falha e com ele a vida valerá<br>Aceita Jesus nossas vidas em união neste altar<br>O amor está agora aqui onde vamos casar<br>Te peço Jesus acompanha o nosso andar",
      "Pois no evangelho a boa nova é o amor<br>Que nossa união seja exemplo e transborde o amor",
      "Aceita Jesus..."
    ]
  },
  {
    "id": "catanduvas-052",
    "name": "Tempo de amar",
    "artist": "Música: Jean / Cristiano",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=66",
    "letra_url": "",
    "content": [
      "Sei que lágrimas rolam em teu rosto<br>E teus lábios não sorriem mais<br>E teu coração tornou-se um abrigo<br>Para o vazio para as ilusões.<br>Há quanto tempo não fazes uma oração<br>E te deita sem pedir a Deus o seu perdão",
      "Para os amigos já não ligas mais<br>E não tens motivação para viver",
      "Deus te ama e não quer te perder<br>Tua vida é preciosa demais<br>Se compadece quando vê teu sofrimento<br>Volta pra Deus ainda há tempo",
      "Deus te ama e não quer te perder... (3x)",
      "Tempo de amar"
    ]
  },
  {
    "id": "catanduvas-053",
    "name": "Forte e poderoso",
    "artist": "Letra e Música: Jean",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=67",
    "letra_url": "",
    "content": [
      "Tu és forte e poderoso outro Deus assim não há<br>Fazes parar a tempestade fazes o sol brilhar<br>Minha vida eu entrego em tuas santas mãos<br>E te louvo sem cessar te louvo sem cessar",
      "Oh! Jesus príncipe da paz<br>A cada vez te amo mais<br>És minha vida razão do meu viver<br>Razão do meu cantar (do meu cantar)",
      "Oh! Jesus príncipe da paz...",
      "Contigo eu sou livre como um pássaro a voar<br>Sem medo de cair vôo a te encontrar<br>Pois em ti oh! Jesus cristo eu posso confiar<br>Por isso louvo sem cessar te louvo sem cessar",
      "Oh! Jesus príncipe da paz..."
    ]
  },
  {
    "id": "catanduvas-055",
    "name": "Invocamos",
    "artist": "Eros Biondini",
    "youtube_url": "https://www.youtube.com/watch?v=5JPxb9Beqow",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=69",
    "letra_url": "",
    "content": [
      "Invocamos o teu nome<br>Invocamos o teu poder<br>Invocamos a tua presença no meio de nós (2x)",
      "Manifesta, Senhor o teu poder<br>Manifesta, Senhor, a tua força<br>Manifesta, Senhor, neste lugar<br>O teu grande amor que tudo pode mudar<br>Manifesta, Senhor o teu poder<br>Com prodígios, milagres, sinais",
      "Manifesta, Senhor, neste lugar<br>O teu grande amor que tudo pode mudar"
    ]
  },
  {
    "id": "catanduvas-056",
    "name": "Adorar",
    "artist": "Salete e Tânia",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=70",
    "letra_url": "",
    "content": [
      "Adorar, bendizer e cantar Tua glória, oh! Senhor,<br>Exaltar e louvar Teu nome!<br>Adorar, bendizer e cantar Tua glória oh! Senhor,<br>Exaltar e louvar Teu nome!",
      "Diante de uma dor ou de um sofrer,<br>Deus está tão perto pra te refazer.<br>Não se desespere, pra que desanimar?<br>Ele tudo vê, tudo pode, só basta acreditar! Adorar...",
      "Se em meio a solidão lágrima correr,<br>O sofrimento ensina é tempo de crescer.<br>Não se desespere, pra que desanimar?<br>Ele tudo vê, tudo pode, só basta acreditar! Adorar...",
      "Planos sonhos vão, só fica o Senhor,<br>Começar de novo sem pensar no que passou!<br>Não se desespere, pra que desanimar?<br>Ele tudo vê, tudo pode, só basta acreditar! Adorar..."
    ]
  },
  {
    "id": "catanduvas-057",
    "name": "Filho de Davi",
    "artist": "Dunga",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=71",
    "letra_url": "",
    "content": [
      "Nem todos os maus momentos da minha vida<br>foram o bastante, não me levaram ao fracasso.<br>Mas não posso negar, nesses momentos<br>Eu pude entender quem sou e como estou.",
      "Como ovelha ferida e sem pastor, voltei,<br>Como um filho pródigo, errante eu me comparei,<br>Senhor errei, consciência tomei, ao humos cheguei, caminho encontrei.<br>E no seu amor, eu sei, eu seguirei.",
      "Filho de Davi, olha para mim, vê como estou e onde eu cheguei.<br>Eu grito para me ouvir, é porque sei que estás aqui,<br>Escolheste este lugar pra que eu volte.",
      "Filho de Davi, olha para mim, e vê como estou e onde eu<br>cheguei.<br>Eu grito para me ouvir, é porque sei que estás aqui,<br>Escolheste este lugar pra que eu volte.Pra que eu volte a enxergar."
    ]
  },
  {
    "id": "catanduvas-058",
    "name": "Só em Ti viver",
    "artist": "Autoria: Márcio Gomes Camacho",
    "youtube_url": "https://www.youtube.com/watch?v=v1ekCZLk388",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=72",
    "letra_url": "",
    "content": [
      "As coisas que o mundo ofereci...... a,<br>me impediam de Te encontrar,<br>de ver que a vida é só em Ti.<br>Mas Tu vieste e toca...... ste<br>bem no fundo do meu coração,<br>me ensinaste a te amar...",
      "Ó Jesus, recebe então a minha vida,<br>recebe as coisas que de Ti me afastam,<br>pois só em ti quero viver.<br>Agora, que o meu coração é Te...... u,<br>quero sempre Te louvar,<br>Tua vida transbordar.",
      "Para que mais gente experime...... nte,<br>Teu amor nos transformando,<br>Tua mão a nos tocar."
    ]
  },
  {
    "id": "catanduvas-059",
    "name": "Sede santos",
    "artist": "Autoria: Jorge Mongó",
    "youtube_url": "https://www.youtube.com/watch?v=NPgkxzhCPbs",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=73",
    "letra_url": "",
    "content": [
      "Deus consagrou um povo escolhido,<br>o amou profundamente desde toda a eternidade.<br>Para ser sal e luz, gerar Cristo Jesus no se io da humanidade. (2x)",
      "Hoje somos este povo tão amado, Deus nos chama a viver o seu amor.<br>Nos convida a todo instante sem cessar e pede a nós: sede santos.",
      "Sede santos, esta é minha vontade, sede santos é o que eu mais quero.<br>Sede santos, esta é minha vontade, sede santos é o que eu mais quero.",
      "Hoje somos..."
    ]
  },
  {
    "id": "catanduvas-060",
    "name": "Assim como a corça",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=74",
    "letra_url": "",
    "content": [
      "Assim como a cor....ça suspira pelas águas.<br>Assim suspira minh'alma o Espíri........to de Deus.",
      "Oh, oh, enche-me Espírito,<br>Oh, enche-me Espírito,<br>Oh, enche-me Espírito de Deus.<br>Oh, oh, enche-me Espírito,<br>Oh, enche-me Espírito ,<br>Oh, enche-me Espíri...to de Deus."
    ]
  },
  {
    "id": "catanduvas-061",
    "name": "Declaramos",
    "artist": "Autoria: Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=UkhO77pbj8s",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=75",
    "letra_url": "",
    "content": [
      "Declaramos: Jesus é o Senhor.<br>Pois com grande amor veio salvar.<br>Aos povos raça e nações veio ensinar<br>que na vida outro Deus não há.",
      "Declaramos: Jesus é o Senhor.<br>Pois com grande amor veio salvar.<br>Aos povos raça e nações veio ensinar<br>que na vida outro Deus não há.",
      "Alelu ia! Alelu ia! Aquele que governa para sempre!<br>Alelu ia! Alelu ia! Declaramos: Jesus é o Senhor!",
      "Alelu ia! Alelu ia! Aquele que governa para sempre!<br>Alelu ia! Alelu ia! Declaramos: Jesus é o Senhor!"
    ]
  },
  {
    "id": "catanduvas-062",
    "name": "Tudo pode ser mudado pela oração",
    "artist": "Salette",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=76",
    "letra_url": "",
    "content": [
      "Com Jesus tudo pode ser mudado pela força da oração<br>Com Jesus tudo pode ser mudado pela força da oração<br>Tenha fé, acredite<br>No poder de Deus meu irmão<br>Tenha fé, acredite<br>No poder de Deus meu irmão",
      "Com Jesus...<br>Creia sim como Maria<br>Que no poder de Deus confiou<br>Creia sim como Maria<br>Que no poder de Deus confiou (Refrão)",
      "Ele vive Ele reina<br>Ele é Deus Nosso Senhor<br>Ele vive Ele reina<br>Ele é Deus Nosso Senhor (Refrão)"
    ]
  },
  {
    "id": "catanduvas-063",
    "name": "Rainha da paz",
    "artist": "Jean",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=77",
    "letra_url": "",
    "content": [
      "Teu olhar me conquistou me apaixonei aqui estou<br>Tua paz invadiu meu coração sou tão feliz",
      "O teu sim trouxe a mim<br>A salvação teu filho Jesus<br>Tua luz me iluminou<br>com teu amor me agraciou",
      "Rainha da paz<br>Senhora do céu<br>Óh mãe de Jesus<br>És preciosa para mim<br>O teu sim trouxe a mim<br>A salvação teu filho Jesus",
      "Tua luz me iluminou<br>com teu amor me agraciou"
    ]
  },
  {
    "id": "catanduvas-064",
    "name": "Sonda-me",
    "artist": "Paulão",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=78",
    "letra_url": "",
    "content": [
      "Senhor eu sei que Tu me sondas, sei também que me conheces<br>Se me assento ou me levanto, conheces meus pensamentos<br>Quer deitado ou quer andando sabes todos os meus passos<br>E antes que haja em mim palavras sei que tudo me conheces",
      "Senhor, eu sei que Tu me sondas, Senhor eu sei que Tu me sondas<br>Senhor eu sei que Tu me sondas, Senhor eu sei que Tu me sondas.",
      "Deus Tu me cercaste em volta, Tuas mãos em mim repousam<br>Tal ciência é grandiosa, não alcanço de tão alta<br>Se eu subo até o céu sei que ali também te encontro<br>Se no abismo está minha alma, sei que ali também me amas.",
      "Senhor, eu sei que Tu me sondas, Senhor eu sei que Tu me sondas<br>Senhor eu sei que Tu me sondas, Senhor eu sei que Tu me sondas.",
      "Senhor, eu sei que Tu me amas, Senhor eu sei que Tu me amas<br>Senhor eu sei que Tu me amas, Senhor eu sei que Tu me amas."
    ]
  },
  {
    "id": "catanduvas-065",
    "name": "Vaso novo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=79",
    "letra_url": "",
    "content": [
      "... Eu quero ser, Jesus amado<br>Como um vaso nas mãos do oleiro.<br>Rompe-me a vida. Faz-me de novo.<br>Eu quero ser, eu quero ser um vaso novo.",
      "... Eu quero ser, Jesus amado<br>Como um vaso nas mãos do oleiro.<br>Rompe-me a vida. Faz-me de novo.<br>Eu quero ser, eu quero ser um vaso novo."
    ]
  },
  {
    "id": "catanduvas-066",
    "name": "Outra Vez",
    "artist": "Márcio Pacheco/Sandro Barros",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=80",
    "letra_url": "",
    "content": [
      "Outra vez, mais uma vez<br>Eu preciso Te pedir perdão<br>Outra vez, mais uma vez<br>Eu julguei, eu feri o meu irmão<br>Outra vez",
      "Outra vez, mais uma vez<br>Eu preciso Te pedir perdão<br>Outra vez, mais uma vez<br>Eu julguei, não amei o meu irmão",
      "Mas a misericórdia de Deus<br>É bem maior que os meus pecados<br>Me aceita como sou<br>Não me quer como estou<br>Outra vez, mais uma vez"
    ]
  },
  {
    "id": "catanduvas-067",
    "name": "Um certo Galileu",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=81",
    "letra_url": "",
    "content": [
      "Um certo dia a beira mar, apareceu um jovem Galileu.<br>Ninguém podia imaginar que alguém pudesse amar do jeito que ele amava.<br>Seu jeito simples de conversar tocava o coração de quem o escutava.<br>E seu nome era Jesus de Nazaré, sua fama se espalhou e todo s vinham ver<br>O fenômeno do jovem pregador, que tinha tanto amor.",
      "Naquelas praias, naquele mar, naquele rio, em casa de Zaqueu,<br>Naquela estrada, naquele sol e o povo a escutar histórias tão bonitas.<br>Seu jeito amigo de se expressar enchia o coração de paz tão infinita.<br>E seu nome era Jesus de Nazaré, sua fama se espalhou e todos vinham ver<br>O fenômeno do jovem pregador, que tinha tanto amor.",
      "Em plena rua, naquele chão, naquele poço e em casa de Simão,<br>Naquela relva, ao entardecer o mundo viu nascer a paz de uma esperança.<br>Seu jeito puro de perdoar fazia o coração voltar a ser criança.<br>E seu nome era Jesus de Nazaré, sua fama se espalhou e todos vinham ver<br>O fenômeno do jovem pregador, que tinha tanto amor.",
      "Um certo dia ao tribunal alguém levou o jovem Galileu,<br>Ninguém sabia qual foi o mal e o crime que ele fez quais foram seus pecados.<br>Seu jeito honesto de denunciar mexeu na posição de alguns privilegiados.<br>E mataram a Jesus de Nazaré e no meio de ladrões puseram sua cruz,<br>Mas o mundo ainda tem medo de Jesus que tinha tanto amor."
    ]
  },
  {
    "id": "catanduvas-068",
    "name": "Na cruz com Cristo",
    "artist": "Flavinho",
    "youtube_url": "https://www.youtube.com/watch?v=FcGA5vGgmmk",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=82",
    "letra_url": "",
    "content": [
      "Se aos pés da tua cruz já me encontro<br>Mas mesmo assim não compreendo tanto amor por mim<br>Se já me falta o entendimento, resta-me agora um grande amor por ti<br>Pois tudo mais me foi tirado",
      "Não quero estar somente aos pés da cruz<br>Pois me mostraste o quanto mais posso ir<br>Não quero estar somente aos pés da cruz<br>Pois me mostraste o quanto mais posso ir",
      "Quero agora teu nome santo clamar<br>Pois nada sou se comigo tu não estás<br>Sei não mereço que te voltes para mim<br>Mas aí do alto da cruz sei que me olhas<br>e me queres junto a ti",
      "Subo na cruz e sinto todo amor<br>Que tens por mim Jesus"
    ]
  },
  {
    "id": "catanduvas-069",
    "name": "Trono de Graça",
    "artist": "Martin Valverde",
    "youtube_url": "https://www.youtube.com/watch?v=X0kDZ6zluWs",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=83",
    "letra_url": "",
    "content": [
      "Há .............. um Trono de Gra....................ça.<br>Há .............. um Trono de Gra.....................ça.",
      "Onde tu podes se achegar confiantemente,<br>Pois Seu amor te envolve completamente.",
      "Há .............. um Trono de Gra....................ça.",
      "Onde tu podes colocar suas fraquezas,<br>Pois nosso Deus tem vencido as provas.",
      "Achega-te confiantemente e alcan.....ça....rás misericórdia.<br>Achega-te confiantemente e alcan....ça....rás graça e ajuda oportuna.",
      "Pois nosso Rei tem penetrado o céu, sumo sacerdote<br>Temos em Jesus, o Filho de Deus.",
      "Há .............. um Trono de Gra....................ça.<br>Há .............. um Trono de Gra.....................ça."
    ]
  },
  {
    "id": "catanduvas-070",
    "name": "Vem,vem, vem, Espírito Santo",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=_4eTEsKcshY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=84",
    "letra_url": "",
    "content": [
      "Vem, vem, vem, Espírito Santo<br>Transforma minha vida quero renascer.<br>Vem, vem, vem, Espírito Santo<br>Transforma minha vida quero renascer.",
      "Quero abandonar-me em seu amor<br>Encharcar-me em seus rios, Senhor<br>Derrubar as barreiras em meu coração.",
      "Quero abandonar-me em seu amor<br>Encharcar-me em seus rios, Senhor<br>Derrubar as barreiras em meu coração.",
      "(Repete inteira)"
    ]
  },
  {
    "id": "catanduvas-071",
    "name": "Vento do Espírito",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=Yn8QgCNSxT4",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=85",
    "letra_url": "",
    "content": [
      "Espírito, Espírito Santo ,, transforma-me, quero renascer.<br>Espírito, Espírito Santo ,, transforma-me, quero renascer.",
      "Vento do Espírito, sopra nesse lugar, refaz a minha vida, vem me renovar.",
      "Espírito, Espírito Santo ,, transforma-me, quero renascer.<br>Espírito, Espírito Santo ,, transforma-me, quero renascer.",
      "Vento do Espírito, sopra nesse lugar, refaz a minha vida, vem me renovar.",
      "Espírito, Espírito Santo ,, transforma-me, quero renascer.<br>Espírito, Espírito Santo ,, transforma-me, quero renascer.",
      "Espírito, Espírito Santo ,, transforma-me, quero renascer.<br>Espírito, Espírito Santo ,, transforma-me, quero renascer."
    ]
  },
  {
    "id": "catanduvas-072",
    "name": "Volta pra casa",
    "artist": "Ziza Fernandes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=86",
    "letra_url": "",
    "content": [
      "Te olhando nos olhos te vejo perdido<br>Vivendo tua vida andando pelo teu pensar<br>Tropeça em teus atos mentiras, fracassos<br>Do fruto de tua própria vida é do que te alimentarás...",
      "Volta pra ca...sa nada te fal...ta<br>Mesmo na queda existe força pra você se levantar<br>Volta pra ca...sa nada te fal....ta<br>O Pai te ama e te espera pra te ver... feliz voltar!",
      "Coração sofrido disfarças com teu olhar<br>Mas vejo um pedido já não podes mais falar...<br>Seguro ao meu lado bem firme tu vais andar<br>Sustento os teus passos mesmo quando não mais me enxergar...",
      "Volta pra casa..."
    ]
  },
  {
    "id": "catanduvas-073",
    "name": "Glória",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=87",
    "letra_url": "",
    "content": [
      "Gló...ria Gló....ria.<br>Ao Pai Criador, ao Filho Redentor e ao Espírito, gló...ria.<br>Gló...ria Gló....ria.<br>Ao Pai Criador, ao Filho Redentor e ao Espírito, gló...ria.",
      "Ao Pai Criador do mundo, ao Filho Redentor dos homens<br>Ao Espírito de amor demos sempre gló.........ria.",
      "Gló...ria Gló....ria.<br>Ao Pai Criador, ao Filho Redentor e ao Espírito, gló...ria.<br>Gló...ria Gló....ria.<br>Ao Pai Criador, ao Filho Redentor e ao Espírito, gló...ria."
    ]
  },
  {
    "id": "catanduvas-074",
    "name": "Aleluia, a minha alma abrirei",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=iOJazAXasB4",
    "cifra_url": "https://img.cancaonova.com/noticias/pdf/aminhalmaabrirei#page=1",
    "letra_url": "",
    "content": [
      "Aleluia, aleluia a minh’alma abrirei.<br>Aleluia, aleluia, Cristo é meu Rei!",
      "Aleluia, aleluia a minh’alma abrirei.<br>Aleluia, aleluia, Cristo é meu Rei!",
      "Aleluia, aleluia a minh’alma abrirei.<br>Aleluia, aleluia, Cristo é meu Rei!"
    ]
  },
  {
    "id": "catanduvas-077",
    "name": "Em Tua presença",
    "artist": "Autoria: Walmir Alencar / Fábio de Melo scj",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=92",
    "letra_url": "",
    "content": [
      "É Teu este momento de adoração,<br>não tenho nem palavras para me expressar.<br>No brilho dessa luz que vem do teu olhar,<br>Encontro meu abrigo, meu lugar.",
      "E quando estamos juntos entre nós estás,<br>Passando em nosso meio a nos abençoar.<br>E tocas com ternura com a tua mão<br>A cada um que abre o coração.",
      "Minhas mãos se elevam, minha voz te lou.............va,<br>O meu ser se alegra quando estou em Tua presença Senhor.",
      "Minhas mãos se elevam, minha voz te lou.............va,<br>O meu ser se alegra quando estou em Tua presença Senhor."
    ]
  },
  {
    "id": "catanduvas-078",
    "name": "Este pranto em minha mãos",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=93",
    "letra_url": "",
    "content": [
      "Muito alegre eu te pedi o que era meu, partir, um sonho tão normal.<br>Dissipei meus bens, o coração também, no fim meu mundo era irreal.",
      "Confiei no teu amor e voltei, sim aqui é o meu lugar.<br>Eu gastei teus bens ó Pai e te dou este pranto em minhas mãos.",
      "Mil amigos conheci, disseram adeus. Caiu a solidão em mim.<br>Um patrão cruel levou-me a refletir: meu Pai não trata um servo assim!",
      "Confiei no teu amor e voltei, sim aqui é o meu lugar.<br>Eu gastei teus bens ó Pai e te dou este pranto em minhas mãos.",
      "Nem deixaste-me falar da ingratidão, morreu no abraço o mal que eu fiz.<br>Festa, roupa nova, o anel, sandália aos pés: voltei a vida, sou feliz!",
      "Confiei no teu amor e voltei, sim aqui é o meu lugar.<br>Eu gastei teus bens ó Pai e te dou este pranto em minhas mãos."
    ]
  },
  {
    "id": "catanduvas-079",
    "name": "Céu na terra",
    "artist": "Eraldo Mattos",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=94",
    "letra_url": "",
    "content": [
      "Se mil vezes eu caí mil vezes estavas lá<br>Sempre fiel me amando e a me perdoar<br>Fui comprado por teu amor a vida vieste dar<br>Entregaste teu filho Jesus em meu lugar",
      "E eu te louvo e grito glória a ti senhor<br>Pois tua misericórdia é sem fim<br>E eu te louvo e grito glória a ti senhor<br>Pois tua misericórdia é sem fim<br>Tua presença se faz real minhas mãos quase podem tocar<br>E o meu coração não pode negar teu amor",
      "Unido aos anjos do céu quero cantar teu louvor<br>Inunda meu ser me envolve em teu amor",
      "E eu te louvo..."
    ]
  },
  {
    "id": "catanduvas-080",
    "name": "Prisioneiro",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=95",
    "letra_url": "",
    "content": [
      "Ah! Como é bom sentir a doce paz<br>E o amor que é suave, me leva a sorrir<br>E, você chegou, qual um ladrão e me fitou<br>E levou para si, o meu coração",
      "E agora sem forças, eu sou prisioneiro<br>Do mais belo amor, do doce Jesus<br>E agora sem forças, eu sou um prisioneiro<br>Do mais belo amor, do doce Jesus, do meu bem da cruz"
    ]
  },
  {
    "id": "catanduvas-081",
    "name": "Passarinho",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=96",
    "letra_url": "",
    "content": [
      "Hoje, dentro do meu coração<br>Voa um passarinho<br>Luz de Deus, luz de amor",
      "Quero, em seus braços dormir<br>E um sonho viver<br>Do nosso amor, do nosso amor",
      "Sei, que não é uma ilusão<br>Que eu possa realizar<br>E também dar, e também dar",
      "E, agora que eu vivo nele<br>Luz ele vai me dar<br>Para que luz eu possa dar",
      "Oh! meu Senhor, Tu és minha sede<br>Tu és meu amor, meu sol, minha paz"
    ]
  },
  {
    "id": "catanduvas-082",
    "name": "Coração Adorador",
    "artist": "Banda Dom",
    "youtube_url": "https://www.youtube.com/watch?v=ZkGx_UJ4fiE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=98",
    "letra_url": "",
    "content": [
      "Derrama sobre mim<br>Teu Espírito Senhor<br>Vem preencher meu coração<br>Faz-me forte e fiel<br>Um servo Teu",
      "Tua mão desceu sobre mim<br>E me retirou da escuridão<br>Deu-me mãos e voz de profeta<br>Deu-me um coração adorador<br>Tua mão desceu sobre mim<br>E me retirou da escuridão",
      "Deu-me mãos e voz de profeta<br>Deu-me um coração adorador"
    ]
  },
  {
    "id": "catanduvas-083",
    "name": "Sempre",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=99",
    "letra_url": "",
    "content": [
      "Sempre que eu vejo o céu se fechar<br>Que eu vejo a chuva cair e as plantas regar<br>Sempre que eu vejo o sol voltar<br>E o azul lá no céu surgir, penso em Ti",
      "Meu Deus, sempre há motivos de amor<br>Para que mandes a chuva, o so1 e o calor<br>De paz canta a ave, de amor eu existo<br>De união, amor e paz, Cristo",
      "Sempre que eu vejo o homem procurar<br>Uma razão a mais, pra crer em Ti<br>Sempre que Te busco mais além<br>E é tão fácil de Te ver, penso em Ti",
      "Irmãos, por que temos de ter sempre dor<br>Guerreando a paz, matando a vida, odiando o amor<br>Não somos multidão, queremos ser alguém<br>Lutando por Cristo, nosso motivo de viver"
    ]
  },
  {
    "id": "catanduvas-084",
    "name": "Deus precisa de ti",
    "artist": "J. Cosme",
    "youtube_url": "https://www.youtube.com/watch?v=e1sJRbYaORE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=100",
    "letra_url": "",
    "content": [
      "Deus precisa ti muito mais que possas imaginar.<br>Deus precisa ti muito mais que possas imaginar.",
      "Precisa de ti muito mais que das estrelas, precisa de ti muito mais que do mar<br>Precisa de ti muito mais que da terra, precisa de ti.<br>Precisa de ti muito mais que das estrelas, precisa de ti muito mais que do mar<br>Precisa de ti, precisa de ti, precisa de ti.",
      "Deus precisa de nós..."
    ]
  },
  {
    "id": "catanduvas-085",
    "name": "Anjos de Deus",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=GDOT8uGe-OA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=101",
    "letra_url": "",
    "content": [
      "Se acontecer um barulho perto de você.<br>É um anjo chegando para receber.<br>Suas orações e leva-las a Deus.<br>Então abra o coração e comece a louvar.<br>Sinta o gozo do céu se derrama no altar.<br>Que um anjo já vem com a Benção nas mãos.",
      "Tem anjos voando neste lugar.<br>No meio do povo em cima do altar.<br>Subindo e descendo em todas as direções<br>Não sei se a Igreja subiu ou se o céu desceu<br>Só sei que está cheio de anjos de Deus.<br>Porque o próprio Deus está aqui.",
      "Quando os anjos passeiam a Igreja se alegra.<br>Ela canta, Ela chora, Ela ri e congrega. Abala o inferno e dissipa o mal.<br>Sinta o vento das asas dos anjos agora. Confia irmão, pois é a tua hora.<br>A benção chegou e você vai levar."
    ]
  },
  {
    "id": "catanduvas-086",
    "name": "Acreditar no Amor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=102",
    "letra_url": "",
    "content": [
      "Tantas vezes você insistiu falar<br>Minha vida bem podia ser melhor<br>Convivência com os outros nem pensar<br>Se afastava pra não se decepcionar<br>Só não imaginou que tudo que se encontra<br>Nem sempre é um caminho a mais",
      "Pra realmente ser feliz<br>Quero lhe contar que a chave do segredo<br>Que o leva em fren...te é o amor<br>acreditar no amor...<br>Só o teu amor, só, só o teu amor, muda minha vida,<br>Só o teu amor, só, só o teu amor... Faz eu ser melhor",
      "Só o teu amor, só, só o teu amor, muda tudo ao meu redor<br>Só o teu a......mor, Senhor...<br>Acreditar no amor<br>Dentro de você existe algo bom<br>Contagia todo mundo ao seu redor<br>Ser feliz também implica em ser melhor",
      "Tem que ser do interior pro exterior"
    ]
  },
  {
    "id": "catanduvas-087",
    "name": "A Alegria.",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=103",
    "letra_url": "",
    "content": [
      "A alegria está no coração de quem já conhece a Jesus.<br>A verdadeira paz só tem aquele que já conhece a Jesus.",
      "O sentimento mais precioso que vem do nosso Senhor<br>É o amor que só tem quem já conhece a Jesus.<br>Posso pisar numa tropa e saltar as muralhas aleluia, aleluia!<br>Ele é a rocha da minha salvação e com ele não há mais condenação.",
      "Aleluia, aleluia, aleluia, aleluia"
    ]
  },
  {
    "id": "catanduvas-088",
    "name": "Escolhida",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=104",
    "letra_url": "",
    "content": [
      "Uma entre todas foi a escolhida<br>Foste tu Maria, serva preferida<br>Mãe do meu Senhor, Mãe do meu Salvador.",
      "Maria Cheia de graça e consolo<br>Venha caminhar com teu povo, nossa Mãe sempre será ( 2x ).",
      "Roga pêlos pecadores desta terra<br>Roga pelo povo que em seu Deus espera<br>Mãe do meu Senhor, Mãe do meu Salvador."
    ]
  },
  {
    "id": "catanduvas-089",
    "name": "A busca",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=106",
    "letra_url": "",
    "content": [
      "Eu quis te abandonar, mas algo não deixou<br>Senti que ainda ardia aquele fogo em mim.<br>Eu quis te descobrir naquele céu azul<br>Que eu via tão distante difícil de alcançar.<br>Tentei te encontrar nos tubos dos cientistas<br>Em todo o lugar, nas máquinas modernas",
      "Nas grandes construções, na ponta de uma antena<br>Nas massas multidões numa busca eterna.<br>Mas esqueci da flor do olhar de uma criança, dos hospitais, da dor<br>Do irmão sem esperança, do pôr do sol, do mar do pássaro voando<br>Da mãe amando o filho e do pão se transformando.<br>Só então vi teu amor que arrasa e entontece",
      "Que explica toda a história, que houve em cada prece.<br>Acreditei na vida, achei o que buscava, reaprendi a amar."
    ]
  },
  {
    "id": "catanduvas-090",
    "name": "Amigos para sempre",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=107",
    "letra_url": "",
    "content": [
      "Eu não tenho nada pra dizer<br>Você parece num momento até saber o quanto eu estou sofrendo<br>Vem veja através dos olhos meus, a emoção que sinto em estar aqui<br>Sentir seu coração me amando.",
      "Amigos para sempre é o que nós iremos ser<br>Na primavera ou em qualquer das estações<br>Nas horas tristes nos momentos de prazer, amigos para sempre.",
      "Você pode estar longe muito longe sim<br>Mas por te amar sinto você perto de mim e o meu coração contenti.<br>Não nos perderemos não te esquecerei<br>Você é minha vida tudo que sonhei ligues para mim um dia."
    ]
  },
  {
    "id": "catanduvas-091",
    "name": "Ave Maria",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=108",
    "letra_url": "",
    "content": [
      "Ave Maria, Mãe imaculada<br>Virgem sem pecado<br>Tende piedade de nós<br>Daí com vosso olhar<br>Mil bênçãos de luz<br>Para nos salvar e amparar sempre a sorrir",
      "Santa Maria, Maria, Maria, Maria<br>Com o vosso amor ideal<br>E o vosso Santo olhar a nos perdoar",
      "E consolar, purificar as nossas dores<br>Sempre, Amém"
    ]
  },
  {
    "id": "catanduvas-092",
    "name": "Arca da Aliança.",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=110",
    "letra_url": "",
    "content": [
      "Eu muitas vezes sai a procura de paz, e no desespero olha o que a gente faz<br>Entra em um barco não sabe de quem, não sabe se vai, não sabe se vem<br>Só sabe que entra, não sabe se sai, não tem marinheiro nem porto nem cais",
      "Eu ouvi tantos conselhos e paguei alto preço, vivendo a vida virada ao avesso<br>Pessoas dizendo serem os meus amigos e que fugiam ao sinal de perigo<br>Mas quero esquecer esse tempo perdido e só lembrar que aqui eu tenho amigos.",
      "Amigos que cantam comigo a mesma canção<br>E se estou caído me estendem as mãos e que me prendem com a liberdade<br>Amigos que me levam num barco de paz e de luz<br>Onde o marinheiro é o Cristo Jesus e juntos vivemos em fraternidade<br>Eu sei que aqui tenho a paz que eu procurava<br>Sei que Deus é o caminho porque vivo sua palavra",
      "Eu sei que aqui voltei a ser criança, pois encontrei Jesus na Arca da Aliança.<br>Pois encontrei Jesus na Arca da Aliança",
      "Eu ouvi tantos conselhos...."
    ]
  },
  {
    "id": "catanduvas-093",
    "name": "A paz do senhor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=111",
    "letra_url": "",
    "content": [
      "No carinho de um abraço dá inicio a união<br>Braços dados todos juntos caminhamos como irmãos.<br>Quando estamos reunidos para a grande oração<br>Nosso coração ferido pede a renovação.<br>A paz é a graça que nos faz engrandecer<br>É um abraço bem apertado, o sorriso do irmão do lado",
      "Esta é a paz do Senhor Jesus"
    ]
  },
  {
    "id": "catanduvas-094",
    "name": "Amigo Certo",
    "artist": "Pedro de Almeida",
    "youtube_url": "https://www.youtube.com/watch?v=6mm2cAuFwg0",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=112",
    "letra_url": "",
    "content": [
      "Eu quero estar em tua vida<br>Cuidar de ti, te dar todo o meu amor,<br>Compartilhar contigo do teu dia-a-dia<br>Viver contigo, participar da tua alegria<br>Vou te consolar, na tristeza e na dor<br>E transformar todo o teu interior",
      "Vou te consolar, na tristeza e na dor<br>E transformar todo o teu interior<br>Se tu estás árido como um deserto<br>Enfraquecido, minado na tua fé<br>Se me invocas, sempre vou estar por perto<br>Busque a mim, sou teu amigo certo",
      "Vou te consolar...<br>Quero fazer de ti criatura nova<br>Quero dizer que meu espírito renova<br>Renova o teu ser, é só conviver comigo,<br>Experimentar que sou teu melhor amigo"
    ]
  },
  {
    "id": "catanduvas-095",
    "name": "Aleluia quando estamos unidos",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=uq6y7fcsbaY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=113",
    "letra_url": "",
    "content": [
      "Aleluia, Aleluia, Aleluia<br>Aleluia, Aleluia, Aleluia<br>Quando estamos unidos<br>Estás entre nós<br>E nos falarás da Tua vida",
      "Aleluia, Aleluia, Aleluia<br>Aleluia, Aleluia, Aleluia<br>Este nosso mundo<br>Sentido terá<br>Se Tua palavra renovar",
      "Aleluia, Aleluia, Aleluia<br>Aleluia, Aleluia, Aleluia"
    ]
  },
  {
    "id": "catanduvas-096",
    "name": "Autoridade e Poder",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=115",
    "letra_url": "",
    "content": [
      "Não, não dá, sem Jesus não dá<br>Não, não dá sem Jesus não dá<br>Pra viver não dá, sem Jesus não dá<br>Pra viver não dá<br>Os que confiam no Senhor são como os montes de Sião<br>Que não se abalam",
      "Mas permanecem para sempre<br>Como em volta de Jerusalém estão os montes<br>Assim o Senhor, em volta do Seu povo<br>Autoridade e poder em domínio em Suas mãos<br>Pois o Senhor é Deus ,o Senhor é Rei dos povos",
      "Cale-se diante Dele a terra<br>Dobrem os joelhos, ergam as mãos<br>Pois o Senhor é Deus<br>O Senhor é Rei dos povos",
      "Não não dá..."
    ]
  },
  {
    "id": "catanduvas-097",
    "name": "A Paz Que Eu Sempre Quis",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=116",
    "letra_url": "",
    "content": [
      "Confuso estava o meu coração<br>Quando eu cheguei aqui.<br>Não estava em sintonia com o Senhor,<br>Mas ao desenrolar do dia eu pude perceber",
      "A paz que eu sempre quis,<br>Estava no silêncio que eu nunca fiz.<br>E de repente uma brisa mansa<br>Abriu meu coração,<br>Mergulhei nesse amor<br>De Deus !"
    ]
  },
  {
    "id": "catanduvas-099",
    "name": "Aperte a minha mão",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=118",
    "letra_url": "",
    "content": [
      "Aperte a minha mão irmão quero te dar a paz do meu senhor<br>Me de um abraço forte, bem mais forte do que forte num gesto de amor.",
      "A paz do senhor quero te dar,<br>Meu irmão com toda a alegria que existe no Meu coração.<br>A paz do senhor quero te dar,<br>Meu irmão com toda a alegria que existe no Meu coração."
    ]
  },
  {
    "id": "catanduvas-100",
    "name": "Ao amor voltamos",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=119",
    "letra_url": "",
    "content": [
      "Uma noite, Maria mulher, em teu ventre Jesus acolheu<br>Tua força, tua coragem fez, o mundo inteiro ao amor voltar.<br>Com José homem surpreendente, que compreendeu, o que Deus preparou<br>O amor se fez presente em nós, pois Jesus nos libertou.",
      "O,o, o, o, o, o (4x)",
      "Como flor que traz perfume ao ar, trouxe ao mundo seu jeito de amar<br>O povo nunca mais se esquecerá, pois Jesus nossa Mãe se tornou<br>E hoje estas conosco a caminhar, a nos mostrar que Jesus vivo está<br>O amor sempre aceso está, a guiar nosso caminho.",
      "O,o, o, o, o, o (4x)"
    ]
  },
  {
    "id": "catanduvas-101",
    "name": "Basta Querer",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=120",
    "letra_url": "",
    "content": [
      "Meu pensamento vive em você, a luz do meu viver, Senhor.<br>Basta entrar, e eu me abrir pra Te amar,<br>nem precisa perguntar, Te amo!<br>Há um clima todo diferente,<br>que aquece e mexe com o coração da gente.",
      "É como um sonho, É como um sonho.<br>Eu me dou por inteiro, Teu é meu coração.<br>E ao Teu lado, eu sempre sigo, já não há mais talvez,<br>basta querer pra Te ver outra vez"
    ]
  },
  {
    "id": "catanduvas-102",
    "name": "Blues do Senhor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=121",
    "letra_url": "",
    "content": [
      "Eu vou entoar com os anjos,<br>um novo canto ao eterno senhor.<br>Contando suas glórias pra sempre proclamando<br>Um grande louvor<br>Todo aquele que está na presença, já é mais que vencedor.<br>Louvamos aquele que era, que é, e sempre será.",
      "Nós vamos entoar com os anjos..."
    ]
  },
  {
    "id": "catanduvas-103",
    "name": "Brisa leve",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=122",
    "letra_url": "",
    "content": [
      "Quero mergulhar nas profunde___zas do Espírito de Deus",
      "e descobrir suas rique__zas em meu coração.",
      "e descobrir suas rique__zas em meu coração.",
      "É tão lindo, tão simples. Brisa leve,",
      "tão suave doce Espírito Santo de Deus.",
      "Tão suave, brisa leve, doce Espírito Santo de Deus.",
      "Quero mergulhar nas profunde___zas do Espírito de Deus",
      "e descobrir suas rique__zas em meu coração.",
      "e descobrir suas rique__zas em meu coração."
    ]
  },
  {
    "id": "catanduvas-106",
    "name": "Cura Senhor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=125",
    "letra_url": "",
    "content": [
      "Vamos, Jesus, passear na minha vida<br>Quero voltar aos lugares em que fiquei só<br>Quero voltar lá contigo, vendo que estavas comigo<br>Quero sentir teu amor a me embalar",
      "Cura Senhor onde dói<br>Cura senhor bem aqui<br>Cura Senhor onde eu não posso ir",
      "Quando a lembrança me faz adormecer<br>Sabes que a espada de dor entra em meu ser<br>Tu me carregas nos braços, leva-me com teu abraço<br>Sinto minha alma a chorar junto a ti",
      "Tantas lembranças eu quero esquecer<br>Deixam um vazio em minha alma e em meu viver<br>Toma Senhor, meu espaço, te entrego todo cansaço<br>Quero acordar com tua paz a me aquecer"
    ]
  },
  {
    "id": "catanduvas-107",
    "name": "Celebrai a Cristo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=126",
    "letra_url": "",
    "content": [
      "Celebrai a Cristo, celebrai<br>Celebrai a Cristo, celebrai<br>Ressuscitou, ressuscitou<br>Ele vive para sempre<br>Ressuscitou, ressuscitou<br>Ele vive para sempre",
      "Vamos celebrar<br>Vamos celebrar<br>Vamos celebrar<br>Ressuscitou meu Senhor"
    ]
  },
  {
    "id": "catanduvas-109",
    "name": "Canção da América",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=128",
    "letra_url": "",
    "content": [
      "Amigo é coisa pra se guardar<br>Debaixo de sete chaves, dentro do coração<br>Assim falava a canção, que na América ou.....vi<br>Mas quem cantava chorou, Ao ver seu amigo partir<br>Mas quem ficou, No pensamento voou<br>Com seu canto que o outro, Lembrou",
      "E quem voou, No pensamento ficou<br>Com a lembrança que o outro cantou",
      "Amigo é coisa pra se guardar<br>No lado esquerdo do peito, mesmo que o tempo e a distância<br>Digam não, Mesmo esquecendo a Canção.<br>O que importa é ouvir, a voz que vem do coração.<br>Pois seja o que vier.<br>Venha o que vier",
      "Qualquer dia amigo eu volto<br>A te encontrar<br>Qualquer dia amigo a gente vai se encontrar"
    ]
  },
  {
    "id": "catanduvas-110",
    "name": "Bom D+ (Dominus)",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=129",
    "letra_url": "",
    "content": [
      "Bom d+, Jesus é d+, Ele é bom d+<br>Bom d+, Jesus é d+, Ele é bom d+<br>Bom d+ “da conta sô” é viver com Cristo, minha confiança e abrigo<br>Deus se faz presente em mim, mesmo que eu não creia, porquê ele é bom d+<br>Deus se faz presente em mim, mesmo que eu não creia, porquê ele é bom d+",
      "Quem confia no amor de Deus<br>Pode ver que é bom d+<br>Bom d+...",
      "Coração fechado, coração ferido, quem procura amor procura amigo<br>Deus também se faz presente, neste coração basta crer, que Ele é bom d+<br>Deus também se faz presente, neste coração basta crer, que Ele é bom d+",
      "Quem confia no amor....."
    ]
  },
  {
    "id": "catanduvas-111",
    "name": "Certos amigos",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=130",
    "letra_url": "",
    "content": [
      "Quando esse trem de alegria vara a vida da gente<br>Sempre que a estação mais perto é o nosso coração<br>Difícil se sabe na hora o que a gente sente<br>Se certos amigos nos mostram que o mundo ainda é bom. Por saber.......<br>Que tenho você ao meu lado me sinto mais forte<br>Quero beijar o teu rosto e pegar tua mão",
      "Se cada estrela do céu é um amigo na terra<br>A força do acaso do encontro é uma constelação, luminar",
      "De que planeta você é?<br>Eu faço o que você quiser em troca do seu amor.<br>Posso te dar o que eu sou amigo é um cobertor<br>Bordado de estrelas, de estrelas.<br>Constelação nave louca<br>Aa vida é pouca e o que vale é se querer mais e mais que mais",
      "Papapararara...."
    ]
  },
  {
    "id": "catanduvas-112",
    "name": "Celebrai com Júbilo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=131",
    "letra_url": "",
    "content": [
      "Celebrai com Júbilo ao senhor<br>Todos os moradores da terra<br>Servir ao Senhor com alegria<br>Apresentai-vos a Ele com cânticos<br>Sabeis que o Senhor é bom e eterna é a sua bondade, e sua fidelidade.<br>De geração a geração.",
      "Aleluia, Glória e Aleluia. ( 4x )<br>Sem Jesus não dá",
      "Não dá, não dá (3x)<br>oba, oba, oba, oba, Ah!",
      "É... Filho de José...",
      "I... Ele está aqui...",
      "Ó... No meio de nós...",
      "U... Ele é Jesus..."
    ]
  },
  {
    "id": "catanduvas-113",
    "name": "Como é grande o meu amor por você",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=132",
    "letra_url": "",
    "content": [
      "Eu tenho tanto pra lhe falar<br>Mas com palavras não sei dizer<br>Como é grande o meu amor por você<br>E não há nada pra comparar<br>Para poder lhes explicar<br>Como é grande o meu amor por você.",
      "Nem mesmo o céu nem as estrelas<br>Nem mesmo o mar e o infinito<br>Não é maior que o meu amor<br>Nem mais bonito<br>Me desespero a procurar<br>Alguma forma de lhe falar",
      "Como é grande o meu amor por você<br>Nunca se esqueça nenhum segundo<br>Que eu tenho amor maior do mundo<br>Como é grande o meu amor por você."
    ]
  },
  {
    "id": "catanduvas-115",
    "name": "Canção do Amor talvez",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=134",
    "letra_url": "",
    "content": [
      "O amor talvez é como o sol, nas trevas de alguém<br>O amor é dar abrigo se a tempestade vem<br>E quando tudo é escuro e a vida é solidão<br>O amor é que ilumina o coração.<br>O amor talvez é uma janela, que a luz do sol nos traz<br>Nos convida a olhar por ela e nos mostra muito mais",
      "E mesmo a quem não queira ver o sol com sua luz<br>O amor suavemente ao sol conduz",
      "O amor quem sabe é como a flor, talvez um mal me quer<br>Pra qualquer um é gozo é dor<br>É um jeito de querer<br>Tem gente que até mesmo diz que amou e é infeliz<br>Existe até quem se cansou e nunca mais tentou<br>O amor talvez se passa de conflitos e paixões",
      "Ou das cinzas que eram palhas, resquícios ilusões<br>Mas seu viver mil anos e então recomeçar<br>Lutando pelo amor vais me encontrar"
    ]
  },
  {
    "id": "catanduvas-116",
    "name": "Celebra a Vitória",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=9tIC4AhGxUc",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=135",
    "letra_url": "",
    "content": [
      "Vê! Quem te elegeu, te ungiu e consagrou<br>Não temas! Nos lábios santos teu nome ressoou<br>Não te chamou como um servo qualquer<br>Mas com carinho, um filho seu<br>Te capacitou, toda força te deu<br>Amparou e acolheu",
      "Ergue-te, pois, Deus te fez um vencedor!",
      "Celebra a vitória!<br>O Senhor Jesus regressando está<br>Vitória? Canta com unção tua vida!",
      "Crê! O tempo é curto e não dá pra esperar<br>Tu não vês? O tentador só procura te enganar<br>Dizendo que tens mil motivos enfim<br>Para tudo abandonar<br>Abraça o que é teu, permanece fiel<br>Luta sem desanimar",
      "Ergue-te, pois, Deus te fez um vencedor!"
    ]
  },
  {
    "id": "catanduvas-118",
    "name": "Cidadão",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=137",
    "letra_url": "",
    "content": [
      "Ta vendo aquele edifício moço, ajudei a levantar<br>Foi um tempo de aflição eram quatro condução duas para ir e duas para voltar.<br>Hoje depois de pronto olho pra cima e fico tonto<br>Mas me chega um cidadão, e me diz desconfiado<br>Tu tai admirado ou ta querendo roubar.<br>Meu domingo está perdido vou pra casa entristecido, da vontade de beber.",
      "E pra aumentar o meu tédio eu não posso olhar prédio que eu ajudei a fazer.",
      "Ta vendo aquele colégio moço, eu também trabalhei lá.<br>Lá eu quase me arrebento, pus a massa, fiz cimento, ajudei a rebocar.<br>Minha filha inocente vem pra mim toda contente, pai vou me matricular.<br>Mas me diz um cidadão, criança de pé no chão aqui não pode estudar.<br>Essa dor doeu mais forte porque que eu deixei o norte eu me pus a me dizer.<br>Lá a seca castigava, mas o pouco que eu plantava eu tinha direito a comer.",
      "Ta vendo aquela igreja moço, onde o padre diz amém.<br>Pus o sino e o badalo, enchi minhas mãos de calo, lá eu trabalhei também.<br>Aí sim valeu a pena, tem quermesse tem novena e o padre me deixa entrar.<br>Foi lá que Cristo me disse rapaz deixa de tolice não se deixe amedrontar.<br>Fui eu quem criou a terra enchi os rios fiz a serra não deixei nada faltar.<br>Hoje o homem criou asas e na maioria das casas eu também não posso entrar."
    ]
  },
  {
    "id": "catanduvas-119",
    "name": "Cantai louvores à Deus",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=138",
    "letra_url": "",
    "content": [
      "Cantai louvores a Deus<br>Cantai louvores a Deus, todos os povos! (2x)",
      "Aclamemos aquele, que fez o céu<br>A terra e tudo aquilo que se vê, a terra eu e você<br>Cantemos ao Senhor!",
      "Ao Senhor toda glória, proclamai entre as nações só o Senhor é rei<br>Ele julga os povos com retidão<br>Só Ele é Senhor!"
    ]
  },
  {
    "id": "catanduvas-120",
    "name": "Canção para Deus",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=139",
    "letra_url": "",
    "content": [
      "Creio na eficácia da palavra do Senhor.<br>Perdoou-nos da vergonha com seu filho, por amor.<br>A mediocridade do homem carne transformou-se<br>Em vida, em paz, em canto, em amor<br>Devo ter somente Deus como único guia<br>Ele é um Deus zeloso e não divide sua soberania",
      "Ele é a essência tão real quanto a vida<br>É a força, o amor, a paz, a verdade",
      "Sei que eu não vou mais voltar,<br>Tive a minha vez de encontrar<br>A luz que eu procuro está,<br>Na mancha vermelha da cruz.<br>E assim eu sigo confiando no senhor<br>Com a certeza que o mundo não vence sem o amor",
      "E é na lei do amor que alimento a esperança<br>Você pode aprender olhando para as crianças."
    ]
  },
  {
    "id": "catanduvas-121",
    "name": "Deus é Dez",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=c4ehFN4_SZA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=140",
    "letra_url": "",
    "content": [
      "Venha viver uma grande emoção<br>E sentir no peito uma explosão<br>O amor verdadeiro ele quer te dar.<br>Vale a pena abrir o coração<br>E deixar Deus viver, junto com você<br>Ele é grande, Ele é puro, Ele é mais. Deus é dez",
      "Deus é dez, pra mim<br>Deus é dez pra você<br>Deus é dez pra todos nós, Deus é dez."
    ]
  },
  {
    "id": "catanduvas-122",
    "name": "Deus Quero Louvar-te",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=A8KuLbUQ0Mg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=141",
    "letra_url": "",
    "content": [
      "Deus quero louvar-te<br>Quero adorar-te<br>Quero te servir, quero transmitir<br>Deus quero louvar-te<br>Deus quero louvar-te<br>Quero adorar-te",
      "Sempre ao cantar<br>Eu só quero dar glórias ao meu Deus",
      "Eu vou caminhando, vivendo o amor<br>Erguendo os meus braços, eu louvo ao Senhor<br>Quero proclamá-lo no dia a dia<br>Sempre cantando glória, aleluia!",
      "Alêluia..."
    ]
  },
  {
    "id": "catanduvas-123",
    "name": "Jesus Está Aqui",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=142",
    "letra_url": "",
    "content": [
      "Deus está aqui. ( Aleluia... )<br>Tão certo quanto o ar que eu respiro.<br>Tão certo como o amanhã que se levanta.<br>Tão certo como eu te falo e podes me ouvir.",
      "Jesus está aqui. ( Aleluia... )<br>Tão certo quanto o ar que eu respiro.<br>Tão certo como o amanhã que se levanta.<br>Tão certo como eu te falo e podes me ouvir.",
      "O Espírito está aqui.......",
      "Maria está aqui....."
    ]
  },
  {
    "id": "catanduvas-124",
    "name": "Deus imenso",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=143",
    "letra_url": "",
    "content": [
      "Não sou nada, eu bem sei<br>Tão pequeno, um grão de areia em tuas mãos<br>Barco à vela que se abandona<br>Segue o rumo e vai buscando o alto mar",
      "Assim me encontro diante de Ti<br>Um Deus imenso que por amor se deixa alcançar",
      "Te adorarei, meu Deus, enquanto eu existir<br>Proclamarei as maravilhas que fizeste em mim<br>O teu calor me envolve, o teu olhar me acalma<br>E em teus braços o teu amor / Inflama minha alma<br>Que posso mais dizer se o coração já disse!<br>Te amo"
    ]
  },
  {
    "id": "catanduvas-125",
    "name": "Doce é sentir",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=2qf2O7xX3iU",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=144",
    "letra_url": "",
    "content": [
      "Doce é sentir em meu coração<br>Humildemente, vai nascendo o amor.<br>Doce é saber, não estou sozinho<br>Sou uma parte de uma imensa vida<br>Que generosa, reluz em torno a mim<br>Imenso dom do teu amor sem fim.",
      "O céu nos deste e as estrelas claras<br>Nosso irmão sol, nossa irmã a lua<br>Nossa mãe terra, com frutos, campos flores<br>O fogo e o vento, o ar e a água pura, fonte de vida de toda criatura.<br>Imenso dom do teu amor sem fim. Imenso dom do teu amor sem fim."
    ]
  },
  {
    "id": "catanduvas-126",
    "name": "E a terra será",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=145",
    "letra_url": "",
    "content": [
      "Como o por do sol, o milênio vai passando<br>E de esperança, leva as mãos cheias.<br>E o novo milênio virá, e verá florescer nesta terra<br>O amor que existe entre nós, Crescerá.",
      "Queremos que seja/ e a terra será/ um grande<br>Jardim/ que não terá norte e sul/ e o mundo verá/<br>Uma só humanidade/ queremos que seja/ e a terra<br>Será/ um grande jardim/ que se abrirá e será/ como",
      "Deus o criou a sua casa entre os homens.<br>Teremos um mundo novo, em nossas mãos<br>E os construímos, com a nossa vida<br>E um dia já chegou como rede abraça a terra<br>Não mais divisões entre nós. Unidade."
    ]
  },
  {
    "id": "catanduvas-127",
    "name": "Estou voltando",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=146",
    "letra_url": "",
    "content": [
      "Estou voltando à casa de meu Pai<br>Pra receber a paz que não se vai<br>Quero pedir perdão porque errei<br>Não quero mais voltar nos caminhos onde andei.",
      "Ah! Como é bom ser perdoado<br>Das coisas que eu fiz de errado<br>O meu caminho agora é<br>Seguir os passos de Jesus de Nazaré.<br>O meu caminho agora é<br>Seguir os passos de Jesus de Nazaré."
    ]
  },
  {
    "id": "catanduvas-128",
    "name": "Eu quero amar",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=147",
    "letra_url": "",
    "content": [
      "Eu quero amar eu quero ser<br>Aquilo que Deus quer. (2x)",
      "Sozinho eu não posso mais<br>Sozinho eu não posso mais<br>Sozinho eu não posso mais viver",
      "Vem Espírito, vem Espírito<br>Sozinho eu não posso mais (2x)<br>Sozinho eu não posso mais viver."
    ]
  },
  {
    "id": "catanduvas-129",
    "name": "Erguei as mãos",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=148",
    "letra_url": "",
    "content": [
      "Erguei as mãos e daí glória a Deus,<br>Erguei as mãos e daí glória a Deus,<br>Erguei as mãos e cantai como os filhos do Senhor.",
      "Os animaizinhos, subiram de dois em dois ( 2x ).",
      "O elefante e os passarinhos como filhos do Senhor Ref..",
      "Os animaizinhos subiram de dois em dois (2x)",
      "A minhoquinha e os pingüins como os filhos do Senhor . Ref...",
      "Os animaizinhos subiram de dois em dois (2x)",
      "O canguru e o sapinho como os filhos do Senhor"
    ]
  },
  {
    "id": "catanduvas-130",
    "name": "Estrela da manhã",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=149",
    "letra_url": "",
    "content": [
      "O Mãe ora pelos teus e intercede a Deus<br>Da tua proteção<br>Jesus, vem nos ajudar neste caminhar, nos acompanhar.<br>Quero ser um filho como foste a Maria<br>Quero Ter a graça de ser exemplo de amor<br>Quero a vida inteira te adorar ó meu Senhor",
      "Não vou deixar em vão o sangue que se derramou.",
      "Jesus, vem nos ajudar neste caminhar, nos acompanhar.<br>O Mãe ora pelos teus, intercede a Deus da tua proteção.<br>Estrela da manhã a nos guiar entre os espinhos<br>Luz que ilumina os caminhos de teus filhos<br>Força e paz Maria, tu nos traz ao coração<br>Jamais esquecerei que o teu sim fez a união"
    ]
  },
  {
    "id": "catanduvas-131",
    "name": "Eu Celebrarei",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=6ANyXL69WjQ",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=150",
    "letra_url": "",
    "content": [
      "Eu celebrarei, cantando ao Senhor, e só Nele me alegrarei...<br>Eu celebrarei, cantando ao Senhor, e só Nele me alegrarei...",
      "Eu O louvo, e adoro porque tem triunfado.<br>Eu O louvo, e adoro porque tem triunfado.",
      "Santo é o Senhor Rei do Universo. Santo é o Senhor Rei do Universo.<br>Santo é o Senhor Rei do Universo. Porque santo é ...",
      "Hosana nas alturas, hosana nas alturas.<br>Hosana nas alturas, porque santo és.",
      "Bendito é, bendito o que vem. Bendito é, bendito o que vem<br>Bendito é, bendito o que vem. Em nome de Deus.",
      "Hosana nas alturas, hosana nas alturas.<br>Hosana nas alturas, porque santo és.",
      "Porque santo éééééééé.................s"
    ]
  },
  {
    "id": "catanduvas-132",
    "name": "Eu quero um rio",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=151",
    "letra_url": "",
    "content": [
      "Tchuba-Tchuba...",
      "Existe um poço, no meio do deserto<br>O povo passa perto, da sede a reclamar.",
      "Eu quero um rio de água viva!<br>Eu quero um sopro de esperança<br>Minha alma segue e não se cansa de caminhar..<br>Se tu soubesses quem pode dar-te a vida<br>Seria dissolvida a magoa mais cruel.",
      "Jesus é a vida, vencendo toda a morte<br>Mudando nossa sorte livrando-nos do mal."
    ]
  },
  {
    "id": "catanduvas-133",
    "name": "Faço nova todas as coisas",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=152",
    "letra_url": "",
    "content": [
      "Eis que faço novas todas as coisas ...<br>É vida que brota da vida,<br>É fruto que cresce no amor,<br>É vida que vence a morte,<br>É vida que vem do Senhor. (bis)",
      "Deixei o sepulcro vazio,<br>A morte não me segurou,<br>A pedra que então me prendia<br>No terceiro dia rolou. (bis)",
      "Eu hoje lhe dou vida nova,<br>Renovo em ti o amor,<br>Lhe dou uma nova esperança,<br>Tudo o que era velho passou. (bis)"
    ]
  },
  {
    "id": "catanduvas-134",
    "name": "Glória, Glória, Aleluia",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=153",
    "letra_url": "",
    "content": [
      "Glória, glória aleluia<br>Glória, glória aleluia<br>Glória, glória aleluia<br>Louvemos ao Senhor.<br>Na beleza do que vemos Deus nos fala ao coração<br>Tudo canta, Deus é grande Deus é bom e Deus é Pai",
      "É seu filho Jesus Cristo que nos une pelo amor<br>Louvemos ao Senhor.",
      "Deus nos fez comunidade prá vivermos como irmãos<br>Braços dados todos juntos caminhamos sem parar<br>Jesus Cristo vai conosco<br>Ele é jovem como nós, louvemos ao Senhor."
    ]
  },
  {
    "id": "catanduvas-135",
    "name": "Hino do REJOC",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=155",
    "letra_url": "",
    "content": [
      "Nos tempos vividos de hoje, não há tempo para se amar.<br>Nos dias que tração a vida há muito prá se preocupar<br>Mas hoje estamos unidos cantamos a mesma canção<br>O tempo quem faz é a gente vem cantar também meu irmão.",
      "O REJOC é amor;<br>O REJOC é união;<br>Ser REJOC é ser gente;<br>Ser REJOC é ser cristão."
    ]
  },
  {
    "id": "catanduvas-136",
    "name": "Hino do ALDEIA",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=157",
    "letra_url": "",
    "content": [
      "Na Aldeia de Cristo com Jesus vamos lá<br>Na Aldeia de Cristo vamos todos cantar,<br>Na Aldeia de Cristo o Amor vai brotar<br>Pra Aldeia de Cristo vamos lá.<br>Viemos por outro objetivo<br>Viemos aqui para Cristo encontrar,",
      "Buscando o amor, o caminho da paz<br>E a alegria que toda a natureza vem nos dar.",
      "Cantar pelo sol que amanhece<br>Pelo rio que leva e purifica,<br>Cantar pelas aves, planando no ar<br>Por todas as estrela e a beleza do luar"
    ]
  },
  {
    "id": "catanduvas-137",
    "name": "Hino do RAVI",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=158",
    "letra_url": "",
    "content": [
      "Em volta, toda a natureza<br>Convida a pensar diferente<br>Se estamos todos reunidos<br>A vida, vamos celebrar<br>O rio que sacia a sede<br>A terra, abrigo da semente",
      "O beijo do amigo, inocente<br>Presença de Deus entre a gente",
      "RAVI, RAVI. RAVI, assim vamos cantar<br>RAVI, RAVI, RAVI, deixe-se contagiar<br>RAVI, RAVI, RAVI é um jeito de viver<br>RAVI, RAVI, RAVI, vamos juntos aprender<br>Aqui todos somos amigos, todos se parecem irmãos<br>Abraço fraterno vou dar, em todo que se aproximar",
      "No rosto de toda essa gente<br>brilha a luz de Jesus que está à frente<br>O tau que coloco no peito<br>O amor de Francisco presente"
    ]
  },
  {
    "id": "catanduvas-138",
    "name": "Homem",
    "artist": "Roberto Carlos",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=159",
    "letra_url": "",
    "content": [
      "Um certo dia um homem esteve aqui<br>Tinha o olhar mais belo que já existiu, tinha no cantar uma oração<br>E no falar a mais linda canção que já se ouviu<br>Sua voz falava só de amor, todo gesto seu era de amor e paz ele trazia no coração.<br>Ele pelos campos caminhou, subiu as montanhas e falou do amor maior<br>Fez a luz brilhar na escuridão",
      "O sol nascer em cada coração que compreendeu<br>Que além da vida que se tem, existe uma outra vida além<br>E assim, no renascer, morrer não é o fim.",
      "Tudo que aqui ele deixou, não passou e vai sempre existir<br>Flores nos lugares que pisou, e um caminho certo pra seguir<br>Eu sei que um dia Ele vai voltar, e nos mesmos campos procurar o que plantou.<br>E colher o que de bom nasceu, chorar pela semente que morreu sem florescer.<br>Mas ainda é tempo de plantar, fazer dentro de si a flor do bem crescer<br>Pra lhe entregar quando ele aqui voltar."
    ]
  },
  {
    "id": "catanduvas-139",
    "name": "Inunda meu ser",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=Mf9lbvodeHk",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=160",
    "letra_url": "",
    "content": [
      "Espírito Santo de Deus. Inunda meu ser. Inunda meu ser.<br>Quero sentir o amor, do meu Senhor, do meu Senhor.",
      "Pra poder perdoar o meu irmão, abrir meu coração, viver o amor.<br>Pra sentir a paz interior, sobre o mal ser vencedor,<br>Alegrar-me em Ti!",
      "Inunda meu ser (Ah, inunda meu ser)<br>Inunda meu ser (Ah, inunda meu ser) ( 4x )"
    ]
  },
  {
    "id": "catanduvas-140",
    "name": "Jesus Cristo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=161",
    "letra_url": "",
    "content": [
      "Jesus Cristo, Jesus Cristo, Jesus Cristo<br>Eu estou aqui (2x)<br>Olho pro céu e vejo uma nuvem branca que vai passando<br>Olho pra terra e vejo uma multidão que vai caminhando<br>Como essa nuvem branca essa gente não sabe aonde vai<br>Quem poderá dizer o caminho certo é você meu Pai.",
      "Toda essa multidão tem no peito amor e procura a paz<br>Mas apesar de tudo a esperança não se desfaz<br>Olhando a flor que nasce no chão daquele que tem amor<br>Olho pro céu e vejo crescer a fé no meu salvador",
      "Em cada esquina eu vejo o olhar perdido de um irmão<br>Em busca do mesmo bem nessa direção caminhando vem<br>É meu desejo ver aumentando sempre essa procissão<br>Para que todos cantem na mesma voz essa oração"
    ]
  },
  {
    "id": "catanduvas-141",
    "name": "Levanta-te",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=162",
    "letra_url": "",
    "content": [
      "Levanta-te, Levanta-te Senhor (2x)<br>Fujam diante de Ti os teus inimigos<br>Se dispersem diante de Ti<br>Todos aqueles que aborrecem sua presença",
      "Tua presença reinará sobre todo o império<br>Tua presença reinará, governará<br>sobre todos os principados"
    ]
  },
  {
    "id": "catanduvas-143",
    "name": "Não dá mais pra voltar",
    "artist": "Autoria: Nelsinho Corrêa",
    "youtube_url": "https://www.youtube.com/watch?v=L-IsSujnr8o",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=166",
    "letra_url": "",
    "content": [
      "Não dá mais pra voltar, o barco está em alto mar.<br>Não dá mais pra voltar, o barco está em alto mar.",
      "Não dá mais pra negar, o mar é Deus e o barco sou eu.<br>E o vento forte que me leva pra frente é o amor de Deus.<br>Não dá mais pra negar, o mar é Deus e o barco sou eu.<br>E o vento forte que me leva pra frente é o amor de Deus.",
      "Não dá nem mais pra ver o porto que era seguro.<br>Eu sou impulsionado a desbravar um novo mundo.",
      "Não dá mais pra negar, o mar é Deus e o barco sou eu.<br>E o vento forte que me leva pra frente é o amor de Deus.<br>Não dá mais pra negar, o mar é Deus e o barco sou eu.<br>E o vento forte que me leva pra frente é o amor de Deus. INTR."
    ]
  },
  {
    "id": "catanduvas-144",
    "name": "Podes reinar",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=Gg7iBaDyOGI",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=167",
    "letra_url": "",
    "content": [
      "Senhor eu sei que Teu este lugar,<br>Todos querem te adorar, toma Tua direção.<br>Sim, óh vem, óh Santo Espírito os espaços preencher,<br>Reverência a tua voz vamos fazer.",
      "Podes reinar Senhor Jesus, oh sim.<br>O Teu poder teu povo sentirá!<br>Que bom Senhor saber que estás presente aqui.<br>Reina Senhor neste lugar!",
      "Visita cada irmão, óh meu Senhor,<br>Dá-lhe paz interior e razões pra te louvar.<br>Desfaz todas tristezas, incertezas, desamor,<br>Glorifica o Teu nome, óh meu Senhor.",
      "Podes reinar..."
    ]
  },
  {
    "id": "catanduvas-145",
    "name": "Quero e preciso",
    "artist": "Dunga",
    "youtube_url": "https://www.youtube.com/watch?v=Hf4bVSgVazY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=168",
    "letra_url": "",
    "content": [
      "Eu sei, seu Espírito está agindo, passo a passo sei que encontrarei<br>Sua vontade em minha vida<br>Rompe dentro em mim um amor inovador<br>Sinto gosto em tua palavra, amor a hóstia consagrada",
      "Eu quero te louvar com todo o meu ser<br>De toda a minha alma Mesmo sem entender<br>Preciso te seguir Seu amor vou perseguir<br>Eu abro todo o meu ser tua vontade tem que acontecer",
      "Eu sei, não pertenço a este mundo tenho fome e sede do Senhor<br>Alimento que vem do lugar que eu sou<br>Treme o meu ser e teme o meu viver, eu sei tu és o meu Senhor<br>Da minha vida és o Salvador. REFRÃO"
    ]
  },
  {
    "id": "catanduvas-146",
    "name": "Segura na mão de Deus",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=chGe2ga3h2A",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=169",
    "letra_url": "",
    "content": [
      "Se as águas do mar da vida quiserem te afogar segura na mão de Deus e vai.<br>Se as tristezas desta vida quiserem te sufocar segura na mão de Deus e vai.",
      "Segura na mão de Deus, segura na mão de Deus, pois ela, ela te sustentará.<br>Não temas, segue adiante e não olhes para trás.<br>Segura na mão de Deus e vai.",
      "Se a jornada é pesada e te cansas da caminhada, segura na mão de Deus e vai.<br>Orando, jejuando, confiando e confessando, segura na mão de Deus e vai.",
      "O Espírito do Senhor sempre te revestirá, segura na mão de Deus e vai.<br>Jesus Cristo prometeu que jamais te deixará, segura na mão de Deus e vai."
    ]
  },
  {
    "id": "catanduvas-147",
    "name": "Um coração para amar",
    "artist": "Pe. Zezinho",
    "youtube_url": "https://www.youtube.com/watch?v=pyFnJ3d40RI",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=170",
    "letra_url": "",
    "content": [
      "Um coração para amar, pra perdoar e sentir,<br>Para chorar e sorrir ao me criar Tu me deste.<br>Um coração pra sonhar, inquieto e sempre a bater,<br>Ansioso por entender as coisas que Tu disseste.",
      "Eis o que eu venho te dar, eis o que eu ponho no altar,<br>Toma Senhor que ele é Teu, meu coração não é meu.<br>Eis o que eu venho te dar, eis o que eu ponho no altar,<br>Toma Senhor que ele é Teu, meu coração não é meu<br>Quero que o meu coração seja tão cheio de paz,<br>Que não se sinta capaz de sentir ódio ou rancor.",
      "Quero que a minha oração possa me amadurecer<br>Leve-me a compreender as conseqüências do amor."
    ]
  },
  {
    "id": "catanduvas-148",
    "name": "Historia de Maria",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=172",
    "letra_url": "",
    "content": [
      "Vou lhe contar uma história, de uma jovem chamada Maria<br>Em Nazaré da Galiléia, outra igual eu não sei se existia<br>Não sei se eram verdes seus olhos, se tinha cabelos morenos,<br>Só sei que Maria de Nazaré resolveu se casar com José.<br>Vou começar minha história, relembrando as garotas de então<br>Em Nazaré da Galiléia, o assunto era libertação",
      "Não sei se eram verdes seus olhos, se tinha cabelos morenos<br>Só sei que Maria de Nazaré resolveu assumir sua fé.<br>Vou prosseguir minha história relembrando as idéias que havia<br>Em Nazaré da Galiléia, a mulher muito pouco valia<br>Não sei se eram verdes seus olhos, se tinha cabelos morenos<br>Só sei que Maria de Nazaré, foi a santa mulher de José.",
      "Vou recordar nesta história, as batalhas que o mundo hoje trava<br>Em Nazaré da Galiléia, lá também já se massificava<br>Não sei se eram verdes seus olhos, se tinha cabelos morenos,<br>Só sei que Maria de Nazaré, inda não conhecera José.<br>A jovem senhora um dia, recebeu um recado divino<br>Por ela o amor nasceria, a verdade seria um menino",
      "Não sei se eram verdes seus olhos ,se tinha cabelos morenos<br>Só sei que Maria de Nazaré, aceitou mas não disse a José.<br>Vou lhe falar da agonia, que nos dois corações se criou<br>Pois ela explicar não podia, e o marido julgar não ousou<br>Não sei se eram verdes seus olhos, se tinha cabelos morenos<br>Só sei que Maria de Nazaré, mereceu o amor de José.",
      "Para Belém noite e dia, caminharam pro recenseamento<br>Ninguém deu abrigo a Maria, não havia mais alojamento<br>Não sei se eram verdes seus olhos, se tinha cabelos morenos<br>Só sei que no ventre daquela flor, rejeitaram o libertador<br>Vou terminar minha história, recordando os casais de hoje em dia<br>Em Nazaré da Galiléia, o divórcio também existia",
      "Não sei se eram verdes seus olhos, não sei se foi loira ou morena<br>Só sei que Maria de Nazaré, foi fiel a seu Deus e a José."
    ]
  },
  {
    "id": "catanduvas-150",
    "name": "Louvado seja meu Senhor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=174",
    "letra_url": "",
    "content": [
      "Louvado seja meu Senhor, louvado seja meu Senhor<br>Louvado seja meu Senhor, louvado seja meu Senhor",
      "Por todas as suas criaturas, pelo sol e pela a lua<br>Pelas estrelas do firmamento, pela água e pelo fogo",
      "Por aqueles que agora são felizes, por aqueles que agora choram<br>Por aqueles que agora nascem, por aqueles que agora morrem.",
      "O que dá sentido a vida, é amar-te e louvar-te<br>Para que a nossa vida, seja sempre uma canção."
    ]
  },
  {
    "id": "catanduvas-151",
    "name": "Maria de Deus, Senhora da paz",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=ZsSXEGSV9uA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=175",
    "letra_url": "",
    "content": [
      "É bom estarmos juntos nesta mesa do senhor.<br>E sentirmos. Sua presença no calor do nosso irmão.<br>Deus nos reuni aqui, em um só Espírito, em um só coração<br>Toda família vem, não falta ninguém nesta comunhão.",
      "E vem cantando entre nós, Maria de Deus senhora da paz<br>E vem orando por nós a mãe de Jesus.",
      "Maria, nossa Mãezinha, nos convida a união.<br>Sua presença une, faz-nos todos mais irmãos.<br>Nossa Senhora escuta o nosso silêncio, a nossa oração.<br>E apresenta ao filho que se dá no vinho, que se dá no pão."
    ]
  },
  {
    "id": "catanduvas-152",
    "name": "Meu coração é para ti",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=m8sHGJ0DCg4",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=176",
    "letra_url": "",
    "content": [
      "Meu coração é para Ti, Senhor. Meu coração é para Ti, Senhor.<br>Meu coração é para Ti, Senhor. Meu coração é para Ti.<br>Porque Tu me deste a vida, porque Tu me deste o existir,<br>Porque Tu me deste o carinho, me deste o amor !",
      "Pão e vinho são pra Ti, Senhor. Pão e vinho são pra Ti, Senhor.<br>Pão e vinho são pra Ti, Senhor. Pão e vinho são pra Ti.<br>Porque Tu me deste a vida, porque Tu me deste o existir,<br>Porque Tu me deste o carinho, me deste o amor!",
      "A minha vida é para Ti, Senhor. A minha vida é para Ti, Senhor.<br>A minha vida é para Ti, Senhor. A minha vida é para Ti.<br>Porque Tu me deste a vida, porque Tu me deste o existir,<br>Porque Tu me deste o carinho, me deste o amor!"
    ]
  },
  {
    "id": "catanduvas-153",
    "name": "Morada Santa",
    "artist": "Márcio Pacheco",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=177",
    "letra_url": "",
    "content": [
      "Basta que me toques e serei feliz<br>Basta que eu Te encontre e terei a paz<br>Sinto que me queres ao Teu lado sim<br>Para ser morada santa da Tua graça",
      "Teu espírito cura<br>O Teu nome salva<br>Tua paz renova<br>Teu amor me santifica"
    ]
  },
  {
    "id": "catanduvas-154",
    "name": "Marchando para o Senhor",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=178",
    "letra_url": "",
    "content": [
      "Olha só quem vem lá<br>Marchando para nos salvar<br>É o exército de Deus<br>E eu também quero marchar",
      "E eu corro, eu pulo e giro<br>E levanto os meus braços para o ar<br>Saudando o exército de Deus<br>Que vem para nos salvar"
    ]
  },
  {
    "id": "catanduvas-155",
    "name": "Mãe do novo homem",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=GTvc8uui2t8",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=179",
    "letra_url": "",
    "content": [
      "Singela doce pura, Maria de José<br>Mãe terna e escolhida, és Mãe leal da fé<br>Seu nome é Mari...a de Deus",
      "Maria Santa e fiel, ensina-nos a viver como escolhidos<br>Olhos voltados para o céu e por eles construir a nova vida.",
      "Mãe da obediência da graça e do amor<br>Que os homens se encontrem no filho desta flor<br>Seu nome é Mari...a de Deus."
    ]
  },
  {
    "id": "catanduvas-156",
    "name": "Mãe do Céu Morena",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=XuexYSnlQhM",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=180",
    "letra_url": "",
    "content": [
      "Mãe do Céu morena, Senhora da América latina<br>De olhar e caridade tão divina, de cor igual a cor de tantas raças<br>Virgem tão serena, Senhora destes povos tão sofridos<br>Patrona dos pequenos e oprimidos, derrama sobre nós as<br>tuas graças",
      "Derrama sobre os jovens tua luz, aos pobres vem mostrar o teu Jesus<br>Ao mundo inteiro traz o teu amor de mãe<br>Ensina quem tem tudo a partilhar, Ensina quem tem pouco a não cansar<br>E faz o nosso povo caminhar em paz",
      "Derrama a esperança sobre nós,",
      "Ensina o povo a não calar a voz",
      "Desperta o coração de quem não acordou",
      "Ensina que a justiça é condição de construir",
      "um mundo mais irmão e faz o nosso povo conhecer Jesus"
    ]
  },
  {
    "id": "catanduvas-157",
    "name": "Me faz novo",
    "artist": "Cosme",
    "youtube_url": "https://www.youtube.com/watch?v=RyZbwneyw3A",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=181",
    "letra_url": "",
    "content": [
      "Me faz novo, todo novo<br>Renovado em Jesus",
      "Me faz novo, todo novo<br>Renovado em Jesus",
      "Espírito Santo vem<br>Santo vem<br>Espírito Santo vem<br>Santo vem, espírito de Deus"
    ]
  },
  {
    "id": "catanduvas-158",
    "name": "Nossa Senhora",
    "artist": "Roberto Carlos",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=182",
    "letra_url": "",
    "content": [
      "Cubra-me com seu manto de amor, guarda-me na paz de seu olhar<br>Cura-me as feridas e a dor.... me faz suportar....<br>Que as pedras do meu caminho... meus pés suportem a pisar...<br>Mesmo ferido de espinhos... me ajude a passar...<br>Se ficam magoas de mim... Mãe tira do meu coração...<br>E aqueles que eu fiz sofrer... Peço perdão...",
      "Se eu curvar meu corpo na dor... Me alivia o peso da cruz...<br>Interceda por mim minha Mãe... Junto a Jesus.<br>Nossa Senhora me de a mão cuida do meu coração<br>Da minha vida... do meu destino<br>Nossa senhora me de a mão cuida do meu coração<br>Da minha vida... do meu destino, do meu caminho cuida de mim.",
      "Sempre que meu pranto rolar... põe sobre mim suas mãos...<br>Aumenta minha fé e acalma... o meu coração<br>Grande é a procissão a pedir... a misericórdia o perdão<br>A cura do corpo e da alma... a salvação. ( ref..)<br>Pobres pecadores ó mãe... tão necessitados de vós<br>Santa mãe de deus tende piedade .... de nós",
      "De joelho aos vossos pés... estendei a nós vossas mãos<br>Rogai por nós vossos filhos... meus irmãos."
    ]
  },
  {
    "id": "catanduvas-159",
    "name": "Nova criatura Sou",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=183",
    "letra_url": "",
    "content": [
      "Só o poder de Deus pode mudar teu ser<br>A prova que te dou. Ele mudou o meu<br>Não vês que sou feliz seguindo ao Senhor.",
      "Nova criatura sou,.......no..va sou.<br>Nova criatura sou,......no..va sou."
    ]
  },
  {
    "id": "catanduvas-160",
    "name": "Nova civilização",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=184",
    "letra_url": "",
    "content": [
      "Uma terra que não tem mais fronteiras<br>Mãos que unidas no mundo formarão.<br>Uma corrente mais forte que a guerra e que a morte<br>Nós sabemos, o caminho é o amor.<br>Uma pátria mais justa e mais fraterna, onde juntos construímos a unidade<br>E ninguém é desprezado porque todos são chamados.",
      "Nós sabemos: o caminho é o amor. nós sabemos: o caminho é o amor.",
      "Um novo sol se levanta, pois nasce hoje a civilização do amanhã<br>Uma corrente mais forte, que o ódio e que a morte<br>Nós sabemos: o caminho é o amor.<br>A justiça, novo nome para a paz; o amor leva sempre a perdoar<br>A verdade, a força que nos dá a liberdade.<br>Nós sabemos: o caminho é o amor",
      "E quem ama irradia com a vida, sabe ver o amor além da dor<br>Pois o homem se sente solidário com o mundo.<br>Nós sabemos: o caminho é o amor. Ref...<br>Meu irmão é você que está ao meu lado,todos filhos de Deus, que nos criou. Ele veio<br>a esta terra. Para unir a humanidade.<br>Nós sabemos: o caminho é o amor. Ref..."
    ]
  },
  {
    "id": "catanduvas-161",
    "name": "Ninguém Te ama como Eu",
    "artist": "Martín Valverde",
    "youtube_url": "https://www.youtube.com/watch?v=2n0h6DUKcTU",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=185",
    "letra_url": "",
    "content": [
      "Tenho esperado este momento, tenho esperado que viestes a mim.<br>Tenho esperado que me fales<br>Tenho esperado que estivesses assim<br>Eu sei bem o que tens vivido, sei também que tens chorado.<br>Eu sei bem que tens sofrido, pois permaneço ao teu lado.",
      "Ninguém te ama como Eu, ninguém te ama como eu<br>Olhe pra cruz, esta é a minha grande prova<br>Ninguém te ama como eu<br>Ninguém te ama como eu, ninguém te ama como eu<br>Olhe pra cruz foi por ti porque te amo<br>Ninguém te ama como eu",
      "Eu sei bem o que me dizes ainda que nunca me fales.<br>Eu sei bem o que tens sentido ainda que nunca me reveles<br>Tenho andado ao teu lado, junto a ti permanecido<br>Eu te levo em meus braços, pois sou teu melhor amigo."
    ]
  },
  {
    "id": "catanduvas-162",
    "name": "O Homem de Nazaré",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=187",
    "letra_url": "",
    "content": [
      "Ei! Já chegou o ano 2000, tanto tempo faz que Ele morreu<br>O mundo se modificou, mas ninguém jamais o esqueceu<br>E eu sou ligado no que Ele falou, sou parado no que Ele deixou<br>O mundo só será feliz se a gente cultivar o amor<br>Ei, irmão, vamos seguir com fé<br>Tudo o que ensinou o Homem de Nazaré",
      "Reis e rainhas que este mundo viu, todo povo sempre dirigiu<br>Caminhando em busca de uma luz sob o símbolo de sua cruz<br>E eu sou ligado no que Ele falou sou parado no que Ele deixou<br>O mundo só será feliz se a gente cultivar o amor.<br>Ele era o rei mais foi humilde o tempo inteiro<br>Ele foi filho de carpinteiro, e nasceu em uma manjedoura",
      "Não saiu jamais muito longe de sua cidade<br>Não cursou nenhuma faculdade, mas na vida Ele foi doutor.<br>Ele modificou o mundo inteiro.<br>Ele modificou o mundo inteiro.<br>Ele modificou o mundo inteiro.<br>Ele revolucionou o mundo inteiro."
    ]
  },
  {
    "id": "catanduvas-163",
    "name": "Obra Nova",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=-xPqIF_0NWs",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=188",
    "letra_url": "",
    "content": [
      "Tchurururu, tchurururu, a, a . ( 2x )",
      "Cristo quer fazer em mim uma obra nova<br>E o meu coração quer modificar. (2x)<br>Ele tem muitos planos pra mim.<br>Vida quer me dar. Basta abrir o coração<br>E Ele agirá.",
      "Vem, Espírito Santo, vem nos transformar<br>Vem, Espírito Santo, teu amor nos dar."
    ]
  },
  {
    "id": "catanduvas-164",
    "name": "O Senhor é Rei",
    "artist": "Alfredo",
    "youtube_url": "https://www.youtube.com/watch?v=mt_-Xazaqqw",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=189",
    "letra_url": "",
    "content": [
      "Está no céu...",
      "O Senhor é Rei, o Senhor é meu Pastor e Rei<br>O Senhor é Rei, o Senhor é meu Pastor e Rei<br>O Senhor está no céu<br>O Senhor está no mar<br>Na extensão do infinito",
      "Está no céu, está no mar, na extensão do infinito<br>Está no céu, está no mar, na extensão do infinito",
      "Quando eu vacilar<br>Eu não temerei<br>Pois o Senhor está comigo"
    ]
  },
  {
    "id": "catanduvas-165",
    "name": "O Importante é a Rosa",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=190",
    "letra_url": "",
    "content": [
      "Ei você eu vai sozinho pelas ruas da cidade,<br>Não repare a falsidade dos que vão.<br>Deixe tudo no caminho, vem que é outro o seu destino,<br>Há uma rosa e um menino em você.",
      "O importante é a rosa<br>O importante é a rosa<br>O importante é a rosa, creia em mim ,mas creia em mim",
      "Ei você ao sol poente, olhos claros tão somente,<br>Se esqueceram derrepente de chorar.<br>Ei você que é canção, que do amor fez universo,<br>Pra você todo o meu verso de irmão."
    ]
  },
  {
    "id": "catanduvas-166",
    "name": "Ontem um menino",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=192",
    "letra_url": "",
    "content": [
      "Ontem um menino que brincava me falou<br>Que hoje é semente do amanhã<br>Para não ter medo, que este tempo vai passar<br>Não se desespere não, não pare se sonhar<br>Nunca se entregue nasça sempre com as manhãs<br>Deixe a luz do sol brilhar no céu do teu olhar",
      "Fé na vida, fé no amor, fé no que virá<br>Nós podemos muito, nós podemos mais<br>Vamos lá fazer o que será. ( 2x )"
    ]
  },
  {
    "id": "catanduvas-168",
    "name": "Pão da Vida",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=194",
    "letra_url": "",
    "content": [
      "Eu sempre quis você assim,<br>Tão certo e tão mais perto em mim.<br>E neste gesto entendo quanto<br>Teus filhos buscam a ti Jesus.",
      "Jesus,.......Jesus............. tu és o pão da vida sim.<br>Na comunhão tu me chamas pra caminhada<br>Teu amor sublime está ali,<br>No pão da vida, sim. Jesus Jesus Jesus Jesus Jesus<br>O plano de Deus tu me revelas,<br>O amor finalmente venceu a morte.",
      "Tua ressurreição é prova viva,<br>Da boa nova do senhor."
    ]
  },
  {
    "id": "catanduvas-173",
    "name": "Posso lhe falar de Deus",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=200",
    "letra_url": "",
    "content": [
      "Posso lhe falar de Deus, se quiser<br>Mas meu canto irá dizer tudo que queres saber<br>Para o céu não se irá quem não cantar a canção<br>Que Deus criou com seu louvor. ( 2x )",
      "Canto à ti meu senhor Deus do céu e da terra<br>Para Deus não se promete palavras<br>Sim um puro coração de um cristão<br>Vamos celebrar a Deus que nos deu<br>Liberdade em um mundo que é seu. Ref.."
    ]
  },
  {
    "id": "catanduvas-174",
    "name": "Feliz com Jesus",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=201",
    "letra_url": "",
    "content": [
      "Passe a ser mais feliz tendo o amor por Jesus<br>Vem viver, viver bem, vida igual assim não tem<br>Você vai ter o que ele prometeu<br>A vida eterna te dará<br>Meu amigo venha logo ter Jesus no coração<br>Ele prometeu e te dará a salvação",
      "Venha andar ao lado do Senhor<br>Não seja ovelha sem pastor<br>Deixe se encontrar",
      "Pare pense muito bem somente Jesus lhe convêm<br>E a ti nada faltará se a ele você se juntar",
      "Passe a ser mais feliz com Jesus."
    ]
  },
  {
    "id": "catanduvas-175",
    "name": "Quero dizer yes",
    "artist": "Geraldo Freitas/Márcio Pacheco",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=203",
    "letra_url": "",
    "content": [
      "Porque eu quero dizer sim a Deus<br>Porque eu quero dizer yes<br>O que eu posso dizer se Ele mudou a minha vida<br>O que eu posso fazer se Ele me faz feliz<br>Nada se compara a Sua companhia<br>Que bom saber que nada pode me faltar",
      "Porque eu quero dizer sim a Deus<br>Porque eu quero dizer yes<br>No meu coração o que era dor é alegria<br>O que eu posso querer se Ele me dá a paz<br>Nada se compara a Sua companhia<br>Ele é muito mais do que eu posso imaginar"
    ]
  },
  {
    "id": "catanduvas-176",
    "name": "Quem Não Te Louvará",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=P8CA9fKHR-g",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=204",
    "letra_url": "",
    "content": [
      "Quem não te louvará, ó senhor dos exércitos?<br>Quem não te louvará, ó senhor dos exércitos?",
      "Santo, santo é o senhor Jesus. (bis)",
      "Quem não te louvará, ó senhor dos exércitos?<br>Quem não te louvará, ó senhor dos exércitos?",
      "Justo, justo é o senhor Jesus. (bis)",
      "Quem não te louvará, ó senhor dos exércitos? (BIS)",
      "Forte, forte é o senhor Jesus.(bis)"
    ]
  },
  {
    "id": "catanduvas-177",
    "name": "Quero te dar a paz.",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=nOo0NZfn1hE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=205",
    "letra_url": "",
    "content": [
      "Quero te dar a paz do meu Senhor com muito amor (2x)",
      "Na flor vejo manifestar o poder da criação",
      "Nos teus lábios eu vejo estar o sorriso de um irmão",
      "Toda vez que eu te abraço e aperto a tua mão",
      "Sinto forte o poder do amor dentro do teu coração",
      "Deus é pai e nos protege, Cristo é filho e salvação",
      "Santo Espirito consolador na trindade somos irmãos",
      "Toda vez que eu te abraço e aperto a tua mão",
      "Sinto forte o poder do amor dentro do meu coração"
    ]
  },
  {
    "id": "catanduvas-179",
    "name": "Queima",
    "artist": "Tiago Pagliarini",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=208",
    "letra_url": "",
    "content": [
      "Ei lua, estrelas a fogueira vai queimar.<br>Pecado, solidão e no fogo renovação.",
      "Vem senhor mostra o caminho<br>A trilha da salvação<br>O rumo para os teus filhos<br>E a força do teu perdão",
      "Terra, chuva e ar<br>Fogo, lenha, luar<br>Queima, uma prova de amor<br>Aliança com o criador<br>Ei lua, a fogueira queimou<br>Estrelas a cinza protou.",
      "Ei cristo o amor renasceu<br>Não tenha dúvida ele é o nosso Deus."
    ]
  },
  {
    "id": "catanduvas-180",
    "name": "Quero louvar-te",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=aUMF61kHy0I",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=209",
    "letra_url": "",
    "content": [
      "Quero louvar-te sempre mais e mais<br>Quero louvar-te sempre mais e mais",
      "Buscar o teu poder, tua graça conhecer<br>Quero louvar-te",
      "As aves do céu cantam para ti<br>As feras do campo refletem seu poder<br>Quero cantar<br>Quero levantar as minhas mãos"
    ]
  },
  {
    "id": "catanduvas-181",
    "name": "Renova-me",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=7-GFKMDp8ts",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=210",
    "letra_url": "",
    "content": [
      "Renova-me, Senhor Jesus, já não quero ser igual<br>Renova-me, Senhor Jesus, põe em mim Teu coração",
      "Porque tudo que há dentro de mim<br>Precisa ser mudado, Senhor<br>Porque tudo o que há dentro do meu coração<br>Precisa mais de Ti"
    ]
  },
  {
    "id": "catanduvas-182",
    "name": "Restauração",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=BZqhU494eV0",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=212",
    "letra_url": "",
    "content": [
      "Deus vê o coração. Sonda com a compaixão<br>E sabe o tamanho da tua dor.<br>Ele não pode por limites ao Seu amor, pois<br>Sabe até onde vai o pecador.<br>Lágrimas são suor de almas que lutam só.<br>Só Deus pode entender o que te causa a dor.",
      "Olhe pro teu Senhor, recorra ao Seu favor<br>E creia: Ele é fiel justo é o Seu amor.",
      "Pare de se maltratar! Não queira aos outros culpar<br>Diga por hoje não...Por hoje eu não vou mais pecar<br>Estenda a tua mão e abra o seu coração.<br>Volta pro seu senhor. Se abra a restauração!<br>Com Cristo você vai superar, todas as barreiras passar<br>Todo o pecado vencer. um novo homem vai ... nascer. (E é você)"
    ]
  },
  {
    "id": "catanduvas-183",
    "name": "Rock do pastor",
    "artist": "Pedro",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=213",
    "letra_url": "",
    "content": [
      "Ah! Meu Senhor, hoje eu sei você é meu Pastor<br>Ah! Meu Senhor, hoje eu sei você é meu Pastor<br>Batendo de porta em porta Procurando um caminho<br>Não encontrava paz, felicidade, percebi que estava sozinho<br>Prazeres desta vida já não me sustentavam<br>Só tristeza em minh'alma, pensamentos me atormentavam",
      "Ah! Meu Senhor...<br>Os anjos a minha volta<br>Com Maria me segurando<br>Agora não tem mais volta<br>Jesus eu estou Te amando<br>Meus pecados foram lavados",
      "Pelo sangue do Cordeiro<br>E eu me entrego a Ti, Jesus<br>De todo, por inteiro"
    ]
  },
  {
    "id": "catanduvas-185",
    "name": "Rei Davi",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=215",
    "letra_url": "",
    "content": [
      "Quando o Espírito de Deus se move em mim<br>Eu rezo como o Rei Davi. ( 2x )",
      "Eu rezo, eu rezo, eu rezo como o Rei Davi (2x)",
      "Canto.....",
      "Danço....",
      "Pulo....",
      "Louvo...",
      "Abraço...."
    ]
  },
  {
    "id": "catanduvas-186",
    "name": "Eu vi o senhor (Ricardo Sá)",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=216",
    "letra_url": "",
    "content": [
      "Se eu não tivesse visto aquele jovem dizer:Não uso mais drogas<br>Se eu não tivesse ouvido aquele homem dizendo:Eu creio em Deus!.<br>Se eu não tivesse ouvido aquela música, tão cheia da força de Deus,<br>Capaz de libertar, curar o povo, e levá-lo ao louvor!<br>Mas eu vi, vi o Senhor! Eu vi Jesus curando o seu povo!<br>Mas eu vi, vi o Senhor! Eu vi Jesus aqui!",
      "Se eu não tivesse visto aquela paz ,em meio a tanto sofrer!<br>Se eu não tivesse visto o perdão ,no abraço entre lágrimas!<br>Se eu não tivesse visto aquela jovem ,que já voltou a andar!<br>Se eu não tivesse chorado a vitória daquela família<br>Que voltou a se amar!",
      "Mas eu vi, vi o Senhor....<br>Se eu não tivesse ouvido um sacerdote, tão cheio do poder de Deus!<br>Se eu não tivesse visto o milagre da cura,<br>Daquela mulher, que voltou a viver!<br>Mas eu vi, vi o Senhor...<br>Por isso eu creio, creio sim, com todas as forças, que às vezes nem tenho!",
      "Eu creio, creio sim, eu vi o Senhor aqui<br>Eu Vi, eu vi o Senhor, Eu vi Jesus, curando seu povo"
    ]
  },
  {
    "id": "catanduvas-188",
    "name": "Santo é",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=218",
    "letra_url": "",
    "content": [
      "Santo, Santo é, Santo, Santo é,<br>Deus do Universo, ó Senhor Javé.<br>Santo, Santo é, Santo, Santo é,<br>Deus do Universo, ó Senhor Javé.",
      "O céu e a terra O proclamam glorioso.<br>Hosana, Hosana nas alturas<br>Bendito o que vem em nome do Senhor",
      "Hosana, Hosana nas alturas.<br>Hosana, Hosana ao Rei<br>Hosana, Hosana nas alturas.<br>Hosana, Hosana ao Rei."
    ]
  },
  {
    "id": "catanduvas-189",
    "name": "Cristo tem poder",
    "artist": "Autoria: DR - Arranjo Banda Dominus",
    "youtube_url": "https://www.youtube.com/watch?v=fnPtCOO6hJ0",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=219",
    "letra_url": "",
    "content": [
      "Cristo tem poder, Cristo tem poder, Cristo tem poder,<br>Aleluia tem poder.<br>Cristo tem poder, Cristo tem poder, Jesus Cristo é poderoso, Jesus<br>Cristo tem poder.<br>Na Bíblia está escrito lá no Novo Testamento que em Caná da Galiléia<br>Jesus foi a um casamento, transformando água em vinho e dando ao povo",
      "pra beber, mostrando sua glória, sua força e seu poder.",
      "Na cidade de Naim tinha uma mulher chorando, seu filho ia pro túmulo<br>E o povo carregando. Jesus parou o enterro e o povo reprovou<br>Jesus chamou o morto, e o morto levantou.",
      "Jesus curou o cego entrando em Jericó, salsou a samaritana lá poço de<br>Jacó. No monte das Oliveiras seu poder Ele mostrou,<br>Cinco pães e dois peixinhos, cinco mil alimentou.",
      "Jesus fez maravilhas no deserto da Judéia, curou em Samaria e também na<br>Galiléia. E em Cafarnaum um milagre também fez. Curou lá no caminho<br>Dez leprosos de uma vez.",
      "Jesus fez maravilhas, está fazendo e vai fazer. Só não faz na sua vida<br>Porque você não crê. Ele salva o pecador, dá alegria, gozo e paz.<br>Cura as enfermidades e expulsa satanás."
    ]
  },
  {
    "id": "catanduvas-191",
    "name": "Sabes, Senhor",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=Qbkjk8kMjFA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=222",
    "letra_url": "",
    "content": [
      "Sabes, Se......nhor, o que temos é tão pouco pra dar<br>Mas este pouco, nós queremos com os irmãos compartilhar.",
      "Queremos nesta hora, diante dos irmãos,<br>Comprometer a vida, buscando a união.",
      "Sabemos que é difícil, os bens compartilhar;<br>Mas com a tua graça, Senhor, queremos dar.",
      "Olhando teu exemplo, Senhor, vamos seguir,<br>Fazendo o bem a todos, sem nada exigir."
    ]
  },
  {
    "id": "catanduvas-192",
    "name": "Seu amor é D+",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=224",
    "letra_url": "",
    "content": [
      "Sei que seu coração dói<br>Sei que o mundo lhe destrói<br>Não, não se entregue assim, irmão<br>Vale a pena viver, nova vida viver<br>Vem, deixe tudo para trás<br>Sim, nova vida você vai ganhar",
      "Se a Jesus se entregar<br>Vale a pena tentar, venha experimentar<br>O amor de Deus em mim, está também em você<br>Está vivo em nós, tem um nome: é Jesus<br>A verdade, o caminho e a luz<br>Ele veio nos dar a paz. Seu amor é demais",
      "Está vivo em nós, tem um nome: é Jesus<br>A verdade, o caminho e a luz"
    ]
  },
  {
    "id": "catanduvas-193",
    "name": "Seu nome é Jesus Cristo e passa fome",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=225",
    "letra_url": "",
    "content": [
      "Seu nome é Jesus Cristo e passa fome, e grita pela boca dos famintos<br>E a gente quando vê passa adiante, as vezes pra chegar depressa a igreja<br>Seu nome é Jesus cristo e está sem casa, e dorme pelas beiras das calçadas<br>E a gente quando vê aperta o passo e diz que ele dormiu embriagado.<br>Entre nós estás e não o conhecemos<br>Entre nós estás. E nós o desprezamos",
      "Seu nome é Jesus Cristo e é analfabeto, vive mendigando o sub-emprego<br>E agente quando vê diz “é um atoa, melhor se trabalhasse e não pedisse”<br>Seu nome é Jesus Cristo e está banido, das rodas sociais e das igrejas<br>Porque fizeram dele um rei potente, e quando esse vive com os pobres.",
      "Seu nome é Jesus Cristo está doente, e vive atrás das grades da cadeias<br>E nós raramente vamos vê-lo, sabemos que ele é um marginal.<br>Seu nome é Jesus Cristo e anda sedento,por um mundo de amor e de justiça.<br>Mas logo que contesta pela paz, a ordem o obriga a ser da guerra.",
      "Seu nome é Jesus Cristo e é maltrapilho, e vive nos imundos meretrícios.<br>Mas muitos o expulsam da cidade, com medo de estender a mão a ele<br>Seu nome é Jesus Cristo e é todo homem que vive no mundo ou quer viver.<br>Pois pra ele não existe mais fronteiras só quer fazer de nós todos irmãos."
    ]
  },
  {
    "id": "catanduvas-194",
    "name": "Te amarei",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=226",
    "letra_url": "",
    "content": [
      "Me chamaste para caminhar na vida contigo<br>Decidi para sempre seguir-te não voltar atrás<br>Me puseste uma brasa no peito e uma flecha na alma<br>É difícil agora viver sem lembrar-me de ti.",
      "Te amarei Senhor, te amarei Senhor<br>Eu só encontro a paz e a alegria bem perto de ti. (2x)",
      "Eu pensei muitas vezes calar e não dar nem resposta<br>Eu pensei na fuga esconder-me, ir longe de Ti<br>Mas tua força venceu e ao final eu fiquei seduzido<br>È difícil agora viver sem saudades de Ti.",
      "Ó Jesus não me deixes jamais caminhar solitário<br>Pois conheces a minha fraqueza e o meu coração<br>Vêm ensina-me a viver a vida na tua presença<br>No amor dos irmãos, na alegria, na paz na união"
    ]
  },
  {
    "id": "catanduvas-195",
    "name": "Tomado pela mão",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=XcsVKN2LDNQ",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=227",
    "letra_url": "",
    "content": [
      "Tomado pela mão com Jesus eu vou,<br>Sigo-o como ovelha que encontrou pastor<br>Tomado pela mão com Jesus eu vou aonde Ele for.",
      "Se Jesus me diz: “Amigo, deixa tudo e vem comigo,<br>Onde tudo é mais formoso e mais feliz”.<br>Se Jesus me diz: “Amigo, deixa tudo e vem comigo”,<br>Eu minha mão porei na Sua e irei com Ele.",
      "Tomado pela mão ...<br>Eu te levarei amigo a um lugar comigo,<br>Onde o sol e as estrelas brilham mais.<br>Eu te levarei amigo a um lugar comigo,<br>Onde tudo é mais formoso e mais feliz."
    ]
  },
  {
    "id": "catanduvas-197",
    "name": "Teu nome é lindo (Eugênio Jorge)",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=230",
    "letra_url": "",
    "content": [
      "Jesus, Teu nome é lindo<br>É maravilhoso, é mais que demais<br>Jesus, eu quero Te amar<br>Com todas as forças do meu coração",
      "Pois pra Te amar foi que eu nasci e fui criado",
      "Pra me entregar a Ti de todo coração",
      "E minha vida não encontra mais sentido",
      "Senão em Ti, meu Senhor",
      "Toma em Tuas mãos a minha vida, se quiseres<br>E dela faça o que assim lhe aprouver",
      "Pois alegria para mim é estar contigo",
      "E contigo, então seguir, até o fim"
    ]
  },
  {
    "id": "catanduvas-198",
    "name": "Uma estrela",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=231",
    "letra_url": "",
    "content": [
      "Deixa deste cansaço esqueça tudo que te faz triste<br>O amor existe está tão perto, estende a mão<br>Ao teu irmão de um sorriso para a vida<br>Jesus te chama e ilumina o teu caminho, perdoa tudo, te fortalece<br>Pede somente que você abra o coração",
      "Levante as mãos vamos cantar<br>Vamos louvar a Deus de todo o coração<br>Dentro de ti para sempre uma estrela irá brilhar<br>Porque Jesus te ama meu irmão",
      "Porque eu também te amo meu irmão."
    ]
  },
  {
    "id": "catanduvas-199",
    "name": "Um novo caminho",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=yX8p87bcfrs",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=232",
    "letra_url": "",
    "content": [
      "Hoje o mundo oferece caminhos demais, você chora, você ri<br>Nem sempre és feliz.",
      "O mundo não te satisfaz, pois sua alma é grande demais<br>Só Deus pode enchê-la",
      "Hoje seus passos se perdem na estrada<br>Nem sempre você tem chegada.",
      "Entregue seu caminho a Deus (3x).",
      "Laia, laia, laia, la, la, laia tirulirolirolá.(2x).",
      "Pois Ele quer transformar sua vida<br>Alegria e paz encontrará, quando Nele se apoiar."
    ]
  },
  {
    "id": "catanduvas-200",
    "name": "Utopia",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=234",
    "letra_url": "",
    "content": [
      "Das muitas coisas do meu tempo de criança, guardo vivo na<br>lembrança o aconchego do meu lar. No fim da tarde quando tudo<br>se aquietava a família se ajuntava lá no alpendre a conversar.<br>Meus pais não tinham nem escola e nem dinheiro todo dia o ano<br>inteiro trabalhavam sem parar, faltava tudo mas a gente nem<br>ligava o importante não faltava, seu sorriso e seu olhar... Ô, ô, ô, ô , ô, ô, ô, ô, ô, ô, ô, ô,",
      "Eu tantas vezes vi meu pai chegar cansado mas aquilo era sagrado<br>um por um ele afagava, e perguntava quem fizera estripulia e<br>mamãe nos defendia e tudo aos poucos se ajeitava.<br>O sol se punha, a viola alguém trazia, todo mundo então queria<br>ver papai cantar com a gente. Desafinado meio rouco e voz<br>cansada ele cantava mil toadas, seu olhar no sol poente... Ô, ô, ô, ô , ô, ô, ô, ô, ô, ô, ô, ô",
      "Correu o tempo e hoje eu vejo a maravilha de se ter uma família<br>quando tantos não a tem, agora falam do desquite e do divorcio o<br>amor virou consórcio compromisso de ninguém.<br>Há tantos filhos que bem mais que um palácio<br>Gostariam de um abraço e do carinho de seus pais<br>Se os pais amassem o divorcio não viria",
      "Chama isso de utopia eu a isso chamo Paz......Ô, ô, ô, ô , ô, ô, ô, ô, ô, ô, ô, ô, ô."
    ]
  },
  {
    "id": "catanduvas-201",
    "name": "Venho Senhor",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=k8Smqd8dC-4",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=235",
    "letra_url": "",
    "content": [
      "Venho Senhor te receber agora<br>Teu santo corpo, Senhor me enche do teu amor.<br>Venho Senhor te receber agora<br>Teu santo sangue, Senhor<br>transborda meu coração Senhor.",
      "E ao receber teu corpo e sangue Senhor<br>Possa em mim brotar a paz, o amor e a salvação<br>E no teu altar seremos um em comunhão<br>És grande ó meu salvador",
      "E ao receber teu corpo e sangue Senhor,<br>Não se faça em mim motivo de condenação<br>Mas se faça sim, Senhor presença tua em mim<br>És grande ó meu Salvador. Ref."
    ]
  },
  {
    "id": "catanduvas-202",
    "name": "Vamos cantar",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=236",
    "letra_url": "",
    "content": [
      "Vamos cantar, cantar na paz do meu Senhor Jesus.<br>Deixar que o amor de Deus se torne nossa vida a Luz.",
      "É tão bom estar aqui, juntos, louvando ao Senhor.<br>Soltar a nossa voz e assim, exaltar o Deus de amor.",
      "Vamos louvar... dançar... amar...."
    ]
  },
  {
    "id": "catanduvas-203",
    "name": "Vamos todos amar",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=237",
    "letra_url": "",
    "content": [
      "Vamos todos amar e ao Senhor louvar<br>E esta mensagem levar<br>Ouça bem meu irmão o que eu vou lhe dizer<br>O Senhor quer amar através de você.",
      "Agora eu vou, vou, vou lhe dizer<br>Meu irmão eu amo você<br>Agora eu vou, vou, vou lhe dizer<br>Meu irmão eu amo você"
    ]
  },
  {
    "id": "catanduvas-204",
    "name": "Vamos celebrar com júbilo",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=3b5JWiNeQK8",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=238",
    "letra_url": "",
    "content": [
      "Vamos celebrar com júbilo, a festa do Rei Jesus<br>Os homens dão glória, as mulheres aleluia, vamos celebrar ao Rei",
      "Vamos todos nos amar<br>Que sua glória vai brilhar<br>Em cada face, em cada coração<br>Esta é a festa do Rei Senhor Jesus.",
      "O perdão irá fluir<br>O amor vai nos unir<br>Em um só corpo, em um só coração<br>Esta é a festa do Rei Senhor Jesus."
    ]
  },
  {
    "id": "catanduvas-205",
    "name": "Vem amigo vem",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=otKNLR5P4PA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=239",
    "letra_url": "",
    "content": [
      "Vem amigo vem, vem para entregar<br>Este coração que Deus te deu para amar, só para amar.( 2x ).",
      "Vem abre teus braços, até aquele que está lá<br>Vem abre teus braços, ao teu irmão, ao teu amigo.<br>Dá-lhe um empurrão, dá-lhe um empurrão<br>Que de pouco a pouco se chega ao Senhor, nosso Senhor."
    ]
  },
  {
    "id": "catanduvas-207",
    "name": "Senhor, põe teus anjos aqui",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=241",
    "letra_url": "",
    "content": [
      "Senhor, põe teus anjos aqui. Senhor, põe teus anjos aqui<br>Com a espada desembanhada. Senhor, põe teus anjos aqui.",
      "Não deixe que o inimigo escarneça e zombe de nós.",
      "Cobre Senhor, com teu sangue. Senhor, põe teus anjos aqui.",
      "Lá em casa",
      "Na escola",
      "Na rua"
    ]
  },
  {
    "id": "catanduvas-208",
    "name": "Descoberta",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=242",
    "letra_url": "",
    "content": [
      "Hoje eu descobri uma nova vida<br>Um novo caminho, que quero seguir<br>Hoje eu descobri uma luz, uma nova glória<br>É o meu Jesus<br>É o meu Jesus<br>É o meu Jesus",
      "Ele é o cara que me transformou<br>Me mostrou a vida e me renovou<br>Agora já sei o que é certo, ou não<br>Pois Ele tocou, no meu coração<br>Pois Ele tocou no meu coração"
    ]
  },
  {
    "id": "catanduvas-209",
    "name": "O meu Senhor tem muitos filhos",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=243",
    "letra_url": "",
    "content": [
      "O Senhor tem muitos filhos, muitos filhos Ele têm,<br>eu sou um deles você também, louvemos ao Senhor.",
      "Braço direito...",
      "Braço direito, braço esquerdo...",
      "Braço direito, braço esquerdo, perna direita...",
      "Braço direito, braço esquerdo, perna direita, perna esquerda...",
      "Braço direito, braço esquerdo, perna direita, perna esquerda, balança a cabeça...",
      "Braço direito, braço esquerdo, perna direita, perna esquerda, balança a cabeça, dá<br>uma voltinha...",
      "Braço direito, braço esquerdo, perna direita, perna esquerda, balança a cabeça, dá<br>uma voltinha, dá um pulinho...",
      "Braço direito, braço esquerdo, perna direita, perna esquerda, balança a cabeça, dá<br>uma voltinha, dá um pulinho, abraça o irmão."
    ]
  },
  {
    "id": "catanduvas-210",
    "name": "Ida",
    "artist": "Pe. Kiko",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=244",
    "letra_url": "",
    "content": [
      "Quem é que vai? Eu vou, eu vou. Quem é que vai?<br>Quem é que vai nesta barca de Jesus, quem é que vai?<br>Tem muita gente esperando por você.<br>A caminhar esperando por você.<br>Todos cantando esperando por você.<br>Juntos com Jesus esperando por você.",
      "E tem lugar esperando por você.<br>Para sentar esperando por você.<br>A barca está esperando por você.<br>Para partir esperando por você. REFRÃO<br>Jesus está esperando por você.<br>Com um sorriso esperando por você.",
      "A caminhar esperando por você.<br>Com a multidão esperando por você.<br>A sua mão esperando por você.<br>A acenar esperando por você.<br>Chamando, vem esperando por você.<br>De coração esperando por você. REFRÃO"
    ]
  },
  {
    "id": "catanduvas-212",
    "name": "Vitória",
    "artist": "David Julien",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=247",
    "letra_url": "",
    "content": [
      "Vitória, tu reinarás! Ó cruz tu nos salvarás!<br>Vitória, tu reinarás! Ó cruz tu nos salvarás!",
      "Brilhando sobre o mundo que vive sem tua luz.<br>Tu és um sol fecundo de amor e de paz, ó cruz!",
      "Aumenta a confiança do pobre e do pecador.<br>Confirma nossa esperança, na marcha para o Senhor.",
      "É sombra dos teus braços, a Igreja viverá.<br>Por ti no eterno abraço, o Pai nos acolherá."
    ]
  },
  {
    "id": "catanduvas-213",
    "name": "O Vira de Jesus",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=248",
    "letra_url": "",
    "content": [
      "E os homens porque vieram ? Viemos louvar ao Senhor!<br>E os homens porque vieram ? Viemos louvar ao Senhor!<br>Aleluia, aleluia, glória e louvor ao Senhor!<br>Aleluia, aleluia, glória e louvor ao Senhor!",
      "E as mulheres...",
      "E as crianças...",
      "E os jovens...",
      "E os casados...",
      "E os solteiros...",
      "E as viúvas...",
      "E nós todos..."
    ]
  },
  {
    "id": "catanduvas-214",
    "name": "Te louvo em verdade",
    "artist": "Martin Valverde",
    "youtube_url": "https://www.youtube.com/watch?v=339NF6Nd87Q",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=250",
    "letra_url": "",
    "content": [
      "Mesmo na tempestade, mesmo que se agite o mar<br>Te louvo, te louvo em verda...de<br>Mesmo longe dos meus, mesmo na solidão<br>Te louvo, te louvo em verda...de",
      "Pois somente tenho a Ti,<br>Tu és minha herança<br>Te louvo, te louvo em verdade<br>Pois somente tenho a Ti,<br>Tu és minha herança<br>Te louvo, te louvo em verdade",
      "Mesmo que me faltem as palavras, mesmo que eu não saiba louvar<br>Te louvo, te louvo em verda...de"
    ]
  },
  {
    "id": "catanduvas-215",
    "name": "Eu não quero só dizer amém",
    "artist": "Nelsinho Corrêa",
    "youtube_url": "https://www.youtube.com/watch?v=AvT4RqHYwgM",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=251",
    "letra_url": "",
    "content": [
      "Eu não quero só dizer amém<br>Preciso mostrar com a vida que eu creio<br>Eu não quero só dizer muito obrigado<br>Minha vida vai ser um grande louvor",
      "Deus é Deus e eu devo ser o adorador<br>Deus é Deus e eu devo ser o adorador",
      "Ele é o rei eu sou o servo<br>Ele é o sol e eu só o reflexo<br>Deus é bom pra mim Quero ser bom por ele<br>Deus é um Pai pra mim Quero ser um bom filho por ele<br>Ele é o pão dos fortes Tenho fome dele<br>Ele é o alimento dos Santos",
      "Deus é bom pra mim Quero ser bom por ele<br>Deus é um Pai pra mim Quero ser um bom filho por ele"
    ]
  },
  {
    "id": "catanduvas-216",
    "name": "Drogas Nunca Mais",
    "artist": "Dunga",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=252",
    "letra_url": "",
    "content": [
      "Existe uma saída para acabar com o seu vício<br>Existe solução e você pode acreditar<br>Existe uma injeção que não machuca o seu corpo<br>Mas quando te penetra pode te fazer chorar",
      "Existe algo mais forte a adentrar em suas veias<br>Pra te deixar bem louco e mudar o teu viver<br>Pra te limpar por dentro e desviar esse teu rumo<br>Essa injeção é Cristo basta só você querer",
      "Não, não mostre o seu braço mas somente o coração<br>Pois o Deus que te ama ele te chama a conversão<br>Deixa essa vida pra traz<br>Drogas nunca mais"
    ]
  },
  {
    "id": "catanduvas-217",
    "name": "Eu e minha casa serviremos ao Senhor",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=4HsHBrWQYWg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=253",
    "letra_url": "",
    "content": [
      "Eu e minha casa serviremos ao Senhor, Eu e minha casa serviremos ao Senhor<br>Deus não quer nos condenar quer de nós uma decisão<br>Para o nosso bem: pra nos salvar pergunta hoje então:<br>A quem você quer servir? A quem você quer servir?<br>A quem você quer servir? A quem você quer servir?",
      "Eu e minha casa serviremos ao Senhor, Eu e minha casa serviremos ao Senhor",
      "O pecado quer nos dominar e Deus quer nos Santificar<br>É preciso decidir ser de Deus não me enganar<br>A quem você quer servir? A quem você quer servir?<br>A quem você quer servir? A quem você quer servir?",
      "Eu e minha casa serviremos ao Senhor, Eu e minha casa serviremos ao Senhor"
    ]
  },
  {
    "id": "catanduvas-218",
    "name": "Quando Contemplo (Eu Preciso de Você)",
    "artist": "Rozeli Duque",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=254",
    "letra_url": "",
    "content": [
      "Quando contemplo a sua face sua paz envolve o meu ser<br>E eu só sei dizer que te quero mais que tudo nesta vida<br>Mais que o ar que eu respiro eu preciso de Você",
      "Mais que a terra precisa da chuva eu preciso de Você<br>Como a abelha precisa da flor eu preciso de Você<br>Como o rio que corre para o mar meu destino é você<br>E eu só sei dizer que Te quero mais que tudo nesta vida<br>Mais que o ar que eu respiro eu preciso de Você",
      "Mais que a terra precisa da chuva eu preciso de Você<br>Como a abelha precisa da flor eu preciso de Você<br>Como o rio que corre para o mar meu destino é você<br>Meu Senhor, meu amigo ..."
    ]
  },
  {
    "id": "catanduvas-221",
    "name": "Olhos Firmes",
    "artist": "Betinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=257",
    "letra_url": "",
    "content": [
      "Olhos Firmes em Deus, Olhos firmes em Deus, para não desanimar<br>Olhos Firmes em Deus, Olhos firmes em Deus, sim agora vou amar<br>Não desanimar ao peso da cruz, olhe para o teu Jesus<br>Não desanimar ao ser deixado, Deus está do teu lado",
      "E a Virgem Mãe poder abraçar, e com ela suportar<br>Toda dor, tristeza, humilhação: Fortaleza no coração",
      "E do teu altar, então, me aproximar, e do pão me alimentar<br>Eucaristia o próprio Deus, comunhão experimentar"
    ]
  },
  {
    "id": "catanduvas-222",
    "name": "És Água Viva",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=eog-GRrsHqo",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=258",
    "letra_url": "",
    "content": [
      "Eu te peço desta água que tu tens, é água viva<br>meu Senhor tenho sede e tenho fome de amor<br>E acredito nesta fonte de onde vens.<br>Vens de Deus, estás em Deus, também és Deus e Deus contigo<br>faz um só. Eu porém que vim da terra e volto ao<br>pó quero viver eternamente ao lado teu.",
      "És água viva, és vida nova e todo dia me batizas outra vez.<br>me fazes renascer, me fazes reviver,<br>Eu quero água desta fonte de onde vens.",
      "És água viva, és vida nova e todo dia me batizas outra vez.<br>me fazes renascer, me fazes reviver,<br>Eu quero água desta fonte de onde vens."
    ]
  },
  {
    "id": "catanduvas-223",
    "name": "Minha Vida tem Sentido",
    "artist": "Pe. Zezinho",
    "youtube_url": "https://www.youtube.com/watch?v=6BHVzxeycsQ",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=259",
    "letra_url": "",
    "content": [
      "Minha Vida tem sentido, cada vez que eu venho aqui<br>E te faço meu pedido, de não me esquecer de ti",
      "Meu amor é como este pão, que era trigo que alguém plantou depois colheu<br>E depois tornou-se salvação, e deu mais vida, e alimentou o povo meu",
      "Eu te ofereço vinho e pão, eu te ofereço meu amor",
      "Meu amor é como este vinho, que era fruto, que alguém plantou depois colheu<br>E depois encheu-se de carinho, e deu mais vida e saciou o povo meu"
    ]
  },
  {
    "id": "catanduvas-224",
    "name": "Caminhando eu vou",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=260",
    "letra_url": "",
    "content": [
      "Caminhando eu vou para Canaã<br>Caminhando eu vou para Canaã<br>Caminhando eu vou para Canaã<br>Oi Glória a Deus, caminhando eu vou para Canaã",
      "Se você não vai não me impeça de ir (3x)",
      "Oi Glória a Deus, caminhando eu vou para Canaã",
      "Eu tenho um lar lá em Canaã (3x)",
      "Oi Glória a Deus, caminhando eu vou para Canaã",
      "Você tem um lar lá em Canaã (3x)",
      "Oi Glória a Deus, caminhando eu vou para Canaã"
    ]
  },
  {
    "id": "catanduvas-226",
    "name": "Espírito Santo",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=gQ50grww7LQ",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=262",
    "letra_url": "",
    "content": [
      "Espírito, Espírito, Espírito Santo de Deus<br>Espírito, Espírito, Espírito Santo de Deus<br>Vem controlar todo o meu ser<br>Vem dirigir o meu viver<br>O meu pensar, o meu falar<br>O meu sentir, o meu agir",
      "Espírito..."
    ]
  },
  {
    "id": "catanduvas-227",
    "name": "Nosso General",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=263",
    "letra_url": "",
    "content": [
      "Pelo Senhor, marchamos, sim, seu exército poderoso é",
      "Sua Glória será vista em toda terra",
      "Vamos cantar o canto da vitória",
      "Glória a Deus vencemos a batalha",
      "Toda arma conta nós perecerá",
      "O nosso general é Cristo",
      "Seguimos os seus passos",
      "Nenhum inimigo nos resistirá",
      "Com o Messias, marchamos sim,",
      "Em sua mão a chave da vitória",
      "Nos leva a possuir a terra prometida"
    ]
  },
  {
    "id": "catanduvas-228",
    "name": "Deus Habita",
    "artist": "Agnus dei",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=264",
    "letra_url": "",
    "content": [
      "Deus habita no meu coração",
      "Deus habita no meu coração",
      "Que bom saber que Deus habita (2x)",
      "Mas é no louvor que Ele age",
      "Transformando nossos corações",
      "Mas é no louvor que a Sua presença",
      "Nos cura e nos dá amor, amor"
    ]
  },
  {
    "id": "catanduvas-229",
    "name": "Glória",
    "artist": "Martin Valverde",
    "youtube_url": "https://www.youtube.com/watch?v=Q1MM9T3eMjQ",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=265",
    "letra_url": "",
    "content": [
      "Glória, Gloria<br>A Jesus o Senhor, ao Cordeiro de deus",
      "Ao nome sobre todo nome",
      "A Jesus o Senhor, ao Cordeiro de deus",
      "Ao nome sobre todo nome"
    ]
  },
  {
    "id": "catanduvas-231",
    "name": "Quero Transformar Numa Canção",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=267",
    "letra_url": "",
    "content": [
      "Quero transformar numa canção<br>As juras de amor por ti meu Deus",
      "Entraste em minha vida sedutor<br>Já não sei viver sem teu amor",
      "Tudo Te entreguei, nada me restou<br>Livre eu fiquei, para te amar meu Deus<br>Tudo me pediste, nada te neguei<br>Hoje sou feliz assim tendo a Ti meu Deus"
    ]
  },
  {
    "id": "catanduvas-232",
    "name": "A Vossa Palavra, Senhor",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=qi5c3S0wpRg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=269",
    "letra_url": "",
    "content": [
      "A vossa palavra Senhor, é sinal de interesse por nós (2x)",
      "Como um pai ao redor de sua mesa",
      "Relevando seus planos de amor",
      "É feliz quem escuta a palavra",
      "E guarda no seu coração",
      "Neste encontro da Eucaristia",
      "Aprendemos a grande lição"
    ]
  },
  {
    "id": "catanduvas-233",
    "name": "É Prova de amor",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=LDXzvhteCM8",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=271",
    "letra_url": "",
    "content": [
      "É prova de amor junto à mesa partilhar",
      "É sinal de humildade nossos dons apresentar",
      "Acolhei as oferendas deste vinho e deste pão",
      "E o nosso coração também",
      "Senhor que vos doastes totalmente por amor",
      "Fazei de nós o que convém",
      "Quem vive para si, empobrece o seu viver",
      "Quem doar a própria vida, vida nova há de colher",
      "Oferta é bem servir, por amor o nosso irmão",
      "E reunir-se nesta, celebrar a redenção"
    ]
  },
  {
    "id": "catanduvas-234",
    "name": "Trindade Santa",
    "artist": "Dalvimar Gallo (CD Jean- “Teu Amor”)",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=272",
    "letra_url": "",
    "content": [
      "Te adoro Pai do céu",
      "Te adoro Filho Jesus",
      "Te adoro Espírito santo",
      "Trindade de Luz",
      "Quando necessito de amor é o Pai que age em mim",
      "E na hora das decisões em Deus",
      "Teu espírito me faz dizer sim",
      "E é Jesus que me chama de amigo",
      "E é Jesus que me chama de irmão",
      "E é Jesus que me cobre de beijos",
      "Só Jesus cura o meu coração"
    ]
  },
  {
    "id": "catanduvas-235",
    "name": "Teu amor",
    "artist": "Jean",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=273",
    "letra_url": "",
    "content": [
      "Sou dependente desse amor<br>Que é sustento para o meu caminhar<br>Que reanima as minhas forças<br>Me faz sentir alegria em viver",
      "Teu amor Jesus é o que eu mais preciso<br>E nessa canção eu te louvo por isso<br>Quero me entregar em tuas mãos<br>E sempre te adorar<br>Todas as nações também hão de te amar<br>Quero declarar o meu amor",
      "Por ti óh meu Senhor Jesus<br>Ah! Como é bom poder contar<br>Com alguém que nunca irá me deixar",
      "Teu amor......"
    ]
  },
  {
    "id": "catanduvas-236",
    "name": "Fonte de Água Viva",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=nXRL1J8sCUA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=274",
    "letra_url": "",
    "content": [
      "Água cristalina que jorra do peito<br>Aberto de Jesus lá na Cruz<br>É uma água viva que cura e que liberta<br>Cuja a fonte é o próprio Jesus",
      "Chuê, chuê, chua, chua<br>Nesta água eu vou me banhar (2x)"
    ]
  },
  {
    "id": "catanduvas-237",
    "name": "Nascer de Novo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=275",
    "letra_url": "",
    "content": [
      "Em verdade, em verdade te digo<br>Quem não nascer de novo<br>Não poderá ver o reino de Deus (2x)",
      "Em verdade em verdade te digo<br>Quem não renascer da água do Espírito<br>Não entrará no reino de Deus",
      "Então vem, vem, vem, vem , Espírito Santo de (2x)",
      "O vento sopra onde quer, você ouve o ruído<br>Mas não sabe de onde vem nem pra onde vai<br>Assim acontece com aquele que nasceu do Espírito (2x)"
    ]
  },
  {
    "id": "catanduvas-238",
    "name": "A Montanha",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=276",
    "letra_url": "",
    "content": [
      "Eu vou seguir uma luz lá no alto, eu vou ouvir uma voz que me chama<br>Eu vou subir a montanha e ficar bem mais perto de Deus e rezar<br>Eu vou gritar para o mundo me ouvir e acompanhar toda a minha escalada<br>E ajudar a mostrar como é o meu grito de amor e de fé<br>Eu vou pedir que as estrelas não parem de brilhar<br>E as crianças não deixem de sorrir, e que os homens jamais se esqueçam de agradecer",
      "Por isso eu digo: obrigado Senhor, por mais um dia<br>Obrigado senhor que eu possa ver, que seria de mim sem a fé que eu tenho em você<br>Por mais que eu sofra, obrigado senhor mesmo que eu chore<br>Obrigado Senhor por eu saber, que tudo isso me mostra o caminho que leva a você<br>Mais uma vez: obrigado Senhor por outro dia, obrigado Senhor que o sol nasceu<br>Obrigado Senhor, agradeço obrigado Senhor",
      "Por isso eu digo: obrigado Senhor, pelas estrelas, obrigado senhor pelo sorriso<br>Obrigado Senhor, agradeço obrigado Senhor<br>Mais uma vez: obrigado Senhor por um novo dia, obrigado Senhor pala esperança<br>Obrigado Senhor, agradeço obrigado Senhor<br>Por isso eu digo: obrigado Senhor, obrigado Senhor pelo sorriso<br>Obrigado Senhor pelo perdão. Obrigado Senhor, agradeço obrigado Senhor",
      "Mais uma vez: obrigado Senhor pela natureza, obrigado senhor por tudo isso<br>Obrigado Senhor, agradeço obrigado Senhor"
    ]
  },
  {
    "id": "catanduvas-239",
    "name": "Amor de Pai",
    "artist": "Letra / Música : Flavinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=277",
    "letra_url": "",
    "content": [
      "Pai eu estava longe de Ti,<br>mas Tu estavas perto de mim eu sei.<br>Não me abandonas,<br>me acolhes num olhar,<br>desejas me abraçar,<br>e com Teu amor, Teu amor de Pai",
      "desejas me amar.",
      "Vou te amar<br>como Tu me amas oh ! Pai.<br>Quero te abraçar,<br>como Tu me abraças oh ! Pai.",
      "Pois Tu és<br>um Pai de amor<br>e me acolhes assim como sou,<br>sobre mim<br>Te reclinas só desejas meu amor."
    ]
  },
  {
    "id": "catanduvas-240",
    "name": "Grande é o Senhor",
    "artist": "Autoria: Dalvimar Gallo / Marcos Pavan",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=278",
    "letra_url": "",
    "content": [
      "Grande é o meu Senhor, como é grande o Senhor meu Deus<br>Justo é o seu amor, é tão grande o amor de Deus, meu criador.<br>Grande é o meu Senhor, como é grande o Senhor meu Deus<br>Justo é o seu amor, é tão grande o amor de Deus, meu criador.<br>Sempre foi assim sei que nada vai mudar, a força desse amor sobre nós.<br>Forte como o sol, singelo como flor é o amor de Deus o Senhor.",
      "Santo é seu nome sua glória reinará, no céu na terra e em qualquer lugar.<br>Todo ser se dobrará ao Deus de amor.",
      "Grande é o meu Senhor...<br>Única certeza de que nós podemos ter é o amor de Deus o Senhor.<br>Por mais que você tente se esconder do amor de Deus ele vai te encontar e te amar.<br>Santo é seu nome sua glória reinará, no céu na terra e em qualquer lugar.<br>Todo ser se dobrará ao Deus de amor.",
      "Glória a Deus Pai, nosso criador ao rei dos reis Deus e Senhor<br>Glórias ao Filho nosso salvador, e ao Espírito Santo, aleluia direi,<br>Cantarei, louvarei. Gra.....nde é o Senhor. Gra......nde é o Senhor"
    ]
  },
  {
    "id": "catanduvas-241",
    "name": "Mais uma vez",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=279",
    "letra_url": "",
    "content": [
      "Aqui estou Jesus para pedir-te mais uma vez<br>Olha pra mim, vê o meu coração<br>Toca com tua mão, muda minha vida<br>Pois infiel eu fui, não aceitei Tua cruz, ,meu Jesus<br>Quero a Ti retornar, e só contigo ficar para sempre",
      "Quando saí da Tua presença não podia imaginar<br>O quão infeliz eu seria...<br>Em gastar o tudo que tinha, se na verdade não me pertencia<br>Mais uma vez volto a ti"
    ]
  },
  {
    "id": "catanduvas-242",
    "name": "Um grão de Areia",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=280",
    "letra_url": "",
    "content": [
      "Quem disse que um grão de areia não é uma parte desta construção<br>É só uma pequenina parte mais juntando as partes chego a conclusão",
      "De que muitos grãos de areia juntos surge a construção<br>De que muitos grãos de areia juntos surge a construção",
      "Que disse que uma gota d´água não é uma parte deste imenso mar<br>É só uma pequenina parte mais juntando as partes posso navegar",
      "E ver que é de gota em gota que se enche o mar<br>E ver que é de gota em gota que se enche o mar",
      "Portanto se você quiser, saiba que também serás<br>A gota d´água e o grão de areia que pode mudar<br>Fazer um, mundo ideal, pra quando seu filho crescer",
      "Olhar num cantinho do mundo e enxergar você<br>Olhar num cantinho do mundo e enxergar você"
    ]
  },
  {
    "id": "catanduvas-243",
    "name": "Mãezinha do Céu",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=0ECCbMivFos",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=281",
    "letra_url": "",
    "content": [
      "Mãezinha do céu, eu não sei rezar<br>Eu só sei dizer, que eu quero te amar<br>Azul é teu manto, branco é teu véu<br>Mãezinha eu quero te ver lá no céu<br>Mãezinha eu quero te ver lá no céu",
      "Mãezinha do céu, mãe do puro amor<br>Jesus é teu filho, eu também o sou<br>Azul é teu manto, branco é teu véu<br>Mãezinha eu quero te ver lá no céu<br>Mãezinha eu quero te ver lá no céu",
      "Mãezinha do céu, vou te consagrar<br>A minha inocência, guarda sem cessar<br>Azul é teu manto, branco é teu véu<br>Mãezinha eu quero te ver lá no céu<br>Mãezinha eu quero te ver lá no céu"
    ]
  },
  {
    "id": "catanduvas-244",
    "name": "Eu preciso de você",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=1bqyHqBeH0M",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=282",
    "letra_url": "",
    "content": [
      "Eu preciso de você, você precisa de mim<br>Nós precisamos de Cristo até o fim",
      "Sem cessar sem parar sem vacilar<br>Sem tremer, sem chorar<br>Sem cessar sem parar sem vacilar<br>Sem tremer, sem chorar",
      "Chap, chalaialaiá, chap, chalaialaiá,<br>Chap, chalaialaiá, chalaialaiala...",
      "Se amar é viver eu vivo porque amo você<br>Se amar é viver eu vivo porque amo você",
      "Sem cessar sem parar sem vacilar<br>Sem tremer, sem chorar<br>Sem cessar sem parar sem vacilar<br>Sem tremer, sem chorar"
    ]
  },
  {
    "id": "catanduvas-245",
    "name": "Tudo Novo",
    "artist": "Letra e Música: Thesco ( Ministério Átrios )",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=283",
    "letra_url": "",
    "content": [
      "Novo ,tudo novo, renovado,<br>o Espírito de Deus me renovou.<br>Tudo novo, renovado",
      "Novo ,tudo novo, renovado,<br>o Espírito de Deus me renovou.<br>Tudo novo, renovado",
      "Quero viver como as aves do céu,<br>o Espírito de Deus habita em mim.<br>Não temerei se então vacilar,<br>o sustento das minhas asas Deus dará",
      "Quero aprender a amar o irmão,<br>O Senhor me ajudará com o Seu amor.<br>Meu coração Ele vai preencher ,<br>vida nova no Senhor vou receber"
    ]
  },
  {
    "id": "catanduvas-246",
    "name": "Um Deus Apaixonado",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=284",
    "letra_url": "",
    "content": [
      "Desperta povo meu, para o louvor e a adoração<br>Desperta povo meu, pra bendizer, aquele que é Santo<br>Desperta povo meu, para o louvor e a adoração<br>Desperta povo meu, pra bendizer, aquele que é Santo",
      "Desperta povo meu, pois quero restaurar-te<br>Desperta, desperta, meu Israel, meu amado",
      "Precisas confiar em mim, não perdes nada em acreditar<br>Que sigo ao teu lado, sou teu Deus, um Deus Apaixonado",
      "Desperta povo meu..."
    ]
  },
  {
    "id": "catanduvas-247",
    "name": "Deus é Família",
    "artist": "Pe. Marcelo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=286",
    "letra_url": "",
    "content": [
      "Erguei as mãos pedindo a Deus<br>A proteção, a união pela família<br>Erguei as mãos pedindo a Deus<br>A proteção, a união pela família<br>Não há gesto mais bonito do que este<br>Quando o filho pede a bênção aos seus pais",
      "E acredita fielmente nesta bênção ,vem de Deus que o farás seguir em paz",
      "A família é o caminho da esperança, a certeza que se tem pra onde voltar<br>Não há nada mais Divino e é por isso, que a presença de Jesus nela está<br>Erguei as mãos pedindo a Deus..<br>Deus abençoe a mim, e abençoado está<br>Com seu amor cada pessoa que se encontra aqui<br>Deus abençoe a mim, e abençoado está, cada família que celebra a vida em ti",
      "Não há nada mais bonito que a família<br>Aprendendo e ensinando a partilhar, momentos de alegria e tristeza<br>Que a vida certamente nos trará ....A família é o caminho..."
    ]
  },
  {
    "id": "catanduvas-248",
    "name": "Pare de Pecar",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=287",
    "letra_url": "",
    "content": [
      "Pó pará. Vamos todos pará<br>Pode pará, pode pará, de pecar<br>Pó pará. Vamos todos pará<br>Pode pará, pode pará de pecá<br>Meu irmão aceite a provação<br>Que é submetida a sua fé",
      "Pois ela há de produzir<br>A constância que vai levar à perfeição<br>É feliz o homem que suporta, depois de provado a vida vai saber viver",
      "Se algum de nós quer sabedoria, peça a Deus, com alegria ele dá<br>Mas porém sem duvidar,pois aquele que confia<br>O céu aqui na terra já pode desfrutar<br>Pó Pará...<br>Ninguém diga quando for tentado, a minha tentação vem de Deus<br>Pois Deus não pode se inclinar, a fazer o mal e ninguém tenta",
      "Cada um tentado pelas coisas do mundo, é arrastado produzindo o pecado que gera morte",
      "Mas Deus tem um plano de salvação, não poupou seu filho amado<br>Para que sejamos santos",
      "Se algum de nós...",
      "Se alguém ouve a Palavra de Deus, mas não se aplica em traduzi-la em atos<br>Se parece com aquele que cresceu, mas olha no espelho e vê seu rosto de criança<br>Eu sinto em lhe dizer essa pessoa não cresceu, não corra esse risco meu irmão<br>Eu quero lhe dizer chegou a sua hora, chegou a sua hora de crescer<br>Pó pará..."
    ]
  },
  {
    "id": "catanduvas-249",
    "name": "Pai",
    "artist": "Dunga",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=288",
    "letra_url": "",
    "content": [
      "Sem querer ouvir suas palavras<br>Pensando como pudesse ser<br>Se ao invés de você<br>Outro pai eu pudesse ter<br>Sem tentar entender<br>Julgava eu apenas ser",
      "Mais um filho nesta terra<br>Sem pai pra me compreender<br>Hoje eu cresci<br>Pai eu me tornei<br>Tenho um filho igual a você<br>Mas também não sei o que fazer",
      "Sempre haverá um momento<br>Uma chance pra recomeçar<br>Relembrar o que passou<br>Dando vida ao que restou",
      "Pai eu te amo Mãe eu te amo também Eu sou como aquele filho",
      "Que quer voltar também"
    ]
  },
  {
    "id": "catanduvas-250",
    "name": "Desculpa Mãe",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=289",
    "letra_url": "",
    "content": [
      "Desculpa-me depois de tanto tempo<br>Por que te machuquei aquela vez<br>Desculpa-me por tantos contratempos<br>Que a minha rebeldia te causou",
      "Desculpa, minha mãe<br>Por não ter dito um Deus te pague<br>Desculpa minha mãe por não saber te agradecer<br>Desculpa pelas faltas de respeito<br>Desculpa este teu filho que cresceu",
      "Eu lembro aquela sopa no vestido<br>E aquela colherada no nariz<br>Eu lembro aquele tombo na calçada<br>E aquela acusação tão infeliz",
      "Desculpa-me mamãe por te tentar fazer de boba<br>Que bobo que era eu quando tentei de enganar<br>Desculpa-me por tantos descaminhos<br>Desculpa este teu filho que cresceu.",
      "O tempo caminhou depressa<br>E apesar dos meus defeitos acabei virando alguém<br>Teu coração não tinha pressa<br>Sabia que eu iria me encontrar",
      "Agora que eu me achei procuro a mãe que eu tive<br>Pra dar-lhe um beijo agradecido e atrasado mas feliz<br>Desculpa-me mamãe pela demora imensa<br>Leva-se uma vida pra entender o que é ter mãe ..."
    ]
  },
  {
    "id": "catanduvas-252",
    "name": "Guardião da minha vida",
    "artist": "Letra e música: Jean / Cristiano",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=291",
    "letra_url": "",
    "content": [
      "Por amor Deus me enviou alguém<br>Para sempre ao meu lado ficar<br>Para olhar por mim para me cuidar<br>E assim eu sou feliz sei não estou só",
      "Anjo Anjo<br>Bom saber que ao meu lado tú estás<br>Anjo Anjo<br>Mensageiro do amor traz as bênçãos do senhor<br>Guardião da minha vida meu anjo protetor",
      "No combate espiritual comigo estás<br>No momento de aflição oras comigo<br>És fiel ao meu senhor que a ti me confiou<br>Sempre rege o meu caminho onde quer que eu vá",
      "Anjo Anjo..."
    ]
  },
  {
    "id": "catanduvas-253",
    "name": "Eu não sou ninguém",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=292",
    "letra_url": "",
    "content": [
      "Eu não sou ninguém<br>Sem tua presença<br>Eu não sou ninguém sem teu amor<br>Eu não sou ninguém sem tua graça<br>Eu não sou ninguém,<br>Eu não sou ninguém",
      "Sem Jesus...."
    ]
  },
  {
    "id": "catanduvas-254",
    "name": "Os 10 Soldados",
    "artist": "Cosme · Álbum: Cante e Dance",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=294",
    "letra_url": "",
    "content": [
      "Cristo escolheu para si<br>Dez soldados pra a batalha<br>Cristo escolheu pra si<br>Dez soldados pra a batalha",
      "O 1º era “manco” mas marchava pra Jesus (2x)<br>1, 2, 3, 4, Ele marchava pra Jesus (2x)",
      "E o 2º era “cego”...<br>E o 3º era “perneta”...<br>E o 4º era “velhinho”...<br>E o 5º era “corcunda”...<br>E o 6º “tinha dor nas costas”...<br>E o 7º “tinha as pernas tortas”...",
      "E o 8º “tinha tremedeira”...<br>E o 9º “era todo ruim”...<br>E o 10º “ era bom” mas não marchava pra Jesus<br>1 , 2 , 3 , 4, marche irmão para Jesus (4x)"
    ]
  },
  {
    "id": "catanduvas-255",
    "name": "Acorda pra vida",
    "artist": "Dunga",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=295",
    "letra_url": "",
    "content": [
      "Se você pensar um pouco, vai chegar a conclusão<br>Que a história de sua vida é marcada pelo amor<br>Basta Olhar ao seu redor e ver que muitos torcem por você<br>Não sabem mais o que fazem pra não mais te ver sofrer<br>Imaginamos situações, criamos tantas fantasias que depois<br>Fica difícil conviver com as pessoas que nos amam e nos faz crescer",
      "Pra tudo isso tem solução, deixa a saudade invadir seu coração<br>Escute, enxergue e sinta, você tem sido o alvo de toda a atenção",
      "Acorda pra vida, levante a cabeça<br>Começa de novo e nunca se esqueça<br>Ninguém é perfeito não<br>O amor só acontece, se a verdade aparece<br>E a gente se compadece"
    ]
  },
  {
    "id": "catanduvas-256",
    "name": "Estou Aqui",
    "artist": "Dalvimar Gallo / Marcelo Duarte",
    "youtube_url": "https://www.youtube.com/watch?v=uR32nEfW8Dg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=296",
    "letra_url": "",
    "content": [
      "Estou aqui pra ser amado e te amar<br>E te olhar nos olhos e deixar me apaixonar<br>Diante de ti pra me render ao teu amor<br>E confessar minhas fraquezas: sou pecador<br>Também estou aqui pra pedir perdão<br>Pelas almas que ainda não buscam teu coração",
      "Te amar por quem não te ama<br>Te adorar por quem não te adora<br>Te esperar por quem não espera em ti<br>E pelos que não crêem, eu estou aqui"
    ]
  },
  {
    "id": "catanduvas-257",
    "name": "Estou Falando de vida",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=297",
    "letra_url": "",
    "content": [
      "Estou falando de vida, de vida nova em Jesus<br>Estou falando de vida, de vida nova em Jesus",
      "Vida nova (vida nova) Renovada<br>Vida nova (vida nova) Transformada<br>Vida nova (vida nova) que vence a morte<br>Vida nova, (vida nova) que muda o seu norte",
      "Estou falando de vida...<br>Vida nova, renovada",
      "Vida nova, transformada",
      "“Estou falando de vida, de vida nova em Jesus<br>Vida que vence a morte, vida que vence a cruz<br>Vida que vem do amor, que vem do Senhor<br>Vida que é mais que vida, que é do Salvador”",
      "Vida nova, renovada",
      "Vida nova, transformada"
    ]
  },
  {
    "id": "catanduvas-258",
    "name": "Olhar Apaixonado",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=298",
    "letra_url": "",
    "content": [
      "Olhar apaixonado, não me deixa duvidar",
      "Entregou a sua vida<br>Só por me amar<br>Olhar de quem me aceita<br>Mesmo eu sendo um pecador<br>Quero dar-te minha resposta<br>Eu te amo meu Senhor",
      "E eu vou te adorar<br>Eu vou te adorar aleluia<br>Porque venceste a morte<br>Mudando o meu norte<br>Livrando-nos do mal"
    ]
  },
  {
    "id": "catanduvas-259",
    "name": "A busca",
    "artist": "Felipe D’avila",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=299",
    "letra_url": "",
    "content": [
      "Custei pra Te encontrar<br>Agora eu quero estar<br>Sempre junto a Ti",
      "Na vida, passamos por provações<br>Vivemos de ilusões<br>Na busca incansável por Ti",
      "Pois estas aqui, meu Senhor, meu amigo<br>Preciso Te dizer, que Te amo!<br>Pois estas aqui, meu Senhor, meu amigo<br>Preciso Te dizer, Te amo!",
      "(Repete inteira)"
    ]
  },
  {
    "id": "catanduvas-260",
    "name": "Somos irmãos",
    "artist": "Marcos pavan",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=300",
    "letra_url": "",
    "content": [
      "Ei, você! Venha me dizer se não somos filhos do mesmo Deus!<br>Ninguém vai poder tirar de nós a grande alegria de viver na paz",
      "Não existirão quedas no caminho que irão nos derrubar<br>Na mesma direção seremos um pra caminhar<br>Filhos de um mesmo pai que nos ama e nos ensina a perdoar",
      "Somos irmãos somos irmãos<br>Quando Deus derrama o s eu amor não escolhe entre nós um vencedor<br>Somos iguais e nada vai mudar a nossa unidade de amor e paz",
      "Não existirão quedas no caminho que irão nos derrubar<br>Na mesma direção seremos um pra caminhar<br>Filhos de um mesmo pai que nos ama e nos ensina a perdoar<br>Somos irmãos somos irmãos"
    ]
  },
  {
    "id": "catanduvas-261",
    "name": "Jardim fechado",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=301",
    "letra_url": "",
    "content": [
      "Senhor estou aqui para te adorar<br>Em tua presença desejo estar<br>Eu sei que nada sou, mas vim me humilhar<br>Preciso de ti, vem me restaurar<br>Eu quero ser como um jardim fechado<br>Regado e cuidado pelo teu espírito",
      "Flua em mim como um manancial, no meu interior com Águas Vivas<br>Restaura o meu ser para o teu louvor<br>Senhor estou aqui para te adorar<br>Em tua presença desejo estar<br>Eu sei que nada sou, mas vim me humilhar<br>Preciso de ti, vem me restaurar",
      "Eu ti farei como um jardim fechado<br>Regado e cuidado pelo meu espírito<br>Eu fluirei como um manancial, no teu interior com Águas Vivas<br>Te restaurarei para o meu louvor (2x)"
    ]
  },
  {
    "id": "catanduvas-262",
    "name": "Mãe da fé",
    "artist": "Dalvimar Gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=302",
    "letra_url": "",
    "content": [
      "Não há no mundo ninguém que não precise de uma Mãe<br>Até o Filho de Deus teve os carinhos de uma Mãe<br>Mãe que quando fala nos traz tanta paz com sua voz<br>Mãe que só sabe amar senhora que trouxe o céu a nós nossa Mãe",
      "Nossa Senhora do céu nossa Rainha e Mãe da fé!<br>Nossa Senhora do céu ensina-nos a estar de pé!",
      "Na plenitude dos tempos Deus quis nascer dessa Mulher (gl 4:4)<br>E toda graça do céu passa por nossa Mãe da fé (lc 1:28)<br>Mãe que quando fala nos traz tanta paz com sua voz<br>Mãe que só sabe amar senhora que trouxe o céu a nós nossa Mãe",
      "Nossa Senhora do céu nossa Rainha e Mãe da fé!<br>Nossa Senhora do céu ensina-nos a estar de pé! (2x)<br>Mãe de Deus, Mãe do Céu, Mãe da terra e nossa Mãe<br>Mãe de Deus, Mãe do Céu, Mãe da terra e nossa Mãe<br>Mãe de Deus, Mãe do Céu, Mãe da terra e nossa Mãe"
    ]
  },
  {
    "id": "catanduvas-263",
    "name": "Mais que amigos",
    "artist": "Dalvimar Gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=303",
    "letra_url": "",
    "content": [
      "Não é preciso mais adormecer pra sonhar com um anjo descendo do céu<br>Basta você perceber que sou mais que um amigo fiel<br>Sou aquele que traz a alegria de Deus e a entrega direto ao seu coração<br>E com você vou sorrir e chorar. Lado a lado vamos caminhar<br>Quando de ajuda você precisar dou minha vida para lhe resgatar<br>Esse é o desejo de Deus de hoje em diante o seu anjo sou eu!",
      "Sou muito mais que um amigo sou o anjo que o Senhor enviou!<br>Pode gritar para o mundo ouvir sou o anjo que o Senhor enviou pra você!<br>Não tenho asas nem sei voar mas o que o mundo não pode eu posso lhe dar!<br>Vou lhe mostrar o caminho de Deus só ele pode santificar<br>Quando de ajuda você precisar dou minha vida para lhe resgatar<br>Esse é o desejo de Deus de hoje em diante o seu anjo sou eu!",
      "Quando você se ferir e do céu se afastar eu lhe trarei para perto de Deus<br>Quando sentir solidão vem comigo rezar e eu levarei suas preces a D e u s",
      "Nós somos mais que amigos: somos anjos que o Senhor enviou!...<br>Vamos gritar para o mundo ouvir somos anjos que o Senhor enviou!"
    ]
  },
  {
    "id": "catanduvas-264",
    "name": "Ponto de partida",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=5LKo6v8Mm90",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=304",
    "letra_url": "",
    "content": [
      "Pra quê tanta pressa de chegar a nenhum lugar se não se tem<br>Convicção pra acreditar que quem espera vê além<br>Pra quê tanto medo de perder a gente só perde o que não tem<br>O que é eterno vem de Deus e o que vem de Deus ninguém detém",
      "Deus é o ponto de partida e onde vamos ficar<br>Pobreza ou fartura, d’Ele tudo virá<br>Princípio e fim da vida Ele tudo dá. G",
      "Pra quê tanto medo de sofrer a semente morre pra nascer<br>Só Deus mensura sua dor e multiplica em amor<br>Pra quê a vergonha de chorar é só o princípio do crescer<br>Quem ama essa marca de criança simplesmente aprende a viver",
      "Deus é o ponto de partida ... (2x) SOLO: Cm7 G#7+ Fm7 G5+ Cm7 G#7+ Fm7 G5+(estr)",
      "...Princípio e fim da vida Ele tudo dá e tudo pode<br>tudo dá e tudo pode tudo dá e tudo pode tirar<br>tudo dá e tudo pode<br>tudo dá e tudo pode tudo dá e tudo pode tirar"
    ]
  },
  {
    "id": "catanduvas-265",
    "name": "Eu louvo a Ti",
    "artist": "Muysés Mauricio · (Moita)",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=305",
    "letra_url": "",
    "content": [
      "Tenho tantos motivos pra louvar<br>Mesmo que triste eu possa estar<br>Deus é maior que tudo isso",
      "Não, esquecerei jamais então<br>Quem transformou meu coração<br>E renovou a minha vida",
      "Eu louvo a Ti<br>Recebe, oh! Pai esta canção<br>Que é de alma e coração, Senhor",
      "Eu louvo a Ti<br>Por toda alegria que me das<br>És minha Luz, és minha Paz e Amor<br>Deus de amor",
      "(repete inteira)"
    ]
  },
  {
    "id": "catanduvas-266",
    "name": "Tudo podes",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=306",
    "letra_url": "",
    "content": [
      "Sei que tudo podes, meu Deus<br>Nada pra ti é impossível<br>Sei que tudo podes, meu Deus<br>Nada pra ti é impossível",
      "Ferido está meu coração, buscando direção<br>Confiante, ele espera ser curado para amar",
      "Sei que tudo podes...<br>Ouve, ó Deus, o meu clamor, a minha oração<br>Minh’alma anseia em teus braços se abandonar<br>Sei que tudo podes, meu Deus, nada pra ti é impossível<br>Sei que tudo podes, meu Deus<br>Nada pra ti é impossível",
      "Nada é impossível pra ti, meu Deus<br>Nada é impossível<br>Sei que tudo podes, meu Deus<br>Nada pra ti é impossível"
    ]
  },
  {
    "id": "catanduvas-267",
    "name": "Olha pra mim",
    "artist": "Maria do Rosário",
    "youtube_url": "https://www.youtube.com/watch?v=ZVPYAPuE3wg",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=307",
    "letra_url": "",
    "content": [
      "O teu manto vim tocar, tua benção vim buscar<br>Eu te peço, Deus de amor, olha pra mim<br>Minha vida vim te dar, os meus sonhos te entregar<br>E eu te peço, meu Jesus, olha pra mim",
      "Olha pra mim, bem nos meus olhos,<br>Olha aqui dentro do meu coração<br>Chega mais perto de mim, meu Salvador<br>Estou aqui pra mergulhar no teu amor",
      "Tenho tempo pra ficar, sei que aqui é o meu lugar<br>Eu te peço, Deus de amor, olha pra mim<br>Tenho tanto pra contar, e o Senhor pra escutar<br>E eu te peço, meu Jesus, olha pra mim",
      "Olha pra mim...",
      "Vim aqui pra te adorar, hoje eu quero Te louvar<br>Porque creio, Deus de amor, olhas pra mim<br>Teu poder vai me curar, Tua força me animar<br>E eu vejo, meu Jesus, olhas pra mim"
    ]
  },
  {
    "id": "catanduvas-268",
    "name": "Vinde, Espírito Santo",
    "artist": "Autoria: Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=308",
    "letra_url": "",
    "content": [
      "Vinde ó Espírito Santo, enchei os corações dos vossos fiéis.<br>Vinde ó Espírito Santo, enchei os corações dos voss....os fiéis.",
      "Acendei neles o fogo do vosso amor.<br>Enviai o vosso Espírito e tudo será criado e renovareis a face da terra.<br>Acendei neles o fogo do vosso amor.<br>Enviai o vosso Espírito e tudo será criado e renovareis a face da terra.",
      "Doce, doce Espírito Santo, exemplo quero ser da Mãe do meu Senhor.<br>Doce, doce Espírito Santo, fazei também de mim morada do Senhor.",
      "Como um Sacrário vivo levando amor.<br>Revelando coisas que eu não sei, mistérios do grande autor.<br>Se eu conhecer por nada eu trocarei.<br>Como um Sacrário vivo levando amor.<br>Revelando coisas que eu não sei, mistérios do grande autor.<br>Se eu conhecer por nada eu trocarei. Se eu conhecer por nada eu trocarei",
      "Se eu conhecer por nada eu trocarei."
    ]
  },
  {
    "id": "catanduvas-269",
    "name": "Permite",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=309",
    "letra_url": "",
    "content": [
      "Permite que eu te toque apenas uma vez, permite que eu te fale apenas um instante<br>Permite que eu me atire em teus braços, e deixa Que eu te entregue o meu cansaço",
      "Permite que eu me abra um pouco mais, permite que eu derrame a minha vida em ti<br>Perdoa-me Senhor se eu não sei rezar, me acolhe meu Jesus se acaso eu chorar",
      "Quantas vezes eu julguei não ser digno de ti, contemplando tua face hoje eu descobri<br>E se eu te tocar não posso te manchar, o poder é teu e é o Senhor quem pode me limpar",
      "Creio em ti Jesus, sei que podes me livrar do meu pecado<br>Contemplando-te me sinto ser lavado, em tua presença sou abençoado<br>Creio em ti Jesus, para sempre eu te bendirei e adorarei<br>Pois o teu amor hoje curou a minha dor, com os Anjos eu te glorificarei",
      "Permite que eu te adore um segundo mais, permite que os meus erros fiquem para traz<br>Permite que eu me atire em teus braços, e deixe que eu te entregue o meu cansaço",
      "Quantas vezes eu julguei, não ser digno de ti...",
      "...com os Anjos eu te glorificarei e adorarei."
    ]
  },
  {
    "id": "catanduvas-270",
    "name": "Vivo ofertório de Maria",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=310",
    "letra_url": "",
    "content": [
      "Vivo ofertório de Maria<br>Dando aquele sim, sempre até o fim<br>Firme e fiel por toda a vida",
      "Eis me aqui, Senhor, Pai de bondade<br>Faça-se em mim tua vontade<br>Eis me aqui, Senhor, Pai de bondade<br>Faça-se em mim tua vontade",
      "Vivo ofertório deste povo<br>Que no vinho e pão, dá seu coração<br>Com desejo grande ser novo",
      "Eis me aqui, Senhor, Pai de bondade<br>Faça-se em mim tua vontade<br>Eis me aqui, Senhor, Pai de bondade<br>Faça-se em mim tua vontade"
    ]
  },
  {
    "id": "catanduvas-271",
    "name": "A melhor Religião",
    "artist": "Pe. Antônio Maria",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=311",
    "letra_url": "",
    "content": [
      "O Amor é bom, e do mal não se recente<br>E até nas aflições é paciente<br>É o bem maior que o Senhor nos oferece<br>Só quem ama de verdade à Deus conhece<br>O amor Jamais se acaba<br>Não se cansa do perdão",
      "O Amor é a melhor Religião",
      "Amai-vos uns aos outros , como Eu vos amei<br>Que esse Mandamento, seja nossa Lei<br>Porque o Senhor assim nos ensinou<br>Amai-vos uns aos outros , como Eu vos amei<br>Que esse Mandamento, seja nossa Lei<br>Porque o Dom maior de todos é o amor"
    ]
  },
  {
    "id": "catanduvas-272",
    "name": "Igual a Jesus Cristo não há",
    "artist": "Cassiane",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=312",
    "letra_url": "",
    "content": [
      "Saia deste grande abismo, deste mar de solidão<br>Deus não te fez pra isso, pra viver na escravidão Olhe para o céu<br>Ninguém foi capaz de suportar a cruz como o meu Jesus<br>Derramou se sangue puro, e por isso eu asseguro<br>Se você crer ouça o que eu vou lhe dizer<br>Ele vai abrir a porta pra você, igual a Jesus Cristo não há",
      "Pode transformar todo o teu ser Ele é o leão da tribo de Judá<br>O inferno se levanta pré cair, o mau não pode resistir<br>Todo poder está em suas mãos, pra fazer do fraco, um forte campeão",
      "Repete toda...",
      "Abra o coração, deixa Jesus encher todo o teu ser<br>Ele te ama e quer cuidar de você Jesus é fiel, Jesus é fiel<br>Nova criatura, em Cristo você será<br>Vai mudar a sua vida, cicatrizar toda ferida<br>Mais que vencedor o Senhor te fará, pode acreditar<br>Ele vai abrir as portas..."
    ]
  },
  {
    "id": "catanduvas-273",
    "name": "Medley de Louvor / Walmir Alencar",
    "artist": "Autoria: Jorge Mongó / Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=313",
    "letra_url": "",
    "content": [
      "Eu te louvarei Senhor, de todo coração, com toda a minha alma.<br>Eu te louvarei Senhor, Teu santo nome para sempre bendirei.",
      "Eu te louvarei Senhor, de todo coração, com toda a minha alma.<br>Eu te louvarei Senhor, Teu santo nome para sempre bendirei.",
      "Eu te louvarei Senhor, de todo coração, com toda a minha alma.<br>Eu te louvarei Senhor, Teu santo nome para sempre bendirei. para sempre bendirei.",
      "Em tua presença eu quero estar.<br>Em solo santo vou te adorar.",
      "Em tua presença eu quero estar.<br>Em solo santo vou te adorar.",
      "Te adorar, te adorar,<br>Te adôrar, vou te adorar",
      "Quem dera eu acercar-me a ti e te ouvir dizer:<br>“Tira as sandálias dos pés, pois o lugar que estás é San....to”.",
      "Te adorar..."
    ]
  },
  {
    "id": "catanduvas-274",
    "name": "Tua Família",
    "artist": "Dalvimar Gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=314",
    "letra_url": "",
    "content": [
      "Percebe e entende que os melhores amigos<br>São aqueles que estão em casa esperando por ti<br>Acredita, nos momentos mais difíceis da vida<br>Eles sempre estarão por perto pois só sabem te amar<br>E se por acaso a dor chegar ao teu lado vão estar<br>Pra te acolher e te amparar pois não há nada como um lar",
      "Tua Família volta pra ela<br>Tua família te ama e te espera<br>Para ao teu lado sem pré estar (Tua Família)",
      "Às vezes muitas pedras cruzam pelo caminho<br>Mas em casa alguém feliz te espera pra te amar",
      "Nãe deixe que a fraquesa tire a tua visão<br>Que um desejo engane o teu coração<br>Só Deus não é ilusão",
      "E se por acaso a dor chegar ao teu lado vão estar<br>Pra te acolher e te amparar pois não há nada como um lar",
      "Tua Família volta pra ela<br>Tua Família te ama e te espera<br>Para ao teu lado sempre estar (Tua família)<br>Tua Família, Nossa Família"
    ]
  },
  {
    "id": "catanduvas-275",
    "name": "Feridas rasgadas",
    "artist": "Dalvimar gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=317",
    "letra_url": "",
    "content": [
      "Cada vez que você vem a mim<br>E me pede pra curar suas dores<br>Ao contrário do que possa imaginar<br>Que ao meu toque as suas chagas vão fechar...",
      "Eu precisarei sangrar seu coração<br>Vou raspar e saiba vai doer!<br>Tocarei suas chagas com minhas chagas<br>E porei meu sangue em você",
      "Rasgo suas feridas mexo em sua vida<br>Abro suas chagas toco em suas mágoas<br>Vai doer um pouco mais mas logo vai suavizar<br>E as chagas tão abertas vão cicatrizar!",
      "Cada vez que você vem a mim..."
    ]
  },
  {
    "id": "catanduvas-276",
    "name": "Amigo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=318",
    "letra_url": "",
    "content": [
      "Amigo...<br>É o maestro de uma orquestra, do enxame a abelha mestra<br>Do Cantor a inspiração<br>Amigo...<br>É o sol depois da chuva, do operário a mão, a luva<br>É a veia principal do coração",
      "É a vida que se move, é o abraço que acolhe<br>É a peça principal da construção<br>É a luz do meu caminho, é a paz se estou sozinho<br>Amigo eu te encontro em oração<br>Amigo... é o sinal que orienta, é o abrigo que acalenta<br>O Despertar do amanhecer",
      "Amigo...<br>É a estrada sem fronteiras, e por mais que a gente queira<br>Não consegue esquecer"
    ]
  },
  {
    "id": "catanduvas-277",
    "name": "Ouvir o Livro",
    "artist": "Cantores de Deus",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=320",
    "letra_url": "",
    "content": [
      "Quero ser teu filho, contemplar teu brilho<br>Caminhar no trilho dos teus pensamentos",
      "Quero certamente ter na minha mente<br>Permanentemente teus ensinamentos",
      "E cada dia mais e mais, no Livro Santo mergulhar<br>Achar no Livro a minha paz, depois de ouvir o teu falar<br>Tua palavra meu Senhor, tornou-se meu alimento<br>És meu começo e és meu fim<br>Eu já não vivo sem sentir<br>Não faz sentido para mim, viver sem te ouvir"
    ]
  },
  {
    "id": "catanduvas-278",
    "name": "Te encontrei",
    "artist": "Autoria: Dunga",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=321",
    "letra_url": "",
    "content": [
      "Em meio a tantos momentos, vivendo talvez muitas situações,<br>É como eu te encontro e posso ver no teu olhar,<br>A vontade de ser, aquilo que Deus te imaginou (Introdução...)<br>E quando você aqui entrou, algo em ti se acendeu,<br>Parece que aquela vontade de ser feliz enfim bateu,<br>Começa agora a luta pra esquecer o que ficou pra traz",
      "Basta ter coragem, de recomeçar.",
      "Os seu erros esqueci, seus pecados assumi,<br>Por você intercedi, suei sangue, quis desistir.<br>Por você me fiz ladrão, assaltante me tornei,<br>No inferno eu cheguei, mas enfim, eu te encontrei.",
      "Os seu erros esqueci, seus pecados assumi,<br>Por você intercedi, suei sangue, quis desistir.<br>Por você me fiz ladrão, assaltante me tornei,<br>No inferno eu cheguei, mas enfim, eu te encontrei."
    ]
  },
  {
    "id": "catanduvas-279",
    "name": "Maior motivo",
    "artist": "Autoria: Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=322",
    "letra_url": "",
    "content": [
      "A vida oferece tanta coisa e sei que é tão fácil a gente se apegar<br>Mas tudo tem um começo e um fim, tudo passa, tudo passará.<br>Custei a entender o que dizia: que vale ao homem<br>Ganhar o mundo inteiro e vir a perder a vida eterna?",
      "Se ainda eu pensar em deixar o meu Senhor,<br>Me lembrarei que ao fim de tudo só Ele restará.",
      "Oh Jesus, fica comigo, eu imaginava não precisar de mais nada<br>E percebi que lá no fundo não tinha nem motivo pra viver<br>Oh Jesus, fica comigo, és tudo o que tenho e nada mais me resta<br>Hoje meu maior motivo és tu.",
      "Se ainda eu pensar em deixar o meu Senhor,<br>Me lembrarei que ao fim de tudo só Ele restará."
    ]
  },
  {
    "id": "catanduvas-280",
    "name": "Eternamente",
    "artist": "Autoria: Dida",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=323",
    "letra_url": "",
    "content": [
      "Vou te contemplar no teu santuário para te dizer como é bom sentir<br>O teu amor, Senhor, o teu amor, Senhor<br>Vou te adorar em espírito e em verdade com o meu viver, vou testemunhar<br>O teu amor, Senhor, o teu amor, Senhor",
      "Eu vivo só pra te adorar em espírito e em verdade<br>Eternamente vou te amar, tu és Senhor digno de louvor.",
      "Eu vivo só pra te adorar em espírito e em verdade<br>Eternamente vou te amar, tu és Senhor digno de louvor.",
      "Vocal:(uemi-nin-dêra) (uemi-nin-dêre-ô) (uemí-nin-dêre---ô) (têre-ta-tundál)"
    ]
  },
  {
    "id": "catanduvas-281",
    "name": "Campo da Vida",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=324",
    "letra_url": "",
    "content": [
      "É no campo da vida, que se esconde um tesouro<br>Vale mais que o ouro, mais que a prata que brilha<br>É presente de Deus, é o céu já aqui<br>O amor mora ali, e se chama família",
      "Como é bom ter a minha família, como é bom<br>Vale a pena vender tudo mais para poder comprar<br>Esse campo que esconde um tesouro que é puro dom<br>É meu ouro meu céu minha paz minha vida meu lar (2x)<br>Na família a mentira não se dá com a verdade<br>E a fidelidade sabe o preço da cruz",
      "Porque lá há amor, há renúncia e perdão<br>Há também oração, e o chefe é Jesus",
      "Como é bom ter..."
    ]
  },
  {
    "id": "catanduvas-282",
    "name": "Jesus é o Senhor!",
    "artist": "Autoria: Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=Fw04g6ibhuY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=326",
    "letra_url": "",
    "content": [
      "Exaltamos aquele que um dia virá,<br>Como um veloz relâmpago no céu surgirá<br>Nada pode escapar ao resplendor de sua luz,<br>Toda autoridade está no nome Jesus.<br>Todo joelho se dobrará diante daquele que vai reinar.<br>E toda língua confessará que Jesus Cristo é o Senhor.",
      "Eh! Eh! Oh! Jesus é o Senhor! Eh! Eh! Oh! Dai glória e louvor!<br>Eh! Eh! Oh! Jesus é o Senhor! Eh! Eh! Oh! Dai glória e louvor!<br>Jesus é o Senhor! Jesus é o Senhor! Jesus é o Senhor!Jesus é o Senhor!",
      "Há um nome debaixo do céu: Jeeeeesus!<br>Nele recebemos salvação: Jeesus!<br>Soberanamente lhe foi dado o nome que está acima de todos<br>pra glória de Deus."
    ]
  },
  {
    "id": "catanduvas-283",
    "name": "Tente outra vez",
    "artist": "Raul Seixas",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=327",
    "letra_url": "",
    "content": [
      "Veja .....Não diga que a canção está perdida<br>....Tenha em fé em Deus, tenha fé na vida<br>Tente ou...tra vez",
      "Beba .....Pois a água viva ainda está na fonte<br>....Você tem dois pés para cruzar a ponte<br>Nada aca...bou, não não não não<br>Tente ....Levante sua mão sedenta e recomece a andar<br>Não pense que a cabeça agüenta se você parar, não não não não<br>...Há uma voz que canta, uma voz que dança, uma voz que gira Bailando no ar",
      "Queira .....Basta ser sincero e desejar profundo<br>.....Você será capaz de sacudir o mundo, vai<br>Tente ou...tra vez",
      "Tente .....não diga que a vitória está perdida<br>.....Se é de batalhas que se vive a vida<br>Tente ou...tra vez"
    ]
  },
  {
    "id": "catanduvas-284",
    "name": "Coragem",
    "artist": "Walmir Alencar · CD Iguais · Cantores de Deus",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=328",
    "letra_url": "",
    "content": [
      "Sempre ouviu dizer, de um Deus longe no céu<br>Distante de sua vida o imaginou<br>Quando de repente veio a entender<br>Ele a todo tempo estava ali",
      "Pela estrada foi trilhando a ilusão<br>Num lamaçal de erros já se encontrou<br>Mas sinceramente você é capaz<br>De enfrentar a vida sem se drogar",
      "Amigos vem e outros vão, sem perceber restou a solidão<br>Mas Deus vem lhe dizer, permito que carregue a cruz<br>No caminho do calvário, mas quando lá chegar..... A cruz é meu lugar",
      "É preciso c o r a ......g e m Jovem, c o r a.......g e m<br>O amor de Deus tudo, pode transformar<br>É preciso c o r a.....g e m Jovem, c o r a g e m<br>Basta decidir provar, tamanho amor e ser feliz. ."
    ]
  },
  {
    "id": "catanduvas-285",
    "name": "Benção sobre benção",
    "artist": "Autoria: Marcos Witt",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=329",
    "letra_url": "",
    "content": [
      "Benção sobre benção, é benção sobre benção<br>vivendo cada dia no Senhor...(bis)",
      "Irmão você também é uma benção para mim,<br>Que seria da minha vida sem você. Aperte a minha mão<br>Sinta o meu coração bater, eu te amo porque vejo Cristo em Ti!"
    ]
  },
  {
    "id": "catanduvas-286",
    "name": "Cântico de Maria",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=331",
    "letra_url": "",
    "content": [
      "Manifestou o poder do seu braço.<br>Desconcertou os corações assoberbados.<br>Derrubou do trono os poderosos.<br>Exaltou os humildes.",
      "Minha alma glorifica o Senhor.<br>Meu espírito exulta de alegria.<br>Minha alma glorifica o Senhor.<br>Meu espírito exulta de alegria<br>Em Deus, meu Salvador. (4X)<br>Meu espírito exulta.",
      "Saciou os indigentes de bens.<br>Despediu os ricos de mãos vazias.<br>Acolheu a Israel, lembrado de sua misericórdia.<br>Conforme prometera a nossos pais.<br>Em favor da prosperidade de Abraão"
    ]
  },
  {
    "id": "catanduvas-287",
    "name": "O nome de Jesus é doce / Dê um sorriso",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=332",
    "letra_url": "",
    "content": [
      "O nome de Jesus é doce, traz gozo, paz e alegria. Cantando essa melodia:<br>Jesus, Jesus, Jesus.<br>Subindo, subindo, subindo para o céu eu vou.<br>Tristeza não vai comigo porque Jesus já me libertou.<br>Joguei a tristeza fora e em paz agora contente estou.",
      "Dê um sorriso só, sorriso aberto, sorriso certo cheio de amor.<br>Dê um sorriso só, sorriso aberto, sorriso certo cheio de amor.",
      "Quem tem Jesus gosta de cantar, está sempre sorrindo mesmo quando não dá.<br>Tropeça aqui, oi, cai acolá mas depressa levanta e começa a cantar,<br>Mas depressa levanta e começa a cantar.",
      "Subindo, subindo, subindo para o céu eu vou.<br>Tristeza não vai comigo porque Jesus já me libertou.<br>Joguei a tristeza fora e em paz agora contente estou."
    ]
  },
  {
    "id": "catanduvas-288",
    "name": "Palmas pra Jesus",
    "artist": "Autoria: D. R.",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=333",
    "letra_url": "",
    "content": [
      "Palmas pra Jesus, palmas pro Senhor.<br>Palmas pra Jesus, palmas pro Senhor.",
      "Vamos cantar ao Senhor, manifestar nossa alegria.<br>Com palmas e muito louvor diante dEle e de Maria.",
      "Palmas pra Jesus, palmas pro Senhor.<br>Palmas pra Jesus, palmas pro Senhor.",
      "Vamos louvar ao Senhor, mostrar a nossa gratidão.<br>Na sua presença com fé e amor nos colocar em oração.",
      "Palmas pra Jesus, palmas pro Senhor.<br>Palmas pra Jesus, palmas pro Senhor."
    ]
  },
  {
    "id": "catanduvas-291",
    "name": "Pensando em Deus",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=336",
    "letra_url": "",
    "content": [
      "Estou pensando em Deus<br>Estou pensando no amor (2x)<br>Os homens fogem do amor e depois que se esvaziam<br>Do vazio se angustiam e duvidam de você<br>Você chega perto deles mesmo assim ninguém tem fé",
      "Eu me angustio quando vejo que depois de dois mil anos<br>Entre tantos desenganos poucos vivem sua fé<br>Muitos falam de esperança mas esquecem de você",
      "Tudo podia ser melhor se meu povo procurasse<br>Nos caminhos onde andasse pensar mais no seu Senhor<br>Mas você fica esquecido e por isso falta o amor",
      "Tudo seria bem melhor se o Natal não fosse um dia<br>Se as mães fossem Maria e se os pais fossem José<br>E se os filhos parecesse com Jesus de Nazaré"
    ]
  },
  {
    "id": "catanduvas-292",
    "name": "Ao Soberano Deus",
    "artist": "Autoria: Rodolfo Ribeiro",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=337",
    "letra_url": "",
    "content": [
      "Exaltamos o teu nome para sempre, Deus infinito<br>O universo resplandece o Teu amor. Ó justo amigo<br>Justo é o teu querer em meio a nós.<br>Tudo que existe é obra de tuas mãos,<br>Todas as coisas revelam teu poder<br>Nós também somos parte da tua criação",
      "O que nos resta é te agradecer.",
      "Oh, oh glória (glória)! Oh glória (glória)!<br>Pa.......ra sempre (glória)! Oh glória (glória)<br>Ao soberano Deus, louvor e gló........ria!<br>Tudo que existe é obra de tuas mãos,<br>Todas as coisas revelam teu poder<br>Nós também somos parte da tua criação",
      "O que nos resta é te agradecer.<br>Oh, oh glória (glória)!..."
    ]
  },
  {
    "id": "catanduvas-293",
    "name": "Seu amor me conquistou",
    "artist": "Autoria: Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=zJxDOOGUaz8",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=338",
    "letra_url": "",
    "content": [
      "O Senhor habita sempre no louvor. Sua presença em nosso meio nos alegrou.<br>Desde que eu o provei, um grande tesouro encontrei,<br>Seu amor me conquistou, Seu amor me conquistou, sou feliz.<br>Desde que eu o provei, um grande tesouro encontrei,<br>Seu amor me conquistou, Seu amor me conquistou, sou feliz.<br>Quando estamos reunidos em Seu nome, maravilhas mostram Seu poder.",
      "Nós queremos viver sempre para o Seu louvor,<br>Juntos seja aonde for, celebrando Seu amor.",
      "O Senhor habita sempre no louvor. Sua presença em nosso meio nos alegrou.<br>Se você também provar, certamente vai falar:<br>Seu amor me conquistou, Seu amor me conquistou, sou feliz.<br>Se você também provar, certamente vai falar:<br>Seu amor me conquistou, Seu amor me conquistou, sou feliz.<br>Naná naná seu amor me conquistou",
      "Naná naná seu amor me conquistou<br>Naná naná seu amor me conquistou<br>Naná naná Naná naná",
      "Naná naná..."
    ]
  },
  {
    "id": "catanduvas-294",
    "name": "Nova criatura",
    "artist": "Autoria: Walmir Alencar/Fábio de Melo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=339",
    "letra_url": "",
    "content": [
      "Andei por tantos caminhos, busquei preencher o vazio que havia em mim<br>Provei de tantas procuras, não vi. Na cor de tantos sonhos me perdi.",
      "Não dá pra preencher vazio com vazio, como me enganei!<br>Ao me ver mergulhado na dor eu pude entender",
      "Inteiramente eu devo ser do Senhor meu Deus,<br>Sem reserva alguma só a Ele pertencer<br>Hoje eu posso dizer sem medo: Da minha vida tu és Senhor!<br>Sou feliz, nova criatura sou!",
      "Andei por tantos...",
      "Sou feliz, nova criatura sou!<br>Sou feliz, nova criatura !"
    ]
  },
  {
    "id": "catanduvas-295",
    "name": "Foi assim",
    "artist": "Autoria: Paulo César da Silva",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=340",
    "letra_url": "",
    "content": [
      "Conheci um mundo mal e com ele seus ardis<br>Me arrastei no lamaçal, tudo isso porque eu quis<br>Saber mais que qualquer um, construir algum amor.<br>Onde a paz pudesse ser a verdade pra eu ver.",
      "Mas Jesus Cristo veio e me achou assim tão sujo<br>E numa cruz por mim derramou sangue tão puro<br>Foi assim que me salvou. (INTRODUÇÃO)",
      "Eu conheço agora sim a clareza de Jesus.<br>Foi das trevas que eu vim, encontrei-me com a luz.<br>Hoje quero sim saber do meu Mestre, Salvador,<br>Quero dar-lhe meu louvor, eu só nele posso crer.",
      "Mas Jesus Cristo veio e me achou assim tão sujo<br>E numa cruz por mim derramou sangue tão puro<br>Foi assim que me salvou.<br>Foi assim que me salvou."
    ]
  },
  {
    "id": "catanduvas-296",
    "name": "Lugar do coração",
    "artist": "Autoria: Laércio Oliveira",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=341",
    "letra_url": "",
    "content": [
      "Peguei as minha coisas, e fui viajar<br>Saudade era tamanha, fui pro meu lugar",
      "Amigos para rever, parentes para abraçar<br>Calor do sol no coração, estou no meu lugar!",
      "Ah! Ah! Como aqui é bom!<br>Ah! Ah! Lugar do coração!<br>A vida pode mexer, o tempo pode passar,<br>Mas não existe lugar no mundo, como o este lugar!",
      "Meu Deus me ensinou, não dá pra disfarçar,<br>Aonde estou é bom, mas tenho o meu lugar,<br>E quando estou com os meus, até pareço renovar,<br>E sei que posso prosseguir, a minha força é amar"
    ]
  },
  {
    "id": "catanduvas-297",
    "name": "Manda-me um bilhete de regresso",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=342",
    "letra_url": "",
    "content": [
      "Eu tinha tanta fome de ir embora, pra ver a vida como a vida era<br>Pra aquele teu conselho eu não liguei, e agora eu vejo o quanto me enganei",
      "Manda-me um bilhete de regresso, ou venha me buscar não ando bem<br>Pensei que abandonar-te era progresso, mas sem o teu amor não sou ninguém",
      "Peguei a minha herança e fui embora, de todos os manjares eu provei<br>Não houve nada que eu não fiz lá fora, mas nem por isso eu me realizei",
      "Manda-me um bilhete...",
      "Dinheiro amor e droga malandragem, eu tinha tudo isso e muito mais<br>Gastei a minha herança na viagem, comprei a vida mais não tenho paz",
      "Manda-me um bilhete...<br>Eu vi a vida como a vida era, e vi que a vida as vezes dói demais<br>Viver sem teu amor é uma quimera eu volto a ser teu filho pra ter paz",
      "Manda-me um bilhete... Mudança de tom C<br>Aos poucos eu ensaio aquele abraço, que um filho arrependido dá no pai<br>Na hora em que eu voltar ao teu regaço, te juro que eu não saio nunca mais"
    ]
  },
  {
    "id": "catanduvas-298",
    "name": "Cumprirei",
    "artist": "Autoria: Rosana Pádua",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=343",
    "letra_url": "",
    "content": [
      "És obra preciosa do Senhor teu Deus<br>És jóia rara e preciosa aos olhos meus. Todo amor eu te dei<br>Toda compaixão te envi.......ei, tudo o que é meu é teu.<br>A mim tudo foi confiado, a ti confiarei muito mais<br>Basta que te abras, basta que me ouças e que confies em mim.",
      "Tudo o que está ao seu redor. O Pai criou as árvores as flores,as montanhas<br>o sol tão grandioso e forte. E os pássaros tudo por amor a ti.",
      "Contemple, sinta e toque. Vem a mim, abre o coração<br>Porque grandes coisas serão realizadas através de ti.<br>Eu o Senhor te falei e cumprirei.",
      "Tudo o que está ao seu redor. O Pai criou as árvores as flores,as montanhas<br>o sol tão grandioso e forte. E os pássaros tudo por amor a ti."
    ]
  },
  {
    "id": "catanduvas-299",
    "name": "Serei teu amigo",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=344",
    "letra_url": "",
    "content": [
      "É preciso o caminho enfrentar, quando o tempo difícil chegar<br>Com coragem caminharás<br>Porque ao teu lado eu quero estar! Deus nos ajudará",
      "Não vou te deixar! Vou te amar! Estarei sempre contigo<br>Seja inverno ou verão, alegra teu coração! Serei o teu abrigo!<br>Cada lágrima que cai, fortalece-nos mais<br>Sempre serei teu amigo",
      "Como é bom conviver, partilhar, os momentos alegres passar<br>Mas o amigo fiel seguirá<br>Mesmo sabendo das lutas que tens<br>Ao teu lado estará",
      "No caminho teu quero andar<br>Precioso e pra mim o dom da tua vida<br>Se triste estás, vou te consolar<br>Mas se fores sorrir, me alegrarás, me alegrarás"
    ]
  },
  {
    "id": "catanduvas-300",
    "name": "Entrego à Ti",
    "artist": "Betinho · Álbum: Olhos firmes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=345",
    "letra_url": "",
    "content": [
      "No meu pensamento se misturam os problemas<br>É nesse momento que preciso me entregar<br>Tantas coisas passam por minha cabeça agora<br>Mas é nesse momento que preciso me entregar",
      "Senhor entrego minha vida à Ti nesse momento<br>Sentir tua paz teu amor junto de mim<br>E com a certeza de tua presença em mim (2x) aaaa...<br>Eu preciso de ti e sentir do teu amor<br>Eu quero que tu senhor invada meu coração<br>Não sei se sou digno de te merecer",
      "Mas sei também que tu perdoas e quer me amar REFRÂO",
      "Como posso ainda Senhor não escutar<br>As tuas palavras que queres me falar<br>Jesus preciso muito de ti pra eu permanecer<br>Sempre em teu caminho e não me perder REFRÂO"
    ]
  },
  {
    "id": "catanduvas-301",
    "name": "Cenáculo de amor",
    "artist": "Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=t5YnWw4-pVw",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=346",
    "letra_url": "",
    "content": [
      "Reunidos aqui, num Cenáculo de amor<br>Pedimos forças pelas mãos de Maria<br>Ela conhece bem todos seus queridos filhos<br>E não deixará faltar para nós seu auxílio",
      "Vinde, Espírito Santo! Vinde por meio da poderosa intercessão<br>Do Imaculado Coração de Maria, Vossa amadíssima Esposa<br>Vinde, Espírito Santo! Vinde por meio da poderosa intercessão<br>Do Imaculado Coração de Maria, Vossa amadíssima Esposa<br>Vossa amadíssima Esposa"
    ]
  },
  {
    "id": "catanduvas-302",
    "name": "Deus é bom e fiel",
    "artist": "Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=uwNKEW4TbyY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=348",
    "letra_url": "",
    "content": [
      "Caminharei (bis) Não me cansarei (bis)<br>E seguirei (bis) rumo ao Rei dos reis (bis)<br>Ele é minha força!<br>Deus é bom e fiel<br>Ele está sempre perto",
      "Deus é bom e fiel<br>Vou seguro em sua mão<br>Deus é bom e fiel<br>Ele está sempre perto",
      "Deus é bom e fiel<br>Rendo a ele o meu louvor e gratidão",
      "Eu correrei..."
    ]
  },
  {
    "id": "catanduvas-303",
    "name": "Ao Cordeiro de Deus",
    "artist": "Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=2gzGAuJRvyE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=349",
    "letra_url": "",
    "content": [
      "O louvor, o poder e a glória ao grande Rei<br>Gratidão renderei pelas maravilhas que ele fez<br>Ao Cordeiro de Deus que com esplendor vencendo vem<br>Seja o louvor pelos séculos dos séculos, amém! (bis)",
      "O louvor, o poder e a glória ao grande Rei<br>Gratidão renderei pelas maravilhas que ele fez<br>Ao Cordeiro de Deus que com esplendor vencendo vem<br>Seja o louvor pelos séculos dos séculos, amém!<br>Seja o louvor pelos séculos dos séculos, amém!"
    ]
  },
  {
    "id": "catanduvas-304",
    "name": "O mistério da Trindade",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=350",
    "letra_url": "",
    "content": [
      "Caminhando na praia deserta, me vi a pensar<br>No mistério da Trindade Santa<br>Quando ao longe um menino tentava com uma concha<br>Colocar o mar num buraquinho na areia<br>Logo me aproximei dizendo a ele<br>Que era um trabalho em vão",
      "Qual surpresa, era um anjo! Que me olhou e então me disse<br>“É mais fácil pôr o mar aqui, que compreenderes<br>A Trindade e todo o seu mistério”"
    ]
  },
  {
    "id": "catanduvas-306",
    "name": "Ao partir do pão",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=352",
    "letra_url": "",
    "content": [
      "Quem podia imaginar que aquela cruz<br>Era só o começo de uma história de amor?<br>Comentavam com grande dor tudo o que se passou<br>E jamais esperavam reencontrar o Senhor<br>Aconteceu, sem mesmo esperar,<br>Ele apareceu em meio aos discípulos, a caminhar",
      "Falava de amor e o som de sua voz<br>Abrasava os seus corações, e diziam:",
      "Senhor, fica conosco! É tarde e o dia declina<br>Quase sem esperança partimos sem direção<br>Mas ao redor da mesa, se abriram nossos olhos<br>Te reconhecemos ao partir do pão",
      "Já não chores, Jerusalém! A alegria voltou!<br>Teu Senhor está vivo! Ele ressuscitou!<br>Já não chores, Jerusalém!"
    ]
  },
  {
    "id": "catanduvas-307",
    "name": "Santo é o Senhor",
    "artist": "Betinho · CD Olhos Firmes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=353",
    "letra_url": "",
    "content": [
      "Santo, Santo, Santo, Santo é o Senhor<br>Deus do Universo, O Senhor é Santo",
      "Santo, Santo, Santo, Santo é o Senhor<br>Deus do Universo, O Senhor é Santo",
      "O céu e a terra proclamam a vossa Glória<br>Hosana nas Alturas,<br>Bendito o que vem em nome do Senhor",
      "Hosana, Hosana, Hosana, nas alturas<br>Hosana, Hosana, Hosana, nas alturas"
    ]
  },
  {
    "id": "catanduvas-308",
    "name": "A chuva no Telhado",
    "artist": "CD Simplesmente 10 · Pe. Zeca",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=354",
    "letra_url": "",
    "content": [
      "Para mim a chuva no telhado, é cantiga de ninar<br>Mas o pobre Meu irmão, para ele a chuva fria<br>Vai entrando em seu barraco, e faz lama pelo chão (Bis)",
      "Como posso ter sono sossegado,<br>Se no dia que passou , os meus braços eu cruzei",
      "Como posso ser feliz<br>Se ao pobre meu irmão, eu fechei meu coração<br>Meu amor eu recusei",
      "Pra mim o vento que assovia, é noturna melodia<br>Mas o pobre meu irmão, ouve o vento angustiado<br>Pois o vento esse malvado lhe desmancha o barracão"
    ]
  },
  {
    "id": "catanduvas-309",
    "name": "Consagra-se",
    "artist": "Betinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=355",
    "letra_url": "",
    "content": [
      "Falo agora daquela que não esperou pra pensar<br>E aceitou, dizendo faça-se em mim segundo a Tua palavra<br>Esta é Maria, mulher escolhida pra ser Mãe do Salvador",
      "Consagra-se a Ela, e as suas preces Ela levará, ao teu Filho o Senhor<br>E intercedendo ficará pra se afastar de ti toda dor<br>Ó mãe querida, que sejamos exemplo de teu amor",
      "Desde a infância ela soube como agradar ao Senhor<br>Sendo fiel, tendo uma vida humilde, amando a todos como Ele mandou<br>Esta é Maria, mulher escolhida pra ser Mãe do Salvador"
    ]
  },
  {
    "id": "catanduvas-310",
    "name": "Solidão de Amigos",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=356",
    "letra_url": "",
    "content": [
      "Lenha na fogueira, lua na lagoa<br>Vento na poeira, vai rolando a toa<br>A cantiga espera, quem me dê ouvidos<br>A viola entoa solidão de amigos",
      "A saudade lembra de lembranças tantas<br>Que por si navegam nessas águas mansas<br>A saudade lembra de lembranças tantas<br>Que por si navegam nessas águas mansas<br>Quando a cachoeira, desce dos barrancos<br>Faz a mata inteira, se esconder de espanto",
      "Lenha na fogueira, luz de pirilampos<br>Cinzas de Saudade voam pelos campos",
      "A saudade lembra..."
    ]
  },
  {
    "id": "catanduvas-311",
    "name": "Oração de Cura",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=g0ZKyOCO46Y",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=358",
    "letra_url": "",
    "content": [
      "Toca Senhor, Toca Senhor<br>Com o teu amor, com o teu amor",
      "Tira todo medo, angústia e aflição",
      "Toca nesta alma, e cura o coração",
      "Cura da doença, que faz o irmão sofrer",
      "Toca neste corpo, Jesus com teu poder",
      "Tira toda mágoa, que faz alguém chorar",
      "Tira todo ódio, ensina perdoar",
      "Cura do pecado, e lava com perdão",
      "Faz das nossas pedras, um novo coração",
      "Toca nossos lábios, e o nosso interior",
      "Vamos te louvar, Jesus com muito amor"
    ]
  },
  {
    "id": "catanduvas-312",
    "name": "Alguém te ama",
    "artist": "Autoria: A. Aguilar E. Alvarez / Martim Valverde",
    "youtube_url": "https://www.youtube.com/watch?v=NolgRPtr2Ic",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=359",
    "letra_url": "",
    "content": [
      "Quando tudo está escuro, quando crês que ninguém te quer.<br>Pensa que existe alguém que te ama de verdade.",
      "Pensa que alguém te quer e contigo sempre está,<br>2ªVEZ<br>pensa que quem te ama é Jesus.",
      "Quando crês que esta vida se revela impossível,<br>quando existem barreiras que tu tens que enfrentar."
    ]
  },
  {
    "id": "catanduvas-313",
    "name": "Gálatas 4,6 (Aba Pai!)",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=360",
    "letra_url": "",
    "content": [
      "A prova de que sois filhos é que Deus enviou aos vossos corações<br>O Espírito de seu Filho que clama, clama: “Aba, Pai!” (bis)",
      "Aba, Pai! Aba,Pai!..."
    ]
  },
  {
    "id": "catanduvas-314",
    "name": "Misericórdia infinita",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=362",
    "letra_url": "",
    "content": [
      "Olha para tua história, tua vida<br>Por que ainda te prende<br>Ao que passou?<br>Se tantos hinos cantamos<br>Tantos salmos recitamos<br>Falando da misericórdia infinita do Pai",
      "tantos hinos cantamos<br>Tantos salmos recitamos<br>Falando da misericórdia infinita do Pai<br>Saibas, que todo o teu pecado, em toda a tua vida<br>É uma pequena gota que se derramou no mar<br>Da misericórdia infinita de Deus",
      "Quem poderá dizer que ela existiu?<br>Foi uma pequena gota...<br>O mar a consumiu"
    ]
  },
  {
    "id": "catanduvas-315",
    "name": "Sopro do espírito",
    "artist": "João Otávio - José Rodrigo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=363",
    "letra_url": "",
    "content": [
      "Um só caminho, um só porto a atracar<br>Uma só luz a iluminar<br>Somos peregrinos neste mundo a caminhar<br>De encontro ao Pai, só Jesus pode guiar",
      "Somos povo que caminha rumo ao Pai<br>Como um rio que corre para o mar, para o mar<br>Como um veleiro a navegar<br>No Oceano do amor e o espírito a soprar",
      "Meu leme é Jesus, Ele me leva a repousar<br>Porto seguro meu coração a desejar",
      "Se a tempestade quer minha vida abalar<br>Não temerei pois Jesus vai acalmar"
    ]
  },
  {
    "id": "catanduvas-316",
    "name": "Está aqui, em mim, em ti",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=364",
    "letra_url": "",
    "content": [
      "Está aqui, está aqui, nós cantamos porque Deus está aqui<br>Está aqui, está aqui, Aleluia, nosso Deus está aqui",
      ".......Em mim...",
      ".......Em ti...",
      ".......Aqui, em mim, em ti..."
    ]
  },
  {
    "id": "catanduvas-317",
    "name": "Davi cantou",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=366",
    "letra_url": "",
    "content": [
      "Davi cantou na presença de Deus<br>Davi Rezou na presença de Deus<br>Estou alegre com meu Jesus<br>Também posso dançar na presença de Deus",
      "...cutucou...",
      "...agachou...",
      "...pulou..."
    ]
  },
  {
    "id": "catanduvas-318",
    "name": "Quem me tocou",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=367",
    "letra_url": "",
    "content": [
      "Quem me tocou, quem me tocou<br>Olho para um lado e para o outro e não vejo ninguém<br>Olho para um lado e para o outro e não vejo ninguém",
      "Só pode ser, só pode ser, só pode ser Jesus de Nazaré<br>Só pode ser, só pode ser, só pode ser Jesus de Nazaré",
      "Só Ele me ama, e me cura, Só ele me salva e me liberta<br>Só ele me chama e me transforma,<br>Só Ele me ama e me leva pro céu",
      "Que te tocou..."
    ]
  },
  {
    "id": "catanduvas-319",
    "name": "Ela é Maria",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=369",
    "letra_url": "",
    "content": [
      "Ela é a Mãe de Deus, Ela é a minha Mãe<br>Ela acolhe o povo de Deus, como filhos muito amados<br>Ela é maravilhosa, Ela foi assunta ao céu<br>Ela ama cada ser feito imagem de Jesus",
      "Ela é Maria que acolhe os filhos seus<br>Ela é Maria a Santa Mãe de Deus"
    ]
  },
  {
    "id": "catanduvas-320",
    "name": "Jesus cristo te escolheu",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=371",
    "letra_url": "",
    "content": [
      "Jesus Cristo te escolheu sem se importar com a sua cor<br>Se é vermelho amarelo preto branco ou multicor<br>Se tem sangue Americano, Africano ou Holandês<br>O que importa é que Jesus te ama e por ti morreu",
      "E eu te amo com o amor do Senhor, eu te amo com o amor do Senhor<br>Não importa sua raça ou sua cor<br>E eu te amo com o amor do Senhor, eu te amo com o amor do Senhor<br>E eu te amo com o amor do Senhor"
    ]
  },
  {
    "id": "catanduvas-321",
    "name": "Vaso Transborda",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=372",
    "letra_url": "",
    "content": [
      "Quando o meu vaso tranborda meu Senhor é pra valer<br>Eu sinto em minha vida a sua graça e o seu poder (2x)",
      "E eu vejo a igreja Rodar, eu vejo a igreja pular<br>Eu vejo a igreja dançar em seu louvor (2x)",
      "E Eu pego o irmão ao meu lado e danço um chachado<br>De invejar o Rei Davi (2x)"
    ]
  },
  {
    "id": "catanduvas-322",
    "name": "Deus te ama do Jeitinho como és",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=374",
    "letra_url": "",
    "content": [
      "Não importa se o cabelo já caiu da sua cabeça<br>Ou se a sua barriga está em forma de barril<br>Não importa se sua orelha te abana no calor<br>Deus te ama, eu te amo e te amarei<br>Não importa se você é um espanador da lua<br>Ou se a turma só te chama de pintor de rodapé",
      "Não importa se ao entrar, o seu nariz entra primeiro<br>Deus te ama, eu te amo e te amarei<br>Porque o que importa é que Deus te ama sim<br>Do jeitinho como és (2x)",
      "Não importa se seu peso é medido por arroba<br>Ou se a turma só te chama de filé de borboleta<br>Não importa se seus pés, mais parecem duas pranchas<br>Deus te ama, eu te amo e te amarei<br>Não importa se ao brincar você espanta até nenêm<br>Ou se quando dá risada, se escuta no Japão",
      "Não importa se suas pernas mais parecem dois caniços"
    ]
  },
  {
    "id": "catanduvas-323",
    "name": "De coração",
    "artist": "Autoria: Walmir Alencar",
    "youtube_url": "https://www.youtube.com/watch?v=ZQh6Zn7r7qc",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=375",
    "letra_url": "",
    "content": [
      "Tão distante e tão próximo tão oculto e tão claro.<br>Ele é o princípio de um plano de amor<br>O próprio amor encerrado no altar.",
      "Presença doce, incomparável, grande mistério a salvação<br>Humildemente vinho e pão.<br>É Jesus Cristo, Ele é o Pão da Vida!<br>É Jesus Cristo, alimento vivo em meio a nós<br>Só entenderá seu amor quem o receber, quem o receber de coração.",
      "Presença doce, incomparável, grande mistério a salvação<br>Humildemente vinho e pão.<br>É Jesus Cristo, Ele é o Pão da Vida!<br>É Jesus Cristo, alimento vivo em meio a nós<br>Só entenderá seu amor quem o receber, quem o receber<br>É Jesus Cristo, Ele é o Pão da Vida!",
      "É Jesus Cristo, alimento vivo em meio a nós<br>Só entenderá seu am...or quem o receber, quem o receber de coração"
    ]
  },
  {
    "id": "catanduvas-324",
    "name": "Servo por Amor",
    "artist": "Gen Rosso",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=376",
    "letra_url": "",
    "content": [
      "Numa noite de suor sobre o barco em alto mar<br>O céu começa a clarear, a tua rede está vazia<br>Mas a voz que te chama te mostrará um outro mar<br>E sobre muitos corações a tua rede lançarás",
      "Doa a tua vida como Maria aos pés da cruz, e serás<br>Servo de cada homem, Servo por Amor, Sacerdote da humanidade",
      "Caminhavas no silêncio, esperando além da dor<br>Que a semente que tu lançavas num bom terreno germinasse<br>Mas o coração exulta porque o campo já está dourado<br>O grão maduro pelo sol, no celeiro pode entrar"
    ]
  },
  {
    "id": "catanduvas-325",
    "name": "Somos uma família",
    "artist": "Autoria:DR · Adaptação: Ezequiel Soares",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=378",
    "letra_url": "",
    "content": [
      "Somos uma família no ritmo do coração<br>Somos uma famí......lia, a família de Deus<br>Deus é nosso pai, Maria é nossa Mãe<br>Jesus nosso irmão mai.....or na Família de Deus",
      "Deus pai me ensina a amar, Maria me ensina a rezar<br>Jesus me ensina a perdo..ar na Família de Deus"
    ]
  },
  {
    "id": "catanduvas-326",
    "name": "Coragem Deus te chama",
    "artist": "Graziela",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=380",
    "letra_url": "",
    "content": [
      "Não fique preso ao medo nem as desilusões<br>Não guarde mais segredos, Deus vê teu coração<br>Não viva no passado nem preso aos teus pecados<br>Crê, Ele te chama e quer te ver feliz, feliz",
      "Deus te chama, Coragem ele te chama<br>Para uma vida nova, para viver o amor<br>Deus te chama, Coragem ele te chama<br>Vem confia Nele e então verás a Luz"
    ]
  },
  {
    "id": "catanduvas-327",
    "name": "Vamos louvar ao Senhor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=381",
    "letra_url": "",
    "content": [
      "Vamos louvar ao Senhor<br>Vamos Bendizer o seu nome<br>Seu amor é infinito, vamos louvar<br>Vamos louvar ao Senhor",
      "A Deus que é Pai e nos criou<br>A Jesus nosso Deus e Salvador<br>E ao Espírito Santo que nos santifica<br>Vamos louvar ao senhor"
    ]
  },
  {
    "id": "catanduvas-328",
    "name": "É Fiel",
    "artist": "Ana Paula",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=383",
    "letra_url": "",
    "content": [
      "É Fiel, é fiel Cumpre o que nos diz<br>É fiel, é fiel sua palavra quer ouvir",
      "Ele vem falar de novo, vem mostrar o seu amor<br>Vem pra conduzir seu povo, Ele é o bom Pastor"
    ]
  },
  {
    "id": "catanduvas-329",
    "name": "Princesa",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=384",
    "letra_url": "",
    "content": [
      "Princesa, singela, rosa do meu jardim<br>Diamante, brilhante, Amor sem fim.<br>Paixão, calor, sempre quer me dar<br>Em Troca vou dar minha vida neste altar.",
      "Hoje eu quero provar<br>O amor que tenho pra te dar<br>Sempre eu vou te amar<br>Tudo em mim partilhar.",
      "O dom de Deus que habita em meu ser<br>Teu sorriso, teu amor o faz renascer.",
      "( Partilhar as Tristezas, as dores, os erros, os pecados em arrependimento.... Mas sobretudo,",
      "partilhar as alegrias, os desejos, respeito amizade,...... Partilhar o amor )"
    ]
  },
  {
    "id": "catanduvas-330",
    "name": "Cante Dance",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=385",
    "letra_url": "",
    "content": [
      "Cante, Dance e louve ao Senhor<br>Cante, salte, exalte o seu amor",
      "E o Rock Dancar<br>E o Rock Dancar<br>E o Rock Dancar<br>Para Deus, nosso Senhor",
      "E O TWIST...",
      "E O REGGAE",
      "E O SAMBA",
      "E O VIRA...",
      "E O XOTE."
    ]
  },
  {
    "id": "catanduvas-331",
    "name": "Tesouro sagrado",
    "artist": "Autoria: Rogério da Cruz e Alexandre Saes · CD Vida Reluz - Deus é Capaz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=386",
    "letra_url": "",
    "content": [
      "O teu coração é grande demais<br>E nele há tanto amor que não se pode medir<br>Ao olhar eu contemplo toda a simplicidade<br>Carregado no pei.....to o tesouro sagrad....o<br>Te convido a entrar e comigo ficar<br>Pois tua presença em mim Senhor",
      "Transforma todo o meu ser<br>Vem, Jesus, morar em meu coração<br>Pois esperei tanto tem po pra contigo estar(2x)<br>O meu coração é pequeno demais<br>Mas em tua presença, Senhor, transborda de amor<br>Em silêncio e adoração, posso te encontrar",
      "Nos teus braços me entregar e não mais te deixar<br>Vim aqui pra orar, vem comigo ficar<br>Pois tua presença aqui, Senhor, transforma todo o meu ser"
    ]
  },
  {
    "id": "catanduvas-332",
    "name": "Te deixas encontrar",
    "artist": "Autoria: Maryhelen · CD Vida Reluz - Deus é Capaz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=388",
    "letra_url": "",
    "content": [
      "Procurei tão longe, e outros horizontes o que estava aqui perto de mim<br>Sempre ao meu lado, pronto pra um abraço eu estava sempre a repetir<br>Essa solidão não parece ter fim, eu procurava uma saída para o meu coração<br>Sempre tão distante o coração errante acostumado a cair<br>Foram tantas quedas, perdas eu tivera, continuava a seguir<br>Mas nenhuma palha mudou do lugar,",
      "Tanto tempo eu andei só pra tentar te encontrar<br>Estavas dentro do meu coração tudo mais era ilusão<br>Que o vento leva pra não mais voltar, sei que agora, Jesus, eu te encontrei<br>E viver sem ti eu já não sei, sei que te escondes e te deixas encontrar<br>Vejo a solidão do peito arrancar, sua paz em mim veio transbordar,<br>Toda a minha vida por ti encontrei",
      "Estavas dentro do meu coração tudo mais era ilusão<br>Que o vento leva pra não mais voltar, sei que agora, Jesus, eu te encontrei<br>E viver sem ti eu já não sei, sei que te escondes e te deixas encontrar<br>Veio a solidão do peito arrancar, sua paz em mim veio transbordar,<br>Toda a minha vida por ti encontrei"
    ]
  },
  {
    "id": "catanduvas-333",
    "name": "Deus é capaz",
    "artist": "Autoria: Walmir Alencar · CD Vida Reluz - Deus é Capaz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=389",
    "letra_url": "",
    "content": [
      "Deus é capaz de transformar tua vida o impossível Ele fará<br>Porque és precioso aos meus olhos e se tiveres a coragem e a loucura de acreditar<br>Então irás provar que Ele pode muito mais",
      "Deus é capaz de trocar reinos por ti abre mares pra que possa atravessar<br>E se preciso fosse darianovamnete a vida por ti.<br>Deus só não é capaz de deixar de te amar",
      "É preciso crer e se entregar sem medo, Ele nunca vai tirar a tua liberdade, se não<br>queres<br>Mas se te entregar sem reservas tua vida se transformará, então irás provar que<br>Ele pode muito mais"
    ]
  },
  {
    "id": "catanduvas-335",
    "name": "Seiva da minha vida",
    "artist": "Autoria: Felipe Souza e Luiz Felipe · CD Vida Reluz - Deus é Capaz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=391",
    "letra_url": "",
    "content": [
      "Eterno o verbo de Deus se faz carne por amor, e o sangue derramou por nós.<br>Pequeno e tão grande, vem a nós num simples pão e enche nosso coração de paz.",
      "Hóstia San...ta imaculada és tu Jesus.<br>Aliment......o e seiva da minha vida, da minha vida.",
      "Corpo e sangue, alma e divindade és tu Jesus<br>És tu Jesus Pão vivo que desceu do céu, és tu Jesus, és tu Jesus"
    ]
  },
  {
    "id": "catanduvas-336",
    "name": "Filho muito amado",
    "artist": "Autoria: Cristina de Pádua Lorençoni · CD Vida Reluz - Deus é Capaz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=392",
    "letra_url": "",
    "content": [
      "Eu te vi vagando em meio à multidão, com olhar perdido buscando direção.<br>Eu te vi tão fraco e ferido sentindo-se sozinho qual ovelha sem pastor.<br>Ouve-me, deixa-me dizer o quanto és precioso para mim.<br>Mesmo que todos tenham te esquecido, Eu jamais te esqueceria porque",
      "Tu és o meu filho muito amado, Sou Eu quem te resgato e te amparo<br>Velo por ti, pois o teu nome está gravado em minhas mãos<br>Tu és o meu filho muito amado, Sou Eu quem te resgato e te amparo<br>Cuido de ti, pois te conheço moras no meu coração",
      "Te levantarei , te fortalecerei, te reconduzirei à vida nova. Sou o Senhor teu Deus."
    ]
  },
  {
    "id": "catanduvas-337",
    "name": "Senhor e Rei",
    "artist": "Autora: Maryhelen · CD Vida Reluz - Deus é Capaz",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=393",
    "letra_url": "",
    "content": [
      "Senhor e rei, em minha alma, estás sempre presente eu sei<br>Por isso eu louvarei levantando minhas mãos para te agradecer",
      "Tchu Tchu ru ru ru ru Tchu Tchu ru ru tchu tchu (2x)",
      "Seja um dia de sol ou um dia de chuva, tua mão me sustenta,teu olhar me procura<br>Em paz no meu caminho eu seguirei, se comigo estás, nenhum mal temerei",
      "Por isso lou va rei, levantando minhas mãos para te agradecer<br>Senhor e Rei, e minha alma estás sempre presente eu sei",
      "Tchu Tchu ru ru ru ru Tchu Tchu ru ru tchu tchu (2x)",
      "Se andas chutando lata todo dia na rua, com a cabeça vazia o coração na luta<br>Se em tua vida um motivo procuras, então presta atenção, meu irmão, me escuta",
      "Entrega-te a Deus, levantando tuas mãos para lhe oferecer<br>Pois Ele tem poder de mudar tua alma e restaurar o teu ser"
    ]
  },
  {
    "id": "catanduvas-338",
    "name": "Nova manhã",
    "artist": "CD-Lindo céu/Adriana · Autor:Dirceu Freire",
    "youtube_url": "https://www.youtube.com/watch?v=NqHxdP33if0",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=394",
    "letra_url": "",
    "content": [
      "Quando o sol nascer, nova manhã.<br>Mais perto o horizonte você vai ver<br>Nada será como antes. Agora você não está mais sozinho<br>Jesus vai caminhar sempre ao seu lado",
      "É ele quem nos traz novas manhãs<br>Cheias de amor, de paz e esperança<br>É hora de entender: no passado não pode mais viver<br>Volte a sonhar e tenha fé",
      "Recomeçar dá um novo sentido a vida<br>Só em Jesus você encontra perfeita alegria<br>Cada sonho seu, nele se realizará<br>A felicidade está em Cristo<br>É só você recomeçar."
    ]
  },
  {
    "id": "catanduvas-339",
    "name": "Nova unção",
    "artist": "CD-Lindo céu/Adriana/autor:Adilson Freire",
    "youtube_url": "https://www.youtube.com/watch?v=IGkQ_sHNSCc",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=395",
    "letra_url": "",
    "content": [
      "Espírito Santo de Deus. Tua presença me alegra.<br>Maravilhoso é te sentir Doce presença!",
      "Espírito Santo de Deus. Tua presença me consola.<br>Maravilhoso é te sentir não vai embora<br>Não vai embora",
      "Vem como pomba voando aqui<br>Eu te convido a pousar sobre mim<br>Quero sentir uma nova unção<br>Em meu coração",
      "Vem como pomba voando aqui<br>Eu te convido a pousar sobre mim<br>Quero sentir uma nova unção<br>Em meu coração<br>Em meu coração"
    ]
  },
  {
    "id": "catanduvas-341",
    "name": "Alguém por ti",
    "artist": "CD-Lindo céu/Adriana · Autor:Pe.Fábio de Melo, scj",
    "youtube_url": "https://www.youtube.com/watch?v=dQ97Z8gICrE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=397",
    "letra_url": "",
    "content": [
      "Vem, Olha meus olhos conta pra mim<br>Se já não podes mais resistir<br>Descansa tua vida junto de mim<br>Vem pra dividir o que não dá mais<br>Por ser pesado tira tua paz<br>Não tenhas receio em me dizer",
      "Eu sou teu mestre e Senhor<br>E tenho motivos para te amar<br>Tu és meus filho pode chegar<br>Descansa tua vida junto de mim<br>Se a dor te fez regressar<br>Espero que o amor te faça ficar",
      "O meu coração é sempre o teu lar<br>Se queres voltar verás que tens alguém por ti<br>Vem quebra a distancia que se criou<br>Rompe a barreira que se formou<br>Permita que eu mostre o meu coração",
      "Vem não é possível que seja assim<br>Filho amado olha pra mim<br>Estou do teu lado pra te dizer:"
    ]
  },
  {
    "id": "catanduvas-342",
    "name": "Lágrimas que purificam",
    "artist": "CD-Lindo céu/Adriana · Autor:Ítalo Villar / Arnóbio Moreira",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=398",
    "letra_url": "",
    "content": [
      "Lágrimas falam mesmo<br>Quando estão escondidas no olhar<br>Mas se elas rolam<br>É a dor que já não dá pra suportar<br>Lágrimas que purificam<br>Lágrimas que santificam",
      "E dão força ao coração<br>Lágrimas doem pra valer<br>Mas sempre há de prevalecer<br>Toda a vontade do Senhor<br>Presente em minha v i d a<br>Os sonhos que não alcanço",
      "Eu me pergunto: “Por quê Deus não quis?”<br>Mas sei que ele vê mais longe<br>E ele sabe o que é bom pra mim<br>E se eu chorar a noite inteira<br>Logo pela manhã o meu Senhor<br>As minhas lágrimas enxugará, enxugará."
    ]
  },
  {
    "id": "catanduvas-345",
    "name": "Água em vinho",
    "artist": "CD-Lindo céu/Adriana/autor:Ziza Fernandes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=401",
    "letra_url": "",
    "content": [
      "Pai, traz vinho novo ao meu peito<br>Que eu já nem sei direito<br>O que se passa dentro de mim",
      "Pai, vem na pobreza do meu pranto<br>Vem e sustenta o meu canto<br>Que minha força está no fim",
      "Vem e estende-me o teu braço<br>Vem e me livra do cansaço<br>Eu quero te enxergar<br>Vem transformar a água em vinho<br>Eu já não posso ir sozinho<br>Só vou com tua mão a me levar"
    ]
  },
  {
    "id": "catanduvas-346",
    "name": "Ao teu Encontro",
    "artist": "Fábio e Kátia · CD Eliana Ribeiro - Tempo de colheita",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=402",
    "letra_url": "",
    "content": [
      "O meu coração tem sede em Te amar<br>Vim ao teu encontro ansiosa em Te adorar (2X)",
      "Meu Deus, eu creio e adoro, espero e Te amo",
      "Por aqueles que não Te amam",
      "O Céu se faz presente aqui e olhas para mim",
      "Por que me amas sem igual."
    ]
  },
  {
    "id": "catanduvas-347",
    "name": "Dom Bosco",
    "artist": "Carlos · CD Eliana Ribeiro - Tempo de colheita",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=404",
    "letra_url": "",
    "content": [
      "Viveu, trabalhou, sofreu, se alegrou<br>Não perdeu tempo e com a vida evangelizou<br>Viveu, trabalhou, sofreu, se alegrou<br>Não perdeu tempo e com a vida evangelizou",
      "Dai-me almas e ficai com o resto<br>O que importa é a juventude santa<br>Dai-me almas e ficai com o resto<br>O que importa é a juventude santa<br>Fiel ao Senhor, Dom Bosco se gastou<br>Não perdeu tempo e com a vida evangelizou",
      "Fiel ao Senhor, Dom Bosco se gastou<br>Não perdeu tempo e com a vida evangelizou"
    ]
  },
  {
    "id": "catanduvas-348",
    "name": "Nada me falta",
    "artist": "Márcio Todeschini · CD Eliana Ribeiro - Tempo de colheita",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=405",
    "letra_url": "",
    "content": [
      "Quando se deixa tudo para a Deus seguir,<br>Não se tem idéia de: onde Ele vai nos levar?<br>A vida passa a ter o hoje e só...<br>O amanhã d’Ele depende, só nos resta confiar.<br>Estar aberto ao novo a cada dia e amar...<br>Amar os que Deus quer ao nosso lado e seguir...",
      "Se Deus é o nosso tudo, nada há de faltar!<br>Ele nos ama e sustenta, nos dá força e alegria.<br>Ah! Nada me falta...<br>Ah! Deus sabe o que é bom pra mim,<br>Ah! Eu abro mão dos meus sonhos.<br>Pra Deus sonhar em mim, preciso me esvaziar!",
      "Ah! Deus sempre cuida de mim...<br>Ah! Ele me ama demais,<br>Ah! Deus sabe do que preciso.<br>Eu sou tão feliz assim... Eu não posso mais voltar atrás..."
    ]
  },
  {
    "id": "catanduvas-349",
    "name": "Meu lugar",
    "artist": "Fábio Roniel e Eliana Ribeiro · CD Eliana Ribeiro - Tempo de colheita",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=406",
    "letra_url": "",
    "content": [
      "É, se do Teu caminho eu me desviei<br>A tua misericórdia eu rejeitei<br>Nesta vida nada me fará feliz<br>Mas, Teu amor é bem maior que o meu pecado<br>Que me resgatou de tudo que é errado<br>Hoje sou feliz vivendo por Ti",
      "Acreditar no céu, ter um rascunho no papel<br>Me faz sonhar com a terra nova<br>Tomar a decisão, olhar além do coração<br>Se abandonar...<br>Andar na escuridão, contar somente com o Espírito de Deus<br>E ser fiel",
      "Me faz tocar o Céu e acreditar que lá é o meu lugar!"
    ]
  },
  {
    "id": "catanduvas-350",
    "name": "Glória",
    "artist": "Fábio Roniel · CD Eliana Ribeiro - Tempo de colheita",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=407",
    "letra_url": "",
    "content": [
      "Glória, Glória<br>Glória, Glória<br>Glória a Deus Pai, criador<br>Glória a Jesus, o Redentor<br>E ao Santo Espírito que santifica<br>Glória!"
    ]
  },
  {
    "id": "catanduvas-351",
    "name": "Olhando pra mim",
    "artist": "Eliana e Fábio · CD Eliana Ribeiro - Tempo de colheita",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=408",
    "letra_url": "",
    "content": [
      "Diante de Deus, lembrei-me de ti<br>Do teu carinho e amor<br>Bondade e calor, gestos tão simples<br>Por nós filhos teus...<br>Mas tua marca, imagem gravada nos corações<br>É teu sorriso que hoje me ensina",
      "Que mesmo na dor preciso sorrir...<br>Olhei para Deus e me recordei<br>Daquelas vezes que fostes me buscar<br>Longe de casa e abandonada<br>Sei me esperavas pra me corrigir<br>Mas logo me amavas pois teu coração",
      "Se enchia de compaixão, e os olhos de lágrimas<br>De ver tua filha... Voltar para ti<br>Ouvindo a Deus, eu entendi<br>Que o teu sorriso era o do Pai<br>Que me esperava<br>Pra me abraçar, senti-me amada!",
      "E hoje eu sei, Que estás diante de Deus Olhando pra mim."
    ]
  },
  {
    "id": "catanduvas-352",
    "name": "Grão de trigo",
    "artist": "Cadu · CD Eliana Ribeiro - Tempo de colheita",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=409",
    "letra_url": "",
    "content": [
      "Quero abraçar a Tua vontade<br>Não se faça o meu querer<br>Mas o que em mim queres fazer<br>Quero abraçar tua cruz, o que me ordenares<br>Mesmo que na dor venha sofrer<br>Se estou em Ti vou renascer",
      "Como um grão de trigo<br>Que caiu no chão<br>Que germina, vira fruto<br>E este fruto se transforma em pão<br>E alimenta, gera vida<br>Ó Senhor, assim eu quero ser",
      "Pois morrendo por Ti sei que eu vou viver"
    ]
  },
  {
    "id": "catanduvas-353",
    "name": "Brisa Suave",
    "artist": "Ziza Fernandes - CD Meu Tudo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=411",
    "letra_url": "",
    "content": [
      "Vem oh Espírito Santo<br>Brisa Suave<br>Refaz meu viver<br>Vem oh Espírito Santo<br>Brisa Suave<br>Refaz meu viver",
      "Vem derrama paz no cansaço<br>Que haja santidade em cada passo<br>Pois só com reta intenção<br>Verei o teu coração<br>Vem oh Espírito Santo...",
      "Vem e muda o meu coração<br>Quero ver meu tudo em tuas mãos<br>Quero depender só de ti<br>Tu és o princípio e o fim"
    ]
  },
  {
    "id": "catanduvas-355",
    "name": "Santo",
    "artist": "Toca de Assis",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=413",
    "letra_url": "",
    "content": [
      "Santo, Santo, Santo, Santo, Santo, é Jeesus<br>Santo, Santo, Santo, Santo, Santo, é...",
      "Bendito é o Deus de Israel<br>Bendito é aquele que vem<br>Hosana ao nome de Jesus<br>Hosana nas altu.......ras, Hosana<br>Hosana, Hosana, Hosana, Hosana, Hosana nas al.......turas<br>Hosana, Hosana, Hosana, Hosana, Hosana",
      "Santo, Santo, Santo,....<br>Céus e terras hão de proclamar<br>A força Gloria em gerações<br>Hosana ao nome de Jesus",
      "Hosana nas altu.......ras, Hosana<br>Hosana, Hosana, Hosana, Hosana, Hosana nas al.......turas<br>Hosana, Hosana, Hosana, Hosana, Hosana al.......turas"
    ]
  },
  {
    "id": "catanduvas-356",
    "name": "Pão dos anjos",
    "artist": "Toca de Assis",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=414",
    "letra_url": "",
    "content": [
      "Não Ficou só, à fria terra<br>Não ficou seco o duro deserto<br>Para matar nossa sede de amor<br>Nos deste o alimento verdadeiro",
      "Louvores sejam dados à ti Jesus<br>Glórias ao teu nome Jesus, Pão dos anjos, pão do céu<br>Deus vivo trazido pela mão dos homens (2x)",
      "Quem vem a mim não terá fome<br>Quem vem a mim não terá mais sede (Diz o Senhor)<br>Pois o alimento que eu vos darei<br>Será o meu corpo e o meu sangue"
    ]
  },
  {
    "id": "catanduvas-357",
    "name": "Eu te adoro",
    "artist": "Toca de Assis",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=415",
    "letra_url": "",
    "content": [
      "Quando olho tua santidade<br>Quando venho ao teu altar Senhor<br>Tua luz invade dissipando, a sombr a em mim<br>Que alegria é contemplar tua Glória<br>E exaltar o teu imenso amor<br>Teu poder me invade transformando todo o meu ser",
      "E Eu te adoro, eu te adoro,<br>Pra sempre te adorarei<br>E Eu te adoro, eu te adoro,<br>Pra sempre te adorarei",
      "Que alegria é contemplar tua Glória<br>E exaltar o teu imenso amor<br>Teu poder me invade transformando todo o meu ser"
    ]
  },
  {
    "id": "catanduvas-358",
    "name": "Sacramento da Comunhão",
    "artist": "Nelsinho Correa / Dalvimar Gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=417",
    "letra_url": "",
    "content": [
      "Senhor quando te vejo no sacramento da comunhão<br>Sinto o céu se abrir e uma luz a me atingir<br>Esfriando minha cabeça esquentando meu coração<br>Senhor Graças e Louvores sejam dadas a todo momento<br>Quero te louvar na dor, na alegria e no sofrimento<br>E se em meio a tribulação eu me esquecer de ti",
      "Ilumina minhas trevas com tua luz<br>Jesus fonte de misericórdia que jorra no templo<br>Jesus o filho da Rainha<br>Jesu......us, rosto divino do homem<br>Jesus, rosto humano de Deus<br>Chego muitas vezes em tua casa homeu Senhor",
      "Triste abatido precisando de amor<br>Mas depois da comunhão, tua casa é meu coração<br>Então sinto o céu dentro de mim<br>Não comungo porque mereço, isso eu sei oh meu Senhor<br>Comungo pois preciso de ti<br>Quando faltei a missa eu fugia de mim e de ti",
      "Mas agora eu voltei por favor me aceita"
    ]
  },
  {
    "id": "catanduvas-359",
    "name": "Emoção no coração",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=418",
    "letra_url": "",
    "content": [
      "Ao sentir a cabeça rodar<br>O seu corpo mole o coração palpitar<br>Ao sentir as suas mãos tremerem<br>Suas pernas bambas ao ver um irmão",
      "Dê-lhe um sorriso acene com a mão<br>Dê-lhe uma piscada solte a emoção<br>Dê-lhe a paz de Cristo de um abração<br>Ore junto com ele e sele a comunhão"
    ]
  },
  {
    "id": "catanduvas-360",
    "name": "Majestosa Eucaristia",
    "artist": "Dalvimar Gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=420",
    "letra_url": "",
    "content": [
      "Ao abrir meus olhos no altar<br>Vi o Cálice Sagrado com o sangue de Jesus<br>E de dentro desse mesmo Cálice subia<br>Magestosa A Eucaristia<br>Em tua presença eu me sinto<br>Um mendigo sentado à mesa de um Rei",
      "E sem Ter como pagar tamanha refeição<br>Só posso dar-te eterna gratidão",
      "O cálice e a hóstia eram um<br>Meu desejo também era com eles ser um<br>Ser um só coração meu Senhor<br>O mesmo sangue nas veias Senhor",
      "2°vez ( Tua carne em minha carne Senhor<br>( O teu Sangue em meu sangue Senhor)<br>E Estando unido a Ti, esquecer-me de mim<br>Concedei que eu fique eternamente assim."
    ]
  },
  {
    "id": "catanduvas-361",
    "name": "Amigo Irmão",
    "artist": "Michel W.Smith e Debora · Versão: Dalvimar Gallo",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=421",
    "letra_url": "",
    "content": [
      "Colhendo os sonhos que Deus plantou<br>No solo fértil do seu coração<br>Vejo dor mas também vejo esperanças<br>Que o Senhor depositou em suas mãos",
      "Eu sempre estarei ao lado seu<br>Mesmo longe acredite, sou eu!<br>Corações que o Senhor Deus escolheu<br>Para serem eternamente irmãos",
      "Os amigos são pra sempre quando vivem como irmãos<br>Quando deixam que o Senhor seja o Deus dessa união<br>Essa vida só não basta para o mundo compreender<br>Que o amor que Deus nos dá nos faz irmãos",
      "Com a fé e o amor que Deus lhe deu<br>Fluirá no seu viver uma geração<br>E cantaremos juntos tudo o que você viveu<br>Porque Deus nos fez irmãos"
    ]
  },
  {
    "id": "catanduvas-364",
    "name": "Neste nome há poder",
    "artist": "Cleidimar Moreira",
    "youtube_url": "https://www.youtube.com/watch?v=EDB2q51gUFE",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=425",
    "letra_url": "",
    "content": [
      "Jesus, neste nome há poder Jesus , neste nome há poder<br>O seu nome é poderoso, Sua glória em toda a terra<br>Há poder no nome de Jesus (2x)",
      "O impossível Ele pode realizar O impossível Ele pode realizar<br>O impossível, sim o impossível O impossível a mim Ele pode realizar<br>O impossível Ele pode realizar O impossível Ele pode realizar<br>O impossível, sim o impossível O impossível a mim Ele pode realizar",
      "J e s u s, J e s u s, J e s u s, J e s u s."
    ]
  },
  {
    "id": "catanduvas-365",
    "name": "O Amor de Deus",
    "artist": "Cleidimar Moreira",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=426",
    "letra_url": "",
    "content": [
      "O amor de Deus, o amor de Deus, o amor de Deus supera tudo<br>O amor de Deus, o amor de Deus o amor de Deus supera tudo",
      "Mesmo diante dos problemas / Se a dor te faz desanimar<br>Saiba, caminhar com Ele vale a pena / O amor de Deus tudo vai superar",
      "O amor de Deus...",
      "E se vierem tempestades / O mundo parecer-te desabar<br>Tem coragem, força e paciência / O amor de Deus tudo vai superar",
      "Tudo supera, tudo supera / O amor de Deus tudo vai superar<br>Tudo supera, tudo supera / O amor de Deus tudo vai superar",
      "Se te sentires no abandono / Com os que te amam não estás<br>O Pai não te abandona, está contigo / O amor de Deus tudo vai superar",
      "O amor de Deus, o amor de Deus, o amor de Deus supera tudo<br>O amor de Deus, o amor de Deus o amor de Deus supera tudo"
    ]
  },
  {
    "id": "catanduvas-366",
    "name": "Santo",
    "artist": "Cleidimar Moreira",
    "youtube_url": "https://www.youtube.com/watch?v=WJ4OVZ9q_28",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=427",
    "letra_url": "",
    "content": [
      "Santo, Santo, Santo é o Senhor, / Deus do universo<br>Santo, Santo, Santo é o Senhor, / Deus do universo",
      "Os Céus e a Terra / Proclamam a Vossa glória<br>Hosana nas alturas, / Hosana nas alturas!",
      "Santo, Santo..<br>Bendito o que vem / Em nome do Senhor<br>Hosana nas alturas, / Hosana nas alturas! (bis)",
      "Santo, Santo, Santo é o Senhor, / Deus do universo<br>Santo, Santo, Santo é o Senhor, / Deus do universo",
      "Tu és Santo, Tu és Santo / Tu és Santo, Senhor! (4x)",
      "Os Céus e a Terra / Proclamam a Vossa glória<br>Hosana nas alturas, / Hosana nas alturas!<br>Bendito o que vem / Em nome do Senhor<br>Hosana nas alturas, / Hosana nas alturas!"
    ]
  },
  {
    "id": "catanduvas-367",
    "name": "A Volta",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=-obgs8wHdbk",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=428",
    "letra_url": "",
    "content": [
      "Andei por onde não podia andar<br>E vi o que eu não queria ver<br>Desprezei o bem que aprendi<br>Não lembrei o que senti<br>Quando Cristo segurou em minhas mãos<br>A tristeza foi o prêmio pela fuga",
      "Da vitória reservada para mim<br>Hoje sei o que sofri, por amor me arrependi<br>E dando graças volto os olhos para o Pai!",
      "Te amo, me amas, te louvo, me curas<br>Te chamo, me escutas, me entrego, me acolhes<br>Te amo, me amas, te louvo, me curas<br>Te chamo, me escutas, me entrego, me acolhes"
    ]
  },
  {
    "id": "catanduvas-368",
    "name": "Tudo é do Pai",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=IWi2XK82pqA",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=429",
    "letra_url": "",
    "content": [
      "Eu pensei que podia viver por mim mesmo<br>Eu pensei que as coisas do mundo não iriam me derrubar<br>O orgulho tomou conta do meu ser<br>E o pecado devastou o meu viver<br>Fui embora, disse ao Pai: -Dá-me o que é meu!<br>Dá-me a parte que me cabe da herança!",
      "Fui pro mundo, gastei tudo, me restou só o pecado<br>E hoje eu sei que nada é meu Tudo é do Pai.",
      "Tudo é do Pai! Toda honra e toda a Glória,<br>É dele a vitória alcançada em minha vida.<br>Tudo é do Pai! Se sou fraco e pecador, bem mais forte é o meu Senhor<br>Que me cura por Amor<br>Que me cura por Amor!"
    ]
  },
  {
    "id": "catanduvas-369",
    "name": "Digno",
    "artist": "Dom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=430",
    "letra_url": "",
    "content": [
      "Rei dos Reis<br>Cantarei louvores a Ti<br>Cantarei tuas Glórias em mim<br>Em louvor a Teu Santo nome<br>Te celebrarei, ho, Rei<br>Com o meu cantar",
      "Exaltar-ti-ei nomeu falar<br>Consagrarei todo omeu ser",
      "Digno, digno és<br>Toda honra e toda Glória<br>Pois tu és Deus bendito<br>Digno e unico és<br>Toda terra se dobre ao sentir<br>Tua face resplandecente a nos envolver",
      "Com o teu amor"
    ]
  },
  {
    "id": "catanduvas-370",
    "name": "Tua Graça me basta",
    "artist": "Jorge Mongó",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=431",
    "letra_url": "",
    "content": [
      "A Tua graça me basta, Senhor<br>É tudo o que eu preciso Ter<br>O teu amor é o que me conduz<br>Razão maior do meu viver",
      "Contigo seguro eu sei que estou<br>Em tuas mãos eu espero<br>Firma meus passos me mostra Senhor<br>Fazer tua vontade é o o que eu quero",
      "Guia-me, Leva-me, conduza-me por tuas vere....das<br>Guia-me leva-me Senhor"
    ]
  },
  {
    "id": "catanduvas-371",
    "name": "Enche-me Senhor",
    "artist": "Jorge Mongó",
    "youtube_url": "https://www.youtube.com/watch?v=dfxpaKX0fAY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=432",
    "letra_url": "",
    "content": [
      "Enche-me senhor com Teu Espírito<br>E minh’alma reviverá<br>Enche-me senhor com Teu Espírito<br>E minh’alma reviverá",
      "Para te adorar<br>Para te louvar<br>Enche-me Senhor Jesus"
    ]
  },
  {
    "id": "catanduvas-372",
    "name": "Dom de Deus",
    "artist": "Nicodemos Costa",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=434",
    "letra_url": "",
    "content": [
      "Dom de Deus é conhecer amigos, irmãos, que dentro do coração<br>Revolucionam todo o meu viver;<br>Que alegria é você! Que alegria é ter você!",
      "Saber que eu posso contar com você.<br>Me faz mais feliz caminhar com você,<br>Seguindo a Cristo, Verdade e Vida"
    ]
  },
  {
    "id": "catanduvas-373",
    "name": "Vou Te Louvar",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=435",
    "letra_url": "",
    "content": [
      "Vou te louvar e te agradecer<br>Engrandecer Teu nome com meu viver<br>Elevar o meu canto até o céu<br>Declarar ao mundo que tu és Deus<br>Desde a aurora renderei louvor<br>E bendirei até anoitecer",
      "Vou cantar elevar minha voz<br>Enaltecer teu nome, ómeu Senhor",
      "A todo instante quero glorificar<br>A ti Deus vivo que habita em mim<br>Só um amor verdadeiro assim<br>Me fará seguir até o fim",
      "Teu amor me conquistou, resgatou meu coração<br>Não posso mais viver sem ti, meu Deus, és tudo para mim!<br>Vou te louvar e te agradecer..."
    ]
  },
  {
    "id": "catanduvas-374",
    "name": "Um Novo Amor",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=436",
    "letra_url": "",
    "content": [
      "Vem Espírito Santo de Deus<br>Vem fazer obra nova em meu coração<br>Retirar o que é velho em mim<br>Traz Salvação (2x)",
      "Faz jorrar água viva, Senhor, no deserto do meu coração<br>Faz brotar em mei peito um novo amor",
      "Vem com todo poder<br>Vem curar o meu ser<br>Vem dar-me a paz<br>Dá-me de beber<br>Dessa água viva, Senhor"
    ]
  },
  {
    "id": "catanduvas-375",
    "name": "Quem me segurou Foi Deus",
    "artist": "Nelsinho Correa",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=438",
    "letra_url": "",
    "content": [
      "Quem me segurou foi Deus<br>Com seu amor de Pai<br>Quem me segurou foi Deus<br>Quem cuidou de mim<br>Foi Deus com seu amor de Pai<br>Quem me amparou foi Deus",
      "Eu quiz ser fiel<br>E o pecado como um fel<br>Amargurou meu coração<br>Daí eu quiz fugir<br>Da vida desistir Deus não deixou",
      "Quem me segurou foi Deus<br>Com seu amor de Pai<br>Quem me segurou foi Deus<br>Quem me compreendeu foi Deus<br>Quando eu chorei demais<br>Quando se perde alguém parece que se perde a paz",
      "Ele também chorou<br>Quando Lázaro morreu<br>Ele se compadeceu<br>Chora comigo a minha dor<br>Mas ressuscita a alegria e o amor"
    ]
  },
  {
    "id": "catanduvas-376",
    "name": "Adoremos",
    "artist": "Sara Beltrame",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=439",
    "letra_url": "",
    "content": [
      "O meu amor encerra-se em Teu olhar<br>Te imaginar tão lindo em minha frente<br>Viverei eu pra te adorar<br>Deus de tão imensa Glória que eu nem posso imaginar",
      "Adoremos o Adorado<br>Exaltemos o dom do amor<br>Adoremos o Adorado<br>Deus do alto meu encanto e meu Senhor",
      "O meu olhar se perde em Teu amor<br>Te imaginar em meio aquela dor<br>Morrerei eu também pra te adorar<br>Deus que desceu do seu trono para comigo estar"
    ]
  },
  {
    "id": "catanduvas-377",
    "name": "Digno",
    "artist": "Ítali Villar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=440",
    "letra_url": "",
    "content": [
      "Digno de toda Glória, digno de toda honra<br>É o Senhor Jesus que vive e reina está aqui.",
      "É o Senhor Jesus que vive e reina, está aqui",
      "Me rendo aos teus pés<br>Para adorar-Te<br>Me prosto em Teu altar<br>Para exaltar-Te<br>Levanto as minhas mãos<br>Para louvar-Te",
      "Pois em tudo és Senhor"
    ]
  },
  {
    "id": "catanduvas-378",
    "name": "Essa Galera",
    "artist": "Cleidimar Moreira",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=441",
    "letra_url": "",
    "content": [
      "Essa galera que canta agora é cheia de vida<br>Essa galera que canta e ama<br>É descendente do amor de Deus(2x)",
      "Canta, canta, canta a Deus (4x)",
      "Essa galera que louva agora é cheia de vida<br>Essa galera que louva e ama<br>É descendente do amor de Deus(2x)",
      "Louva, louva, louva a Deus (4x)"
    ]
  },
  {
    "id": "catanduvas-379",
    "name": "Reina Senhor",
    "artist": "Cleidimar Moreira",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=442",
    "letra_url": "",
    "content": [
      "Reina Senhor neste Santo lugar<br>Aqui estamos pra ti exaltar<br>O entronizamos neste templo santo<br>Em união para te adorar",
      "Nós exaltamos Senhor, Te exaltamos<br>Te glorificamos Senhor, glorificamos<br>Te bendizemos Senhor<br>E pra sempre cantaremos a Ti,<br>Louvores ó Deus"
    ]
  },
  {
    "id": "catanduvas-380",
    "name": "Deus Tudo Pode",
    "artist": "Ítalo Villar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=443",
    "letra_url": "",
    "content": [
      "Vejo em teu olha pofunda tristeza<br>Onde é que foi parar aquele brilho<br>Se desanimado estás levante a cabeça<br>Deus é tua força Ele vai te levantar<br>Seja qual for o teu problema Ele esta contigo<br>Se precisar de um ombro amigo, Ele é teu consolo",
      "A vitória é reservada àqueles que nEle se apóiam",
      "Deus tudo vê, tudo vê, Deus tudo pode<br>Basta apenas confiar e o mais Ele fará por você",
      "Deus tudo vê, tudo vê, Deus tudo pode<br>Basta apenas confiar e o mais Ele fará por você"
    ]
  },
  {
    "id": "catanduvas-381",
    "name": "Em Tua Presença",
    "artist": "Cleidimar Moreira",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=445",
    "letra_url": "",
    "content": [
      "Eu quero estar em tua presença e contemplar<br>A tua face, meu Senhor e meu Deus<br>Eu quero estar em tua presença e contemplar<br>A tua face, meu Senhor e meu Deus",
      "Eu te exaltarei meu Deus e Rei<br>Cantarei a Ti meu louvor pra sempre<br>Eu te exaltarei meu Deus e Rei<br>Cantarei a Ti meu louvor pra sempre"
    ]
  },
  {
    "id": "catanduvas-382",
    "name": "Eu vou pelo mundo",
    "artist": "Frederico Cruz e Márcio Pacheco",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=446",
    "letra_url": "",
    "content": [
      "Sei que Tu és Deus, que Tu és sim<br>O motivo que me faz cantar somente para Ti<br>Não, eu não quero saber de olhar para trás<br>E ver o que passei longe do Teu amor<br>Quero apenas sorrir e dizer para o mundo<br>Que tenho motivos para ser feliz",
      "Pois vives em mim, pois vives em mim",
      "Eu vou pelo mundo cantando as glórias do Senhor<br>Eu vou pelo mundo cantando as glórias do Senhor<br>Eu canto a glória do Senhor<br>Eu canto a glória do Senhor",
      "Eu já me decidi por te amar<br>Contigo sei que posso caminhar<br>Se sou fraco no pecado<br>Sei que em Ti encontro fortalezas pra lutar"
    ]
  },
  {
    "id": "catanduvas-383",
    "name": "Em todas as línguas",
    "artist": "Frederico Cruz · DOM",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=447",
    "letra_url": "",
    "content": [
      "Se sua vida está fria<br>Não tem nenhum sentido<br>Não há motivação<br>Fique certo que há sempre uma saída<br>Basta olhar a sua volta<br>E contemplar a Criação de Deus, porque...",
      "Deus me ama!<br>Got liebt mich!<br>Dio me ama!<br>God loves me!<br>Não importa o país<br>De onde você veio",
      "Ou a língua que prefere falar<br>O que conta é você sempre pensar<br>E poder dizer comigo outra vez:"
    ]
  },
  {
    "id": "catanduvas-384",
    "name": "Tudo passa",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=448",
    "letra_url": "",
    "content": [
      "Tudo passa, tudo passa, tudo vai passar<br>Só não muda o amor de Deus que é Pai.<br>Nem a morte, nem a dor, nem a solidão<br>Pode superar o amor de Deus por mim oh! oh!",
      "Só Deus não passará<br>Só Deus permanecerá<br>Só Deus<br>Seu amor que vive em mim",
      "Só Deus não passará<br>Só Deus permanecerá<br>Só Deus<br>Ele voltará",
      "Oh! Senhor teu corpo e sangue minha redenção<br>Aliança por toda eternidade<br>Vem agora, oh meu Deus toma meu coração<br>Pois sem ti nada posso realizar ah! ah! ah!"
    ]
  },
  {
    "id": "catanduvas-385",
    "name": "Por entre aclamações",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=449",
    "letra_url": "",
    "content": [
      "Por entre aclamações o Senhor ressuscitou<br>O Senhor ressurgiu ao toque da trombeta. (2x)",
      "Adoremos a Deus, louvores<br>Por entre aclamações, ele virá! (2X)",
      "Por entre aclamações o Senhor se elevou,<br>O Senhor subiu ao toque da trombeta. (2x)",
      "Por entre aclamações o Espírito se derramou<br>O Senhor renova a face da Terra. (2x)",
      "Por entre aclamações o Senhor retornará<br>O Senhor virá ao toque da trombeta<br>Com os anjos, com os santos, com a Virgem Mãe de Deus<br>Renderemos louvores Àquele que venceu."
    ]
  },
  {
    "id": "catanduvas-386",
    "name": "Quero voltar",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=450",
    "letra_url": "",
    "content": [
      "Quantas vezes eu falei como não devia<br>Quantas vezes eu calei quando não podia<br>Quantas vezes eu deixei a mesa vasia<br>Eu nunca imaginei ver meu pai chorar um dia",
      "Quero voltar aos seus braços e encontrar<br>O abraço que eu deixei pra traz (2x)",
      "Quantas vezes eu neguei um beijo quando saía<br>Quantas vezes esqueci de lhes dar esta alegria<br>Quantas vezes não comi do alimento que fazia<br>Quantas vezes reclamei que dinheiro não havia",
      "Eu lembro que em silêncio meu pai era o herói<br>Minha mãe era a primeira a cuidar do que me dói<br>Dei poucos presentes do meu coração<br>Mas quero que este seja para sempre então"
    ]
  },
  {
    "id": "catanduvas-387",
    "name": "Glória! Aleluia!",
    "artist": "Celina Borges",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=451",
    "letra_url": "",
    "content": [
      "Glóri.....a! Alelui...a!<br>Glória! Aleluia!<br>Glória! Alelui....a! (2x)",
      "Este é o dia do Senhor<br>Dia de celebrarmos o amor<br>Reunidos aqui para louvar<br>O Santo nome do Senhor Jesus<br>Glória ao Pai, ao Deus criador, que em Cristo nos reconciliou",
      "Glória ao filho, honra e louvor a Jesus Cristo nosso Senhor<br>Glória ao Espírito Santo de amor, a Ele toda honra, glória e louvor."
    ]
  },
  {
    "id": "catanduvas-388",
    "name": "Bate coração",
    "artist": "Celina Borges",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=452",
    "letra_url": "",
    "content": [
      "Deus está falando comigo<br>É a sua voz, é sua paz que eu sinto<br>Deus está falando comigo<br>Meu coração bate forte por isso<br>E quando o ouço falar, me deixo apaixonar<br>E dentro de mim faz",
      "Tum tum tá, tum tum tá (meu coração vai escutar...)<br>Tum tum tá, tum tum tá (ah! Esse amor é tão lindo...)<br>Tum tum tá, tum tum tá (meu coração quer falar...)<br>Tum tum tá, tum tum tá (feliz e amado eu me sinto...)",
      "Tum tum tá, tum tum tá (esse meu Deus é tão lindo...)<br>Tum tum tá, tum tum tá (eterno, forte e infinito...)<br>Tum tum tá, tum tum tá (é desse amor que eu preciso...)<br>Tum tum tá, tum tum tá (seguro e calmo eu me sinto...)"
    ]
  },
  {
    "id": "catanduvas-390",
    "name": "Jhonny Reggae",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=454",
    "letra_url": "",
    "content": [
      "Vivia minha vida sem saber o que fazer, meu sonho lá no fundo era conhecer Você<br>Fazia rebeldia só pra ser notado, vivia pelos cantos puchando um baseado",
      "Até que decidi deixar tudo de lado<br>A droga o vício o pecado<br>Aceitei a Jesus Cristo sem nenhuma indagação<br>Ele veio em munha vida e mudou meu coração<br>Com muita força e com certeza<br>Ele veio e mudou meu coração",
      "Sou um homen novo pois decobri<br>Que Jesus é um barato meu irmão “ho o o o o o o o ”",
      "Vivia minha vida...",
      "Até que decidi deixar tudo de lado, a droga, o vício, o pecado<br>Aceitei a Jesus Cristo sem nenhuma indagação<br>Ele veio em munha vida e mudou meu coração<br>Com muita força e com certeza, Ele veio e mudou meu coração<br>Sou um homen novo pois decobri, que Jesus é um barato meu irmão<br>Meu nome é Jhonny Reggae e eu canto pra voçê",
      "Minha vida mudou, e mudou pra valer"
    ]
  },
  {
    "id": "catanduvas-391",
    "name": "Em mim não mandará",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=455",
    "letra_url": "",
    "content": [
      "Muitas vezes o inimigo vem te afrontar, querendo distruir sua missão<br>Dizendo que o pecado não é errado, porque ser um servo se pode sem<br>Oferece mil caminhos que são ilusões, uma estrada muito bela e muito irreal<br>Por isso repreenda agora o “fêio” com toda força do seu coração",
      "Em mim não mandará, em mim não mandará Em mim não mandará<br>Fui comprado com o sangue de Jesus lá na cruz<br>Em mim não mandará, em mim não mandará Em mim não mandará",
      "O meu nome está gravado lá nos pés da cruz",
      "Muitas vezes o ele vem te afrontar, querendo distruir sua missão",
      "Dizendo que o pecado não é errado, porque ser um servo se pode sem",
      "Oferece mil caminhos que são ilusões, uma estrada muito bela e muito irreal",
      "Por isso repreenda agora o “fêio” com toda força do teu coração"
    ]
  },
  {
    "id": "catanduvas-392",
    "name": "João Alberto",
    "artist": "Cosme",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=456",
    "letra_url": "",
    "content": [
      "João Alberto era um cara bonitão<br>Sua vaidade era acima o normal<br>O seu cabelo era cabelo era do tipo “gomalina”<br>Batia um vento e do lugar nunca saía<br>As suas roupas eram de griffe do momento<br>Até o perfume que usava era francês",
      "Os seus sapatos não paravam de brilhar<br>E todo dia ele gostava de malhar<br>João Alberto, João Alberto<br>Tome cuidado pois o céu está mais perto (4x)<br>João Alberto adorava paquerar<br>E namorava a Marília Solimar",
      "E tinha um “rolo” com a Maria Izabel<br>E “azarava” a Tereza e a Raquel<br>Ao receber o seu salário ao fim do mês<br>De danceteria e de barzinho era freguês<br>Em coisas fúteis acabava com o dinheiro<br>E dessa vida ele era prisioneiro",
      "João Alberto, João Alberto...<br>Até que um dia ele andando pela rua<br>E deu de cara com conjunto do Senhor<br>E cada dança, cada ritmo e canto<br>Ele sentiu a chama e o toque do amor<br>E percebeu que aquela vida que levava",
      "Eram momentos bons, mas acabavam<br>E a Jesus Cristo João Alberto aceitou<br>E hoje em dia é “mauricinho” do Senhor<br>João Alberto, João Alberto, está feliz",
      "porque o céu está mais perto (4x)"
    ]
  },
  {
    "id": "catanduvas-393",
    "name": "Quero louvar e agradecer",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=458",
    "letra_url": "",
    "content": [
      "Quero louvar e agradecer<br>Porque Você Senhor mostrou-me a vida<br>Agora eu sei o quanto O amo<br>O quanto preciso de você",
      "Seguir seu andar por toda vida<br>Eu quero sentir seu calor seu amor<br>Pulsando em meu ser fazendo em mim maravilhas",
      "Pararapa pararapa pararapa parapa parapa pararapa pararapa parapapa(2x)"
    ]
  },
  {
    "id": "catanduvas-394",
    "name": "Amor de namorado",
    "artist": "Enes Gomes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=460",
    "letra_url": "",
    "content": [
      "Eu te amo, eu te amo<br>E peço a Deus por nosso amor<br>Nossos sonhos e projetos<br>Eu ponho aqui nas mãos do meu Senhor<br>Eu te amo, eu te amo<br>E peço a Deus por nosso amor",
      "Nossas vidas, nossos sonhos<br>Eu ponho aqui nas mãos do meu Senhor",
      "Eu quero viver para sempre ao seu lado<br>Amadurecendo no amor<br>Mas sem esquecer o beijo apaixonado do amor de namorado",
      "Nem sempre a vida é um sonho dourado<br>De paz e de harmonia<br>Mas peço a Deus um amor renovado mais forte a cada dia"
    ]
  },
  {
    "id": "catanduvas-395",
    "name": "Pedi e Recebereis",
    "artist": "Enes gomes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=461",
    "letra_url": "",
    "content": [
      "Pedi e recebereis, assim diz a palavra de Deus<br>Aquele que pede recebe<br>Essa é a promessa de Deus",
      "O Senhor conhece o meu coração<br>E sabe a solidão que estou vivendo<br>Eu estou sofrendo<br>Por isso eu peço alguém<br>Que me ame e que eu ame também<br>E que juntos possamos viver felizes",
      "Na bênção de Deus, Amém."
    ]
  },
  {
    "id": "catanduvas-396",
    "name": "Algo em comum",
    "artist": "Enes Gomes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=462",
    "letra_url": "",
    "content": [
      "Tem algo em comum entre eu e você<br>Olhe nos meus olhos veja<br>Quanto mais eu sei, mais eu quero crer<br>Que Deus tem planos pra mim e você",
      "Que bom perder a hora e não ver o tempo passar<br>Só pra me encontrar contigo<br>Que bom falar de Deus do amor que é todo luz<br>Dois apaixonados por Jesus"
    ]
  },
  {
    "id": "catanduvas-397",
    "name": "Discípulos da Cruz",
    "artist": "Pe. Roberto, Ir. Bernardo · Toca de Assis",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=463",
    "letra_url": "",
    "content": [
      "“Se quiseres chegar a possuir Cristo<br>jamais o busque sem a cruz”<br>São João da Cruz",
      "Para seguir Jesus não nos basta ser pecadores<br>É preciso saber morrer<br>Seguir Jesus é saber sofrer<br>Seguir Jesus é saber morrer<br>Jesus soube morrer, entregando-se nas mãos dos homens<br>Todos os seus milagres, e prodígios visavam o caminho da Cruz o caminho da Cruz",
      "Não quero outra coisa, a não ser tua Cruz<br>Que já é uma linda coisa e a mim me satisfaz porque...<br>Por ela eu me uno a Ti<br>Jesus o caminho da Cruz não é para os grandes<br>Mas é preciso ser criança pra enxergar o caminho, o caminho da Cruz"
    ]
  },
  {
    "id": "catanduvas-398",
    "name": "Teu Tudo",
    "artist": "Ir. Bernardo · Toca de Assis",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=464",
    "letra_url": "",
    "content": [
      "“Jesus pede de nós somente...Tudo,<br>quem perder sua vida por causa<br>d’Ele vai ganhá-la”",
      "Não vejo teus passos, mas eu vejo a direção<br>Por um caminho de pedras eu vou, mas guiado por tua mão<br>Se o caminho é escuro e eu não<br>Mais consigo enxergar a tua luz<br>Não me amedronto pois eu sei<br>Mesmo que eu não veja estás aqui",
      "Pra você ser feliz não basta jogar<br>Tem que arriscar teu tudo<br>Nesse jogo de amor não existe perdedor<br>Com Deus eu sei que sou um vencedor"
    ]
  },
  {
    "id": "catanduvas-399",
    "name": "Sublime Silêncio",
    "artist": "Toca de Assis",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=465",
    "letra_url": "",
    "content": [
      "Do teu majestoso silêncio estás a me olhar<br>Nada mais preciso nem anseio<br>Em Ti, Senhor a minha liberdade<br>Minhas asas são teu braços abertos na Cruz<br>Quando entras em mim todo meu ser<br>Se ilumina, e o meu nada se faz tudo pelo fogo do teu amor",
      "Preciso destes momentos sublimes<br>Entre tu senhor e eu grão de pó<br>Leva-me com teu olhar aonde tu moras amado<br>E sacia a angústia e a saudade<br>De minh’alma pra sempre"
    ]
  },
  {
    "id": "catanduvas-400",
    "name": "Tudo de bom pra você",
    "artist": "Enes Gomes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=466",
    "letra_url": "",
    "content": [
      "Eu entendo tão pouco de amor<br>Mas te amo com tudo que eu sei e sou<br>Eu entendo tão pouco de paixão<br>Mas não sou mais o dono do meu coração",
      "Você me enche de vontade de viver<br>E eu desejo tudo de bom pra você<br>Eu quero ser melhor pra te conquistar",
      "Pra te dar mil motivos de se apaixonar por mim",
      "Você me enche de vontade de viver",
      "E eu desejo tudo de bom pra você",
      "E o meu sonho é ouvir você me dizer eu amo você",
      "Eu entendo tão pouco de felicidade<br>Mas me sinto nas nuvens com você, que saudade<br>Eu entendo tão pouco de sofrer<br>Mas eu sofro só de pensar em ti perder"
    ]
  },
  {
    "id": "catanduvas-401",
    "name": "Olhos nos Olhos",
    "artist": "Enes gomes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=467",
    "letra_url": "",
    "content": [
      "Olhos nos olhos cruzam-se os sonhos<br>Temos muito que sonhar<br>Vejo em seus olhos sonhos e planos<br>Vamos juntos realizar<br>Quero te dar todo apoio quando você precisar<br>Quero te dar o carinho, o aconchego de amar",
      "Quero ser teu companheiro, na Alegria e na dor",
      "Deus é a nossa certeza não faltará o amor<br>Deus é a nossa certeza não faltará o amor",
      "Olhos nos olhos ...",
      "Quando bater a tristeza, quero ser tua alegria<br>Deus nos ajude a vencer, recomeçar todo dia<br>Se acontecer um momento, a gente se distrair<br>Deus é a nossa certeza o amor não vai desistir",
      "Deus é a nossa certeza o amor não vai desistir"
    ]
  },
  {
    "id": "catanduvas-402",
    "name": "Arrasta-nos",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=469",
    "letra_url": "",
    "content": [
      "Escolheste-nos Senhor<br>Nós tão fracos, nós tão lentos<br>Mas quiseste-nos assim<br>Quiseste-nos pra ti<br>Somos gratos ó Jesus<br>Por amor tão perfeito",
      "Mesmo nas quedas tu estavas<br>De novo a nos erguer",
      "E a cada passo recordamos<br>Tudo que fizeste em nós<br>Tu nos amaste sem merecermos<br>Estendeste a tua mão<br>Queremos correr<br>Ao teu encontro",
      "Arrasta-nos Senhor<br>Inflama-nos de amor"
    ]
  },
  {
    "id": "catanduvas-403",
    "name": "Presença Divina",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=470",
    "letra_url": "",
    "content": [
      "Sinto Sua presença invadindo este lugar,<br>Sinto meu coração palpitando sem parar.<br>Sinto Sua presença transformando este lugar.<br>Sinto meus pés vibrando: que vontade de dançar.",
      "E eu danço, danço, danço pois com Cristo agora estou.<br>E eu danço, danço, danço celebrando Seu amor"
    ]
  },
  {
    "id": "catanduvas-404",
    "name": "Como Tu, Maria",
    "artist": "Izaías Luciano · CD Novo Ardor",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=471",
    "letra_url": "",
    "content": [
      "A minh’alma glorifica o Senhor... A minh’alma glorifica o Senhor...<br>A tua disposição vem nos ensinar<br>Que é preciso dizer sim a Deus, saber amar.<br>Como tu, Maria, eu também quero estar disponível, quero te imitar.<br>Como tu, Maria, em louvor e em plena alegria quero ir aonde Deus mandar.",
      "A minh’alma glorifica o Senhor, exulta de alegria por Seu imenso amor.<br>Como em ti, ó Mãe, em nós fez maravilhas o Senhor<br>E Seu amor nos leva a ir aonde Ele nos mandar.<br>Aonde Ele nos mandar..."
    ]
  },
  {
    "id": "catanduvas-405",
    "name": "Resplandeceu",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=472",
    "letra_url": "",
    "content": [
      "A.....le.........luia, A.....le.........luia,<br>A.....le.........luia, A.....le.........luia",
      "A.....le.........luia, A.....le.........luia,<br>A.....le.........luia, A.....le.........luia<br>O que vimos e ouvimos<br>Com nossas mãos tocamos<br>O Verbo da vida<br>A verdadeira luz",
      "Resplandeceu entre nós<br>E dá vida eterna a quem ouve e crê em sua voz"
    ]
  },
  {
    "id": "catanduvas-406",
    "name": "Felicidade Eterna",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=473",
    "letra_url": "",
    "content": [
      "És consolo e defensor, amável hospede da alma<br>Alívio incomparável ,descanso no trabalho<br>Brisa no calor ardente, consolo na aflição",
      "Ó ó ó vem Espírito Santo, manda do céu um raio de tua luz<br>Ó ó ó vem Pai dos pobres, vem doador de graça divina e de luz<br>Ó ditosa luz divina, teu fiéis vem e ilumina<br>Sem ti não pode haver, inocência ou bem no homem<br>Vem livrar-nos do pecado, vem curar nossas feridas",
      "Ó ó ó vem...<br>Vem vencer a aridez<br>Nossa apatia e rigidez, guarda-nos no bom caminho<br>Dá teus dons aos que confiam , e como prêmio da virtude<br>Dá-lhes a felicidade eterna"
    ]
  },
  {
    "id": "catanduvas-407",
    "name": "Glória a Deus nas alturas",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=474",
    "letra_url": "",
    "content": [
      "Glória, glória a Deus nas alturas<br>Ô Ô, glória e a nós a sua paz<br>Glória, glória a Deus nas alturas<br>Ô Ô, glória e a nós a sua paz",
      "Senhor Deus Rei dos céus Deus Pai onipotente<br>Vos louvamos bendizemos adoramos nós vos glorificamos<br>E nós vos damos graças, em Vossa Glória...",
      "Jesus Cristo Senhor Deus, Filho único do Pai,<br>Cordeiro de Deus que tirais o pecado do mundo, tende piedade<br>Vós que estais a direita do Pai, tende piedade<br>Vós que tirais o pecado do mundo, tende piedade<br>Acolhei a nossa súplica, em Vossa Glória...",
      "Só Vós sois o Santo Senhor, o Altíssimo, só Vós<br>Jesus Cristo, Com o Espírito e o Pai, em Vossa Glória... (REFRÂO)"
    ]
  },
  {
    "id": "catanduvas-408",
    "name": "Perdoai-me",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=475",
    "letra_url": "",
    "content": [
      "Senhor, eu pequei<br>Pratiquei o que é mau<br>Tem piedade perdoai-nos<br>Por misericó..........rdia",
      "Cristo, eu pequei<br>Pratiquei o que é mau<br>Tem piedade perdoai-nos<br>Por misericó............rdia",
      "Senhor, eu pequei<br>Pratiquei o que é mau<br>Tem piedade perdoai-nos<br>Por misericó............rdia"
    ]
  },
  {
    "id": "catanduvas-409",
    "name": "Bênção de Paz",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=476",
    "letra_url": "",
    "content": [
      "Deus te abençoe e te guarde<br>Resplande.............ça so......bre ti<br>Mostre a Sua face e te dê a paz<br>Enfim, Jesus",
      "O Shalom do Pai entre nós<br>O Shalom do Pai para nós<br>O Shalom do Pai entre nós<br>O Shalom do Pai para nós"
    ]
  },
  {
    "id": "catanduvas-410",
    "name": "Santo é o Senhor",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=478",
    "letra_url": "",
    "content": [
      "San.........to, San.....to, Santo é o Senhor<br>San.......to, San......to, Santo é o Senhor<br>Céus e terra proclamam vossa glória<br>Hosana nas alturas",
      "San.........to, San.....to, Santo é o Senhor<br>San.......to, San......to, Santo é o Senhor<br>Bendito o que vem em nome do Senhor<br>Hosana nas alturas",
      "San.........to, San.....to, Santo é o Senhor<br>San.......to, San......to, Santo é o Senhor"
    ]
  },
  {
    "id": "catanduvas-411",
    "name": "Saudade",
    "artist": "Diac. Nelsinho Corrêa",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=479",
    "letra_url": "",
    "content": [
      "Só se tem saudade do que é bom<br>E se chorei de saudade não foi por fraqueza<br>Foi porque eu amei<br>E se eu amei quem vai me condenar?<br>E se eu chorei quem vai me criticar?",
      "Só quem não amou, quem não chorou<br>Quem se esqueceu que é um ser humano<br>Quem não viveu, quem não sofreu<br>Quem já morreu e se esqueceu de deitar"
    ]
  },
  {
    "id": "catanduvas-412",
    "name": "O milagre desta Comunhão",
    "artist": "Walmir Alencar/Gilberto Monteiro",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=480",
    "letra_url": "",
    "content": [
      "Quanto amor existe neste altar!<br>Tanta vida para celebrar<br>Gente que aqui se uniu, pôs as mãos e o coração<br>E em cada detalhe veio preparar<br>Flores para enfeitar, velas para iluminar<br>Tudo enfim pra celebrar",
      "O amor maior chegou assim<br>Se fez servo para o outro<br>Deu sentido ao nosso encontro<br>Nossa União, o vinho e o pão:<br>Eis o milagre desta comunhão<br>Quanta harmonia neste altar!",
      "Tanta vida para celebrar<br>Gente que aqui chegou, o seu tempo dedicou<br>E em cada ensaio veio preparar<br>Instrumentos pra tocar, vozes para entoar<br>Tudo enfim pra celebrar<br>Quanta história existe neste altar!",
      "Tanta vida para celebrar<br>Homem que se consagrou, sacerdote se tornou<br>E em cada momento traz o céu a nós<br>Desde jovem decidiu ao Senhor se abandonar<br>Tudo enfim pra celebrar"
    ]
  },
  {
    "id": "catanduvas-413",
    "name": "O amor precisa ser amado",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=481",
    "letra_url": "",
    "content": [
      "O amor não é amado nos becos e nas ruas<br>O amor se encontra enfermo no leito de um hospital<br>Não é visitado nos asilos, vive num presídio encarcerado<br>O amor tem fome e sede de amor<br>O amor precisa ser amado",
      "Renascerá a nova humanidade!<br>Desperta e vê! É tempo de entender!<br>Proeza maior não foi pisar na lua<br>Nem grandes feitos nem poder algum<br>Maior é quem descobre amor em cada um<br>Renascerá a nova humanidade!",
      "Desperta e vê! Prepara-te pra acolher!<br>O amor maior que voltará em Glória<br>Ama e espera e então verás<br>O amor será o artista dessa história<br>O amor não é amado nos pobres e andarilhos<br>O amor quer um trabalho para alimentar os seus",
      "Sonha em ter um dia um dia um simples teto, sofre pra encontrar os seus direitos<br>O amor tem fome e sede de amor<br>O amor precisa ser amado"
    ]
  },
  {
    "id": "catanduvas-414",
    "name": "Onde está o teu irmão",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=482",
    "letra_url": "",
    "content": [
      "Onde estará aquele que eu concebi<br>Confiei aos cuidados teus e agora não está aqui<br>Onde andará o que um dia se descuidou<br>Acaso os erros que cometeu são maiores que os teus<br>Onde se esconde aquele que foi difamado<br>Não pudes te limpar ao menos seu nome",
      "Olha sou eu, se ele sofre sou eu<br>Falam de mim pois seu rosto é o meu<br>Como receberás o sol noutro dia?<br>A luz te lembrará o semblante dele<br>Em cada manhã vê..rás sua imagem<br>Até que consoles o meu coração",
      "Onde está o teu irmão?<br>Como estará aquele que adoeceu?<br>Quando a enfermidade chegou, teu compromisso acabou?<br>Como andará o que era de tua casa?<br>Novamente responderás: “Acaso sou eu o seu guarda?”<br>Braços fortes te dei pra levanta-lo",
      "Meu amor eu te dei pra aliviar a dor<br>Que ele enfrentou por querer e não ser fiel<br>Mas, igual a ti, ele espera o céu"
    ]
  },
  {
    "id": "catanduvas-415",
    "name": "Confiança",
    "artist": "Rodrigo Pires",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=483",
    "letra_url": "",
    "content": [
      "Em teu coração, um abrigo sei que posso encontrar<br>Como amigo acolhe o outro em seu lar, nem precisa chamar<br>Pequeno sou, mas em Deus a força podemos ter<br>Como a água rega e faz crescer, amadure...cer<br>Assim eu quero ser se um dia faltar alento em teu viver",
      "Agora eu posso ver a presença de Deus refletida em teu olhar<br>Contigo aprendi que um amigo fiel é preciso conquistar<br>Com o tempo verás que a nossa amizade bem mais forte será",
      "Em meu coração um, um abrigo poderás encontrar<br>Como amigo te acolho em meu lar<br>Nem precisa chamar",
      "Deus é bom, nos ensina seu amor semear<br>Confiança é algo pra cultivar, mas é ele quem dá<br>Ele nos faz crescer, amigos e irmãos na mesma direção"
    ]
  },
  {
    "id": "catanduvas-416",
    "name": "Bom e agradável",
    "artist": "Walmir Alencar / Rodrigo Pires",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=484",
    "letra_url": "",
    "content": [
      "Abre um sorriso<br>Porque o Senhor contigo está<br>Tudo o que era velho ficou para trás<br>Deixa Deus te alcançar e te contagiar<br>Com a verdadeira paz que o mundo não dá",
      "Alegra-te e sai do teu lugar<br>Olha quantos irmãos Deus te dá<br>Prepara o abraço e ao seu encontro vai<br>Porque bom e agradável será",
      "Se alegrou o senhor ao ver-nos reunidos na paz<br>Em sua bondade ordenou que nos amemos cada vez mais"
    ]
  },
  {
    "id": "catanduvas-417",
    "name": "Forte presença",
    "artist": "Jorge Mongó",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=485",
    "letra_url": "",
    "content": [
      "Nada é maior que a tua presença<br>Nada é melhor que sentir teu amor",
      "Forte presença em meu ser, toque suave<br>Jesus to.......... cou em mim",
      "Forte presença em meu ser, toque suave<br>Jesus to.......... cou em mim"
    ]
  },
  {
    "id": "catanduvas-418",
    "name": "A Promessa",
    "artist": "Walmir Alencar / Maryhelen",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=487",
    "letra_url": "",
    "content": [
      "Se de perto ou longe alguém souber, a promessa é para quem quiser<br>Se a vida ele prometeu, certamente ele cumprirá<br>Essa força que jorrando vem, só em Cristo todo mundo tem<br>Esteja onde estiver, a promessa é para quem quiser",
      "Pra que ficar parado, ver e deixar a graça passar<br>Se o Deus ressuscitado, a vida nova hoje te dá",
      "Vem louvar á Deus, vem louvar como eu<br>Vem louvar aquele que venceu<br>Vem louvar á Deus",
      "Quem seria capaz de sua vida entregar na cruz<br>E a morte vencer, Quem ao mundo trouxe a luz",
      "Só Jesus!"
    ]
  },
  {
    "id": "catanduvas-419",
    "name": "Tudo por Jesus, Nada sem Maria",
    "artist": "Nelsinho Correa",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=488",
    "letra_url": "",
    "content": [
      "Tudo por Jesus, nada sem Maria<br>Se viver com o Pai é bom, com Pai e mãe que maravilha<br>Se viver com o Pai é bom, com Pai e mãe que maravilha<br>Canto a Glória do seu nome, canto a todos seu amor<br>Jesus Cristo é vida nova, dou a Ele meu louvor<br>Tudo que hoje eu tenho, devo ao Senhor Jesus",
      "E foi o Sim de Maria, que me trouxe essa luz",
      "Mas que honra é ter a visita, da mãe do meu Senhor<br>Conduzida pelo Espírito Santo, Izabel assim falou<br>Mas que honra é ter uma Mãe, eu também quero falar<br>Com uma Mãe maravilhosa como Ela, órfão eu não vou ficar",
      "A alegria toma conta, de todos os nossos irmãos<br>A coisa mais importante, é o amor e união<br>Todos dançam com amor, todos dançam com alegria<br>Façam tudo por Jesus, Nada façam sem Maria"
    ]
  },
  {
    "id": "catanduvas-420",
    "name": "Vinde ó irmãos adorar",
    "artist": "DR",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=489",
    "letra_url": "",
    "content": [
      "Bem-vindos à mesa do Pai,<br>Onde o Filho se faz fraternal refeição<br>É Cristo a forte comida, o Pão que dá vida com amor-comunhão.",
      "Vinde ó irmãos adorar,Vinde adorar o Senhor<br>A eucaristia nos faz Igreja, Comunidade de amor",
      "Partimos o único pão, no altar refeição, ó mistério de amor<br>Nós somos sinais de unidade na fé, na verdade<br>Convosco ó Senhor.",
      "No longo caminho que temos<br>O pão que comemos nos sustentará.<br>É Cristo o pão repartido, que o povo sofrido vem alimentar.",
      "Há gente morrendo de fome, sofrendo e sem nome<br>Sem terra e sem lar. Não é a vontade de Deus<br>Pois Jesus Filho seu quis por nós se doar.",
      "5. Queremos servir a Igreja, na plena certeza de nossa missão<br>Vivendo na Eucaristia, o pão da alegria e da libertação"
    ]
  },
  {
    "id": "catanduvas-421",
    "name": "Bom Pastor",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=490",
    "letra_url": "",
    "content": [
      "Sei que é misericórdia teu amor por mim<br>Porque sou tão fraco para, então, seguir",
      "Não, não tenho nada em minhas mãos<br>Como um cego nas estrada, nada de valor para te dar.",
      "Me leva em teus braços, meu Bom Pastor<br>Foi o meu cansaço que te atraiu a mim<br>Tantas feridas, tantas fraquezas<br>Que me levam a depender do teu amor.",
      "Não, não tenho nada..."
    ]
  },
  {
    "id": "catanduvas-422",
    "name": "Na Tua Presença",
    "artist": "Shalom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=491",
    "letra_url": "",
    "content": [
      "Vou morar no teu santuário<br>E sobre o teu olhar poderei enfim repousar!<br>Quero estar em tua presença<br>Abrir meu coração e em ti poder me encontrar!",
      "Te damos graças por ti mesmo, por tudo que somos e o que temos<br>Nos prostamos para te adorar!<br>Tu és meu Deus e meu amigo, quero estar sempre contigo<br>Nos teus braços deixo me amar!",
      "Te damos graças por ti mesmo, por tudo que somos e o que temos<br>Nos prostamos para te adorar!<br>Tu és meu Deus e meu amigo, quero estar sempre contigo<br>Nos teus braços deixo me amar!"
    ]
  },
  {
    "id": "catanduvas-423",
    "name": "Te Amo e Te Amarei",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=492",
    "letra_url": "",
    "content": [
      "Teus pais serão meus pais, meus pais serão teus pais",
      "Teu lar será meu lar, teus sonhos hão de ser também os meus",
      "Teus áis serão meus áis, e cada dia mais",
      "Na dor e na alegria seremos este par apaixonado",
      "Se foi amor o que nos fez olhar na mesma direção",
      "Se foi amor o que nos fez tomar a mesma decisão",
      "Se foi amor que fale o coração, e nunca mais se canse de falar",
      "Te amo e te amarei (3x)"
    ]
  },
  {
    "id": "catanduvas-424",
    "name": "Autor da fé",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=493",
    "letra_url": "",
    "content": [
      "Deus está aqui neste momento, sua presença é real em meu viver<br>Entregue sua vida, seus problemas, fale com Deus, Ele vai ajudar você. oh, oh, oh",
      "Deus lhe trouxe aqui, para aliviar os seus sofimentos oh, oh, oh<br>É Ele o autor da fé, do princípio ao fim<br>E de todos os seus tormentos oh, oh, oh",
      "E ainda se vier noites traiçoeiras se a cruz pesada for, Cristo estará contigo<br>o mundo pode até fazer você chorar mas Deus lhe quer sorrindo oh, oh, oh,",
      "Seja qual for o sue problema, fale com Deus Ele vai ajudar você<br>Após a dor vem a alegria, Deus é amor, não te deixará sofrer oh, oh, oh",
      "Deus lhe trouxe aqui ..."
    ]
  },
  {
    "id": "catanduvas-425",
    "name": "Êxtase",
    "artist": "Guilherme Arantes",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=494",
    "letra_url": "",
    "content": [
      "Eu ja sonhava te amar desse jeito, hoje nasceu novo sol no meu peito<br>Quero acordar te sentindo ao meu lado, viver o êxtase de ser amado",
      "Espero que a música que eu canto agora possa expressar o meu súbito amor",
      "Com sua ajuda tranqüila e serena vou aprendendo que amar vale a pena<br>Que essa amizade é tão gratificante, que esse diálogo é muito importante",
      "Espero que a música que eu canto agora possa expressar o meu grande amor",
      "Eu ja sonhava te amar desse jeito........."
    ]
  },
  {
    "id": "catanduvas-426",
    "name": "De lá do interior",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=495",
    "letra_url": "",
    "content": [
      "Eu vim de lá do interior<br>Aonde a religião ainda é importante<br>Lá se alguém passa em frente da matriz",
      "Se benze e pensa em Deus<br>E não sente vergonha de ter fé",
      "Eu vim de lá do interior<br>E sei que a religião<br>Já não influi mais tanto nas pessoas",
      "Sei que a televisão o rádio e o jornal<br>Convencem mais cabeças<br>Do que o padre lá no altar",
      "Mas deixa eu lhe dizer<br>Que eu ainda creio e quero crer<br>Que sem religião não sei viver<br>Não sei viver, não sei viver"
    ]
  },
  {
    "id": "catanduvas-427",
    "name": "Cura-me Senhor Jesus!",
    "artist": "Dalvimar Gallo",
    "youtube_url": "https://www.youtube.com/watch?v=3VUw1gSWxZI",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=496",
    "letra_url": "",
    "content": [
      "Senhor, estou nesse momento aqui,<br>Por tuas chagas vou pedir, cura-me, cura-me!<br>E lava o meu passado com teu sangue derramado!",
      "Senhor, ainda dói dentro de mim,<br>Os erros que eu cometi, cura - me, cura-me!<br>E lava o meu passado com teu sangue derramado!",
      "Vem ser a vóz que me aconselha,<br>Vem ser o ar que eu respiro<br>Pois Tu És o Pão que me sustenta,<br>Tu És o Deus que me alimenta",
      "Cura-me Senhor, Cura-me Senhor<br>E enxuga minhas lágrimas de dor!<br>Cura-me Senhor, Cura-me Senhor<br>E me devolve a vida com o Teu amor<br>Senhor, ferido estou diante de Ti",
      "E de joelhos vou pedir, cura-me, cura-me!"
    ]
  },
  {
    "id": "catanduvas-428",
    "name": "Você tem Valor",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=497",
    "letra_url": "",
    "content": [
      "Quero que você valorize o que você tem você é um ser você é<br>alguém tão importante para Deus Nada de ficar sofrendo<br>angústia e dor nesse seu complexo interior dizendo as vezes<br>que não é ninguém<br>Eu venho falar do valor que você tem Há.... eu venho falar<br>do valor que você tem",
      "Ele está em você o Espírito Santo se move em você até com<br>gemidos inexprimíveis , inexprimiveis daí você pode então<br>perceber que pra ele há algo importante em você por isso<br>levante e cante exalte ao Senhor",
      "Você tem valor e o Espírito Santo se movem em você<br>Você tem valor e o Espírito Santo se move em você...."
    ]
  },
  {
    "id": "catanduvas-429",
    "name": "Passa fogo",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=498",
    "letra_url": "",
    "content": [
      "Vem fogo vem...",
      "Passa fogo no meu braço agora (3X)<br>Oh Senhor!<br>Passa fogo na minha perna agora",
      "...Cabeça agora",
      "...no meu coração<br>Eu disse: braço, perna, cabeça e coração<br>Braço perna cabeça e coração<br>Braço perna cabeça e coração (BIS)<br>Estou sentindo sua força agora (3x) Oh Senhor (BIS).",
      "Eu di.....sse: Braço...."
    ]
  },
  {
    "id": "catanduvas-430",
    "name": "Ele Vem",
    "artist": "DR",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=499",
    "letra_url": "",
    "content": [
      "O tempo de cantar chegou<br>O tempo de adorar chegou<br>O tempo de dançar chegou<br>O tempo de louvar chegou",
      "E Ele vem, Ele vem<br>Saltando pelos montes<br>Os Seus cabelos, os seus cabelos são brancos<br>Como a neve<br>E no Seus olhos, e no Seus olhos<br>Há fogo!!!",
      "Incendeia Senhor o Sua noiva",
      "Incendeia Senhor a Sua igreja<br>Incendeia Senhor a sua casa<br>Vem me incendiar"
    ]
  },
  {
    "id": "catanduvas-431",
    "name": "Eternos Amigos",
    "artist": "Anjos de Resgate",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=500",
    "letra_url": "",
    "content": [
      "Se eu tentasse definir o quão especial tu és para mim<br>Palavras não teriam fim<br>Definir o amor não dá direi então apenas obrigado<br>Sei que entenderás",
      "Precioso és para Deus e para mim<br>Se acaso precisar podes contar comigo<br>Precioso és para Deus e para mim<br>Que a fé de Deus nos faça eternos amigos<br>Quero e vou renunciar parte de mim mesmo para ser<br>Muito mais que eu digo",
      "Ssabes bem quem sou e como sou por favor insista em me perdoar",
      "Não desista de me amar",
      "Precioso és para Deus e para mim<br>Se acaso precisar podes contar comigo<br>Precioso és para Deus e para mim<br>Que a fé de Deus nos faça eternos amigos<br>Precioso és para Deus e para mim<br>Se acaso precisar podes contar comigo",
      "Precioso és para Deus e para mim, que a fé de Deus nos faça eternos amigos"
    ]
  },
  {
    "id": "catanduvas-432",
    "name": "Foi por você",
    "artist": "Anjos de Resgate",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=501",
    "letra_url": "",
    "content": [
      "Encontrei-me com Jesus no jardim, nunca vi nada tão lindo assim<br>Minhas dores entreguei em suas mãos, e Jesus foi falando pra mim:<br>“Das feridas que eu recebi, não saíram sangue, nem dor<br>Foi por isso que o mal eu venci, porque delas só saía amor,<br>Foi sempre o meu amor",
      "Foi por você, que eu me deixei ser tão chagado e ferido<br>Por isso sinta-se amado e querido pois é o meu amor que cura sua dor, ououoh<br>Foi por você, que, na cruz, meu sangue foi derramado<br>Por isso sinta-se querido e amado, pois é o meu amor que cura sua dor,",
      "que cura sua dor”",
      "Então, Jesus pediu-me assim, e as mágoas que estivessem em mim<br>Delas não saíssem mais dor de hoje em diante, só saísse amor<br>Que seja sempre assim",
      "Foi por você<br>Que eu me deixei ser tão chagado e ferido<br>Por isso sinta-se amado e querido<br>Pois é o meu amor que cura sua dor, ououoh<br>Foi por você..."
    ]
  },
  {
    "id": "catanduvas-433",
    "name": "Maria e o Anjo",
    "artist": "Anjos de Resgate",
    "youtube_url": "https://www.youtube.com/watch?v=h3St7LvvDcY",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=502",
    "letra_url": "",
    "content": [
      "Quem serás Tu, criatura bela<br>Que encheu meu quarto com tua luz?<br>O teu lhar e trouxe a paz<br>Tua presença me refaz",
      "Eu sou o Anjo Gabriel<br>Venho em nome do Senhor<br>Darás a luz ao Salvador<br>Serás a Mãe do Emanuel",
      "Por que teus lábios tremen tanto assim<br>Porque não tira os Teus olhos de mim<br>Há tanta graça em estar dianbte de Ti<br>E o céu inteiro espera por Teu sim",
      "Não temas doce anjo do Senhor<br>Escuta o que agora eu vou falar<br>Sorri e vai ao céu anunciar<br>Sim, eu serei a Mãoe do Salvador",
      "Ave Maria, quanta alegria<br>O céu se encheu de luz, pois vai nascer Jesus<br>Santa Maria, Deus escolheu-te bem, e todos os anjos cantam amém"
    ]
  },
  {
    "id": "catanduvas-434",
    "name": "Meu senhor",
    "artist": "Anjos de Resgate",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=503",
    "letra_url": "",
    "content": [
      "Meu senhor<br>Como o rio ao mar se entrega<br>Sou o barco que navega em teu mar",
      "Pr isso, meu Senhor<br>Souo ninho que espera",
      "Pelo pássaro que um dia ira voltar",
      "Já posso ouvir a tua voz me embalando o coração<br>Vem cantando em meu ouvido uma canção",
      "Está no sol que me aquece<br>Está na brisa do verão<br>Está na chuva que umidece o meu coração<br>Está na voz que interpreta<br>Os versos do amior poeta<br>Que crriou o céu e o mar e em mim a cantar",
      "Que em breve irá voltar",
      "Está na mãe que o filho espera<br>Está na flor quee revela<br>O carinho escondido em meu coração<br>Está nas nuvens que se formam<br>E enfeitando todo o céu<br>Na beleza do luar e em mim a cantar",
      "Que em breve irá voltar"
    ]
  },
  {
    "id": "catanduvas-435",
    "name": "Oceano de Misericórdia",
    "artist": "Anjos De Resgate",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=504",
    "letra_url": "",
    "content": [
      "Todo pecador vive um drama, nem sempre erra porque quer, o pecado o inflama.<br>Pais e filhos não se traem simplesmente por querer.<br>O pecado cega a vítima e faz perecer.",
      "Não pense que o teu erro por maior que pareça.<br>Diminuirá o amor de Deus por ti a ponto que te esqueça.<br>Deus não pode amar-te mais do que está amando agora.<br>O amor de Deus é graça e quem o experimenta adora.",
      "O pecado nos faz cegos demais, nos afasta da graça e da paz.<br>E é por isso que Deus quis se tornar um oceano de misericórdia,<br>Um insustentável amor.",
      "Vem mergulhar no oceano de Deus, vem experimentar Sua graça e perdão.<br>Vem, Deus não quer saber por onde andou, Deus só quer te ver voltando<br>pra descansar em suas mãos.<br>Vem mergulhar no oceano de Deus, vem experimentar Sua graça e perdão.<br>Vem, Deus não quer saber por onde andou, Deus te quer morando em Seu<br>coração."
    ]
  },
  {
    "id": "catanduvas-436",
    "name": "Por Amor",
    "artist": "Anjos De Resgate",
    "youtube_url": "https://www.youtube.com/watch?v=fSW_RKxsESw",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=505",
    "letra_url": "",
    "content": [
      "Ferido por cravos e espinhos, chagado por meus pecados.<br>Sou eu a lança na mão do soldado que feriu Seu Sagrado Coração.",
      "Despido diante dos olhos da mãe que tanto o amou.<br>Sou eu o beijo que O traiu, toda dor que Ele sentiu, a cruz que Ele carregou.",
      "Morreu pregado no madeiro romano, por mim sofreu a dor de um simples humano.<br>E por amor tomou meus pecados e me fez digno de ter salvação.<br>Crucificado por minha rejeição como uma rosa esmagada no chão.<br>E por amor tomou meus pecados e me fez digno de ter salvação."
    ]
  },
  {
    "id": "catanduvas-437",
    "name": "Um passo pra Jesus",
    "artist": "Anjos De Resgate",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=506",
    "letra_url": "",
    "content": [
      "Se você não sabe aonde a vida mora",
      "Preste atenção, eu vou te ensinar agora.<br>Basta dar um passo pra Jesus<br>E você verá o quanto é bom sentir<br>Essa paz, esse amor que tanto me compraz!",
      "Venha hoje mesmo seguir a Jesus Cristo<br>Ele te oferece a vida eterna e o paraíso.<br>O tempo não espera e vai embora<br>Venha para Cristo, venha agora.<br>Dê um passo para Ele, seja um vencedor!<br>Se você não sabe o que é sentir esse Jesus,",
      "Basta dar um passo e abrir seu coração.<br>Ele é a força que te faz um vencedor,<br>Ele é a salvação"
    ]
  },
  {
    "id": "catanduvas-438",
    "name": "Glórias ao Rei Jesus",
    "artist": "Anjos De Resgate",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=507",
    "letra_url": "",
    "content": [
      "Um grito pela paz, ecoa pelo ar...(Glórias ao Rei Jesus)<br>Ensinando corações o milagre de amar...(Glórias ao Rei Jesus)<br>Até as nuvens que passam no ar, irão se alegrar.<br>Pois sobre elas Jesus nosso Rei em sua glória virá (assim será)",
      "Oh! Aleluia, Deus é nosso Rei<br>Oh! Aleluia, Glória ao nosso Deus<br>Glórias ao Rei Jesus, Santo dos Santos<br>O seu amor sobre nós reinará",
      "É tempo de orar e juntos vamos dar...(Glórias ao Rei Jesus)<br>Que desce sobre nós com júbilo e paz...(Glórias ao Rei Jesus)"
    ]
  },
  {
    "id": "catanduvas-439",
    "name": "Espera no Senhor",
    "artist": "Eliana Ribeiro",
    "youtube_url": "https://www.youtube.com/watch?v=fghvmFajIc8",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=509",
    "letra_url": "",
    "content": [
      "Espera no Senhor, mesmo quando a vida pedir de ti mais do que podes dar.<br>E o cansaço já fizer teu passo vacilar.<br>Espera no Senhor, mesmo se a solidão teu peito machucar,<br>E te der vontade de ir embora e tudo abandonar,",
      "Espera no Senhor!<br>Há um Deus que te ama e Ele tudo pode transformar,<br>Seu amor te sustentará. Espera nele e Ele tudo fará, tudo fará!<br>Espera no Senhor, mesmo se o coração angustiado está,<br>Por ver alguém que amas longe do Senhor andar<br>Espera no Senhor mesmo que suas promessas demorem a se cumprir",
      "E a vontade dele seja sacrifício para ti,<br>Espera no Senhor!"
    ]
  },
  {
    "id": "catanduvas-440",
    "name": "Livre acesso",
    "artist": "",
    "youtube_url": "https://www.youtube.com/watch?v=yfZeGimLWOs",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=510",
    "letra_url": "",
    "content": [
      "Eu abro as portas do meu coração,<br>Te dou livre acesso Senhor.<br>Eu abro as portas do meu coração,<br>Te dou livre acesso.",
      "Pois com teu braço forte realizas prodígios,<br>Pois com teu braço forte Senhor me ergues do chão"
    ]
  },
  {
    "id": "catanduvas-441",
    "name": "Mão de fogo",
    "artist": "Pe. Zezinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=511",
    "letra_url": "",
    "content": [
      "Quem se prosta na presença de meu Deus<br>Beberá na sua fonte e transbordara no Espírito.<br>Quem se prosta na presença de meu Deus<br>Se consumirá.. no Espírito Santo<br>Mãos de fogo te pedimos<br>Mãos de fogo te pedimos (2x)",
      "Fogo do céu<br>Fogo do céu (2x)",
      "Manda fogo meu Senhor<br>Manda fogo meu Senhor (2x)<br>Fogo do céu<br>Fogo do céu (2x)<br>E me inunda com teu Espírito"
    ]
  },
  {
    "id": "catanduvas-442",
    "name": "Levanta-te",
    "artist": "Kerigmania",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=512",
    "letra_url": "",
    "content": [
      "A Cruz Sagrada seja minha luz, não seja o dragão o meu guia<br>Retira-te satanás, não me aconselhes coisas vãs.<br>Pois é mal o que tu ofereces (3x) Bebe tu mesmo o teu veneno.",
      "Levanta-te Senhor, pela poderosa intercessão<br>Da Bem Aventurada Virgem Maria.",
      "E junto d’Ela São Miguel e todos os anjos do céu,<br>Sejam dispersos seus inimigos e fujam de sua face os que o odeiam."
    ]
  },
  {
    "id": "catanduvas-443",
    "name": "Quão grande és Tu",
    "artist": "",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=513",
    "letra_url": "",
    "content": [
      "Senhor meu Deus, quan do eu, maravilhado,<br>Fico a pensar nas obras de Tuas mãos,<br>Estrelas mil a cintilar no espaço,<br>De Teu poder, em manifestação,",
      "Então minh' alma canta a Ti, Senhor:<br>Quão grande és Tu! Quão grande és Tu!<br>Então minh' alma canta a Ti, Senhor:<br>Quão grande és Tu! Quão grande és Tu!",
      "2- Se ao cami nhar por campos e flo restas,<br>Escuto as aves belas a can tar;<br>Se estendo o olhar do alto da mon tanha<br>E a fonte a lém eu ouço a murmu rar,",
      "3- Se penso, en tão, que sem poupar Teu Filho,<br>O envi aste pra morrer por mim,<br>Levando à cruz os meus pecados todos,<br>Para eu vi ver e ternamente as sim,",
      "4-E ao vir Je sus em resplendor e glória,<br>Para le var-me ao lar dos filhos Seus,<br>Prostrar-me-ei em gratidão in finda, e exclama rei:<br>Quão grande és Tu, meu Deus!"
    ]
  },
  {
    "id": "catanduvas-444",
    "name": "Levanta-te (Desperta tu que dormes)",
    "artist": "Autoria: Pedrinho",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=514",
    "letra_url": "",
    "content": [
      "Desperta tu que dormes, G7 retoma o teu ardor<br>Desperta tu que dormes, levanta dentre os mortos<br>E Cristo te iluminará.<br>Deus conta com você, por isso te escolheu e te<br>Deu uma missão é preciso prosseguir proclamando sempre<br>Teu nome, Teu nome, Teu nome.",
      "Levanta-te, levanta-te, é preciso caminhar sem medo.<br>Levanta-te, levanta-te, confia no Senhor e Segue."
    ]
  },
  {
    "id": "catanduvas-445",
    "name": "Precioso Jesus",
    "artist": "Pacrom",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=515",
    "letra_url": "",
    "content": [
      "Daí-me teu colo para chorar<br>Tua mão chagada a me acariciar<br>Teus olhos nos meus tua vóz tão doce<br>Preciso de Ti, Precioso Jesus",
      "Amigo Certo de todas as horas<br>Alegre ou triste não me ignoras<br>Ama-me como sou<br>Amigo Certo de todas as horas<br>Nenhum mal, não me ignoras<br>Ama-me como sou"
    ]
  },
  {
    "id": "catanduvas-446",
    "name": "O amado",
    "artist": "Walmir Alencar",
    "youtube_url": "",
    "cifra_url": "https://diocesedecatanduva.com.br/wp-content/uploads/2025/03/CIFRAS-1.pdf#page=516",
    "letra_url": "",
    "content": [
      "Vejam só aonde eu fui chegar não imaginei... ir tão distante<br>Assim teu olhar por certo me atraiu e tua voz... ainda<br>Ressoa em mim Neste chão plantei o meu querer<br>Igual o grão... que se entrega ao fim cultivei, reguei com<br>A vida e a luz do sol... gerou vida em meu jardim<br>Já passei... por tantos lugares descobri: ias sempre ao meu",
      "Lado me acerquei dos teus santos altares e encontrei abrigo<br>Em teu coração sagrado Como não te ouvir? Tua voz queima-me<br>Minh´alma quer estar junto de ti, meu senhor dono de mim não<br>Sou, me acostumei ser teu... lutei pra chegar até aqui pois<br>Trago em mim teu amor",
      "Desde que te encontrei e em teu caminho andei teu passos<br>Imitei e decidi não voltar todo o meu querer na estrada atrás<br>Ficou dizem que o mesmo já não sou mas trago em mim teu amor<br>Sou do amado meu e o meu amado é meu",
      "Sou do amado meu"
    ]
  },
  {
    "id": "canto-08a9f58b-9cd8-4858-abbb-29d0dcdb0280",
    "name": "O Senhor está pra chegar",
    "artist": "Pe Silvio Milanez",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "O Senhor está pra chegar<br>Já se cumpre a profecia<br>O seu reino então será<br>Liberdade e alegria<br>E as nações, enfim, recebem<br>Salvação a cada dia",
      "Das alturas orvalhem os céus<br>E das nuvens, que chova a justiça<br>Que a terra se abra ao amor<br>E germine o Deus Salvador!",
      "Das alturas orvalhem os céus<br>E das nuvens, que chova a justiça<br>Que a terra se abra ao amor<br>E germine o Deus Salvador!",
      "Vem de novo restaurar-nos<br>De que lado estarás?<br>Indignado contra nós?<br>E a vida, não darás?<br>Salvação e alegria<br>Outra vez não buscarás?",
      "Das alturas orvalhem os céus<br>E das nuvens, que chova a justiça<br>Que a terra se abra ao amor<br>E germine o Deus Salvador!",
      "Das alturas orvalhem os céus<br>E das nuvens, que chova a justiça<br>Que a terra se abra ao amor<br>E germine o Deus Salvador!",
      "Escutemos Sua palavra<br>É de paz que vai falar<br>Paz ao povo e aos Seus fiéis<br>A quem Dele se achegar<br>Está perto a salvação<br>E a glória vai voltar",
      "Das alturas orvalhem os céus<br>E das nuvens, que chova a justiça<br>Que a terra se abra ao amor<br>E germine o Deus Salvador!"
    ]
  },
  {
    "id": "canto-d7b90cc5-3c03-43e4-8d39-b13482e37427",
    "name": "Oração Eucarística II",
    "artist": "Oração Eucarística II",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Enviai o vosso Espírito Santo!",
      "Anunciamos, Senhor, a vossa morte e proclamamos a vossa ressurreição. <br>Vinde, Senhor Jesus!",
      "Todas as vezes que comemos deste pão e bebemos deste cálice, anunciamos, Senhor, a vossa morte, enquanto esperamos a vossa vinda!",
      "Salvador do mundo, salvai-nos, vós que nos libertastes pela cruz e ressurreição.",
      "Aceitai, ó Senhor, a nossa oferta!",
      "O Espírito nos una num só corpo!",
      "Lembrai-vos, ó Pai, da vossa Igreja!",
      "Concedei-lhes, ó Senhor, a luz eterna!",
      "Amém."
    ]
  },
  {
    "id": "canto-26c6eeb0-5a18-4a2d-8d17-0cb065f98f23",
    "name": "Oração Eucarística I",
    "artist": "Oração Eucarística I",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Abençoai nossa oferenda, ó Senhor!",
      "Lembrai-vos, ó Pai, dos vossos filhos!",
      "Em comunhão com vossos Santos vos louvamos!",
      "Enviai o vosso Espírito Santo!",
      "Anunciamos, Senhor, a vossa morte e proclamamos a vossa ressurreição. \u000bVinde, Senhor Jesus!",
      "Todas as vezes que comemos deste pão e bebemos deste cálice, anunciamos, Senhor, a vossa morte, enquanto esperamos a vossa vinda!",
      "Salvador do mundo, \u000bsalvai-nos, vós que nos libertastes pela cruz e ressurreição.",
      "Aceitai, ó Senhor, \u000ba nossa oferta!",
      "O Espírito nos una num só corpo!",
      "Concedei-lhes, \u000bó Senhor, \u000ba luz eterna!",
      "Amém."
    ]
  },
  {
    "id": "canto-eb80ff3d-a75d-42ac-8167-ebf75a1cc111",
    "name": "3ª Vela do Advento",
    "artist": "",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Uma vela acendemos neste momento<br>É a terceira vela da coroa do Advento. (bis)",
      "Uma voz que clamava no deserto falou:<br>\"Preparai os caminhos do Senhor\". (bis)",
      "Vem, vem Jesus, vem, vem Jesus<br>Que nos ilumine com a Tua luz. (bis)"
    ]
  },
  {
    "id": "canto-ee10e7a5-ffe9-4710-9437-f846962b0245",
    "name": "Kyrie Eleison",
    "artist": "Ato Penitencial",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Senhor, que viestes ao mundo para nos salvar<br>Tem piedade de nós.",
      "Kyri-e, Kyri-e, Kyrie Eleison (2x)",
      "Ó Cristo, que continuais a nos visitar<br>Tem piedade de nós.",
      "Christe, Christe, Christe Elei-son (2x)",
      "Senhor, que vireis um dia para nos julgar<br>Tem piedade de nós.",
      "Kyri-e, Kyri-e, Kyrie Eleison (2x)"
    ]
  },
  {
    "id": "canto-a0ef55a3-4874-4f73-b6a4-d94649276d7a",
    "name": "Que as nuvens se abram e enviem",
    "artist": "Aclamação ao Evangelho",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Aleluia, aleluia, aleluia! (Bis)",
      "Que as nuvens se abram e enviem, o orvalho reconfortador.<br>Que na terra brote já a flor, que venha pra nós o Salvador!"
    ]
  },
  {
    "id": "canto-a55c7b3b-3713-4a36-9af7-21d41666b488",
    "name": "Sobe a Jerusalém",
    "artist": "",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Sobe a Jerusalém, <br>Virgem oferente sem igual<br>Vai apresenta ao Pai, <br>teu Menino: Luz que chegou no Natal",
      "E, junto à sua cruz, <br>quando Deus morrer, fica de pé<br>Sim, Ele te salvou, <br>mas o ofereceste por nós com toda fé",
      "Nós vamos renovar <br>este sacrifício de Jesus<br>Morte e ressurreição, <br>vida que brotou de sua oferta na cruz",
      "Mãe, vem nos ensinar<br> a fazer da vida uma oblação<br>Culto agradável a Deus<br> é fazer a oferta do próprio coração"
    ]
  },
  {
    "id": "canto-0c6d5bd0-c974-40ab-b03a-1b15d3457df1",
    "name": "Santo",
    "artist": "",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Santo, Santo, Santo é o Senhor.<br>Deus do Universo, do Céu e da Terra... (bis)",
      "Ho-osa-ana, <br>Ho-osa-ana, <br>Ho-osa-ana nas alturas. (bis)",
      "Bendito o que vem, <br>em nome do Senhor.<br>Hosana nas alturas, <br>nas alturas... (bis)"
    ]
  },
  {
    "id": "canto-f69bb0b2-d451-4f8d-940a-4a11bd2263d1",
    "name": "Cordeiro 1",
    "artist": "",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Cordeiro de Deus<br>Que tirais o pecado do mundo.<br>Ten-de piedade.<br>Ten-de piedade.<br>Tende piedade.<br>Pieda__de de nós.",
      "Cordeiro de Deus<br>Que tirais o pecado do mundo.<br>Ten-de piedade.<br>Ten-de piedade.<br>Tende piedade.<br>Pieda__de de nós.",
      "Cordeiro de Deus<br>Que tirais o pecado do mundo.<br>Dai-nos a paz.<br>Dai-nos a paz.<br>Dai-nos a paz Senhor...<br>A vossa paz!"
    ]
  },
  {
    "id": "canto-521bf8cf-83a8-4d55-b866-51e5ae988d3d",
    "name": "As Colinas Vão Ser Abaixadas",
    "artist": "",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "As colinas vão ser abaixadas<br>Os caminhos vão ter mais fulgor<br>O Senhor quer as vidas ornadas<br>Para a festa da vida e do amor!",
      "Vem Senhor! Vem salvar Teu povo<br>Deus conosco Emanuel!<br>Neste pão, um mundo novo<br>Quer Teu povo, Deus fiel!",
      "Vão brotar em desertos mil fontes<br>Que canteiros de paz vão regar<br>Também vidas sem luz de horizontes<br>Na luz viva do céu vão brilhar!",
      "Vem Senhor! Vem salvar Teu povo<br>Deus conosco Emanuel!<br>Neste pão, um mundo novo<br>Quer Teu povo, Deus fiel!",
      "Nosso Deus vem plantar a justiça<br>Neste mundo de sonhos tão vãos<br>E banir para sempre a cobiça<br>Que destrói sempre a vida de irmãos",
      "Vem Senhor! Vem salvar Teu povo<br>Deus conosco Emanuel!<br>Neste pão, um mundo novo<br>Quer Teu povo, Deus fiel!",
      "Não impérios de morte reinando<br>Só gerando caminhos de dor<br>O Senhor quer a vida ostentando<br>O troféu sempre eterno do amor",
      "Vem Senhor! Vem salvar Teu povo<br>Deus conosco Emanuel!<br>Neste pão, um mundo novo<br>Quer Teu povo, Deus fiel!"
    ]
  },
  {
    "id": "canto-7c7bb5ac-93d4-4e7b-aa22-535122fbbefa",
    "name": "Corpo Santo",
    "artist": "Ação de Graças",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Quando vou ao Teu encontro<br>Receber Teu Corpo Santo<br>Sinto forte Tua presença em mim<br>Teu Amor a me tocar",
      "Podes tocar em mim, Senhor<br>Podes curar a minha dor<br>Podes viver em mim, Senhor",
      "Teu Corpo Santo, a me tocar<br>Com o Teu poder a me curar<br>Toda a minha vida transformar",
      "Algo invade o meu coração<br>Teu Corpo e Sangue me curando<br>Sinto, já não sou igual<br>Todo o meu ser se renovando"
    ]
  },
  {
    "id": "canto-80161c4e-ce3e-41ab-8fa5-9b01ebb4cf43",
    "name": "Quem É Esta Que Avança Como Aurora",
    "artist": "Padre Marcelo Rossi",
    "youtube_url": "",
    "letra_url": "",
    "cifra_url": "",
    "content": [
      "Quem é esta que avança como aurora<br>Temível como exército em ordem de batalha<br>Brilhante como o Sol e como a Lua<br>Mostrando o caminho aos filhos seus",
      "Ah, ah, ah, minha alma glorifica ao Senhor<br>Meu espírito exulta em Deus, meu Salvador",
      "Quem é esta que avança como aurora<br>Temível como exército em ordem de batalha<br>Brilhante como o Sol e como a Lua<br>Mostrando o caminho aos filhos seus",
      "Ah, ah, ah, minha alma glorifica ao Senhor<br>Meu espírito exulta em Deus, meu Salvador",
      "Quem é esta que avança como aurora<br>Temível como exército em ordem de batalha<br>Brilhante como o Sol e como a Lua<br>Mostrando o caminho aos filhos seus"
    ]
  }
];
