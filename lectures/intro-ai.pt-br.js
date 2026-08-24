// Aula: Introdução à Inteligência Artificial
// Roteiro elaborado a partir da transcrição da aula "Introduction to Artificial Intelligence"
// (Ryan Urbanowicz), reestruturada em slides no formato sfig/CS221 e traduzida para pt-BR.

G = sfig.serverSide ? global : this;
G.prez = presentation();

// utils.js's definition()/example()/keyIdea() hard-code English labels ("Definition:", "Example:", "Key idea:").
// Local pt-BR equivalents, same visual style (icon + boxed quote), reused throughout this lecture.
// Titles are wrapped in text().width(...) (not a bare string) so long ones word-wrap instead of
// overflowing the slide. blockquote()'s own setWidth() only *caps* a content block's width if one
// was already set above 700 — a plain string with no width set at all sails through unwrapped, so
// every content argument here is explicitly wrapped in text(...).width(650) too.
function wrapContent(x) { return sfig.isString(x) ? text(x).width(650) : x; }
function definicao(title) { return blockquote({title: xtable(image('images/dictionary.jpg').width(50), text(greenbold('Definição: '+title)).width(620)).center().margin(10), contents: Array.prototype.slice.call(arguments).slice(1).map(wrapContent)}); }
function exemplo(title) { return blockquote({title: xtable(image('images/dodecahedron.jpg').width(50), text(orangebold(title ? 'Exemplo: '+title : 'Exemplo')).width(620)).margin(10).center(), contents: Array.prototype.slice.call(arguments).slice(1).map(wrapContent)}); }
// ideiaChave always treats every argument as wrapped content under a fixed short header (never an
// unwrapped inline title) — simpler and overflow-safe regardless of how long the message is.
function ideiaChave() { return blockquote({title: xtable(image('images/light-bulb.jpg').width(50), redbold('Ideia-chave')).margin(10).center(), contents: Array.prototype.slice.call(arguments).map(wrapContent)}); }

// utils.js's add() hard-codes a "CS221 / Autumn 2019 / Liang & Sadigh" footer on every slide (correct for
// overview.pt-br.js, wrong here — this lecture is not CS221) and bakes it in via slide.freeze() inside
// prez.addSlide(), so patching leftFooter() *after* calling the original add() is too late (freeze already
// cached the old value as a child). Reimplementing add() in full — same logic as utils.js, different footer —
// sidesteps that. Left untouched: utils.js itself (still used, unmodified, by every other lecture file).
G.add = function(block, tags) {
  var id = block.id().get();
  if (id == null) {
    var title = block.title().get();
    if (typeof(title) == 'string')
      id = title.toLowerCase().replace(/[^a-z\- ]/g, '').trim().replace(/ /g, '-').replace(/-+/g, '-');
  }
  if (id == null || id == '') id = lastId;
  block.id(getUniqueSlideId(id));
  lastId = id;

  var footer = 'Introdução à IA / baseado em Urbanowicz';
  if (tags) {
    if (typeof(tags) == 'string') tags = [tags];
    footer += ' [' + tags.map(redbold) + ']';
    tags.forEach(function(tag) {
      var list = tagToSlides[tag];
      if (!list) list = tagToSlides[tag] = [];
      list.push([sfig_.urlParams.include, id]);
    });
  }
  block.leftFooter(nowrapText(footer).scale(0.8));

  if (prez.slides.length % 2 != 0) prose();
  prez.addSlide(block);

  lastBlock = block;
}

// Not titleSlide(): that helper hard-codes the Stanford seal as a leftHeader, wrong for this lecture.
if (!sfig.serverSide) document.title = 'Introdução à Inteligência Artificial';

// sfig only handles keyboard + mouse-wheel navigation, nothing for touch — dead on a phone.
// Tap the right half of the screen to advance, the left half to go back (same convention as most
// PDF/slide viewer apps). Uses prez.processKey(), the same entry point real key presses go through.
if (!sfig.serverSide) {
  document.documentElement.addEventListener('touchend', function(event) {
    if (event.changedTouches.length !== 1) return;
    var x = event.changedTouches[0].clientX;
    var half = window.innerWidth / 2;
    prez.processKey(x < half ? 'left' : 'right', function(){});
  }, false);
}
add(slide('Introdução à Inteligência Artificial',
  nil(),
  parentCenter(image('images/robot-thinker.jpg').width(200)),
_).showIndex(false));

function roadmap(i) {
  add(outlineSlide('Roteiro', i, [
    ['why', 'Por que IA? Definições e panorama'],
    ['concepts', 'Conceitos fundamentais'],
    ['kr', 'Representação do conhecimento'],
    ['logic', 'Lógica'],
    ['reasoning', 'Raciocínio'],
  ]));
}

////////////////////////////////////////////////////////////
roadmap(0);

add(slide('IA: da ficção científica ao dia a dia',
  bulletedText('Por muitos anos, "inteligência artificial" evocava robôs de filmes e ficção científica'),
  bulletedText('Mais recentemente: ferramentas generativas, assistentes digitais, carros autônomos'),
  pause(),
  headerList('Hoje já temos acesso a',
    'Assistentes digitais e mecanismos de busca',
    'Grandes modelos de linguagem (LLMs) e criadores de conteúdo',
    'Ferramentas de código, design, artes visuais, áudio e vídeo',
  _),
_));

prose(
  'Por muitos anos, ao ouvir "inteligência artificial", a maioria das pessoas imaginava robôs e outras entidades de ficção científica.',
  'Mais recentemente, aplicações de IA na forma de ferramentas generativas, aplicativos e carros autônomos ganharam visibilidade pública',
  'e começaram a mudar a percepção das pessoas sobre o que a IA pode ser em suas vidas.',
_);

add(slide('Definições de IA ao longo do tempo (1/2)',
  headerList(bluebold('Russell &amp; Norvig'), '"Máquinas ou computadores que imitam funções cognitivas que humanos associam à mente humana, como aprender e resolver problemas"'),
  headerList(bluebold('McCarthy (1955)'), '"Máquinas que se comportam como se fossem inteligentes"'),
  headerList(bluebold('Encyclopedia Britannica (1991)'), '"A capacidade de computadores digitais ou robôs controlados por computador de resolver problemas normalmente associados às capacidades intelectuais superiores dos humanos"'),
_));

add(slide('Definições de IA ao longo do tempo (2/2)',
  headerList(bluebold('Rich (1983)'), '"O estudo de como fazer computadores fazerem coisas que, no momento, as pessoas fazem melhor"'),
  headerList(bluebold('Cawsey (1997)'), '"Fazer computadores realizarem tarefas que exigem inteligência humana"'),
  headerList(bluebold('Google Gemini (recente)'), '"Um campo da ciência da computação dedicado a criar sistemas capazes de realizar tarefas que tipicamente exigem inteligência humana"'),
_));

prose(
  'IA às vezes é chamada de "inteligência de máquina" ou "inteligência demonstrada por máquinas".',
  'É interessante notar como as definições mudam pouco ao longo de quase 70 anos: sempre giram em torno de replicar capacidades cognitivas humanas.',
_);

add(slide('IA vs. Machine Learning',
  definicao('Aprendizado de Máquina (Machine Learning)',
    'Um subcampo da inteligência artificial que usa técnicas estatísticas para dar a computadores a capacidade de aprender com dados, sem serem explicitamente programados para cada regra',
  _),
  pause(),
  ideiaChave('IA é um campo muito mais amplo do que Machine Learning sozinho — ML é uma estratégia dentro da IA, não sinônimo dela'),
_));

add(slide('O que é Machine Learning?',
  bulletedText('Estratégia para descobrir padrões ou associações dentro de dados'),
  bulletedText('Representar esses padrões como generalizações úteis (modelos)'),
  bulletedText('Generalização = olhar exemplos específicos e simplificá-los numa representação de melhor ajuste'),
  pause(),
  exemplo('generalização',
    'Dado um conjunto de árvores de desenho animado específicas, generalizamos um "modelo" do que é ser uma árvore',
    'Depois usamos esse modelo para classificar novos desenhos como "árvore" ou "não árvore"',
  _),
_));

add(slide('Estilos de aprendizado de máquina',
  headerList(bluebold('Supervisionado'), 'aprende com dados rotulados (classificação, regressão)'),
  headerList(bluebold('Não supervisionado'), 'aprende com dados sem rótulo (agrupamento, redução de dimensionalidade)'),
  headerList(bluebold('Semi-supervisionado'), 'aproveita dados parcialmente rotulados'),
  headerList(bluebold('Por reforço'), 'aprendizado online a partir de um ambiente; tarefas de múltiplas etapas (ex: jogar xadrez)'),
_));

add(slide('Hierarquia de termos',
  parentCenter(
    frameBox(ytable(
      bold('Inteligência Artificial'),
      frameBox(ytable(
        bold('Aprendizado de Máquina'),
        frameBox(ytable(
          bold('Deep Learning'),
          text('(perceptrons multicamada, CNNs, RNNs)').scale(0.7),
          frameBox(ytable(
            bold('IA Generativa'),
            text('&rarr; Grandes Modelos de Linguagem &rarr; ChatGPT').scale(0.7),
          _).margin(4).center()).bg.round(6).fillColor('#FFF2CC').end,
        _).margin(6).center()).bg.round(8).fillColor('#D9EAD3').end,
        text('(também: K-means, KNN, SVMs, árvores de decisão)').scale(0.7),
      _).margin(8).center()).bg.round(10).fillColor('#CFE2F3').end,
      text('(também: sistemas especialistas baseados em regras, sistemas de malha fechada)').scale(0.7),
    _).margin(10).center()).bg.round(12).fillColor('#F4F4F4').end
  ),
_));

prose(
  'Machine Learning é um subcampo da IA. Deep Learning é um subcampo do Machine Learning.',
  'IA Generativa é um subcampo do Deep Learning. Grandes Modelos de Linguagem são um subcampo da IA Generativa. E o ChatGPT é um LLM específico.',
_);

add(slide('IA, Estatística e Data Science',
  headerList(cat(bluebold('Ciência da Computação (IA)'), ' — fundamento da IA'),
    'Symbolic AI, robótica, visão computacional, NLP, IA generativa',
  _),
  pause(),
  headerList(cat(greenbold('Interseção'), ' — onde os dois campos se encontram'),
    'Data Science, Data Mining, Cognitive Computing, Predictive Analytics',
  _),
  pause(),
  headerList(cat(orangebold('Matemática (Estatística)'), ' — fundamento da Estatística'),
    'Modelos estatísticos clássicos, inferência',
  _),
_));

add(slide('Por que se interessar por IA?',
  headerList('Tarefas fáceis para computadores, difíceis de definir como "inteligentes"',
    'Aritmética complexa',
  _),
  pause(),
  headerList('Tarefas fáceis para humanos, historicamente difíceis de automatizar',
    'Reconhecer um rosto, interpretar um texto',
  _),
  pause(),
  stmt('A IA se concentra justamente nessas tarefas difíceis', 'que exigem processos de raciocínio complexos e conhecimento sofisticado'),
_));

add(slide('A promessa da IA',
  bulletedText(cat(greenbold('Automação'), ': velocidade, eficiência, redução de esforço manual')),
  bulletedText(cat(greenbold('Escala'), ': realizar tarefas em escala que a maioria dos humanos não conseguiria')),
  bulletedText(cat(greenbold('Descoberta e inovação'), ': integrar informação para achar novos padrões, projetos e estratégias')),
  bulletedText(cat(greenbold('Geração'), ': texto, voz, vídeo, imagens, código, e muito mais')),
  pause(),
  ideiaChave('IA não precisa ser sofisticada: automação simples já pode qualificar — até uma série de "if/then" no código já é uma forma (bem básica) de IA'),
_));

add(slide('Uma visão moderna e progressiva de IA',
  parentCenter(ytable(
    frameBox(text('5. Consciência (awareness) &mdash; entende intenções, simula relações, cria senso de identidade').scale(0.8)).bg.round(6).fillColor('#EA9999').end,
    frameBox(text('4. Generativa &mdash; reconhece padrões e gera novo conteúdo').scale(0.8)).bg.round(6).fillColor('#F9CB9C').end,
    frameBox(text('3. Prescritiva &mdash; tira conclusões dos dados e recomenda ações').scale(0.8)).bg.round(6).fillColor('#FFE599').end,
    frameBox(text('2. Aprendizado de máquina &mdash; interpreta padrões e aprende com dados').scale(0.8)).bg.round(6).fillColor('#B6D7A8').end,
    frameBox(text('1. Baseada em regras &mdash; programada explicitamente com base em experiência/critérios existentes').scale(0.8)).bg.round(6).fillColor('#A4C2F4').end,
  _).ymargin(4).center()),
_));

prose(
  'IA é a capacidade de máquinas de memorizar e aprender com a experiência, pensar e criar, e ajudar a ampliar decisões em aplicações do mundo real.',
  'Essa pirâmide ilustra capacidades progressivamente mais sofisticadas, do nível 1 (mais comum, mais simples) ao nível 5 (ainda o menos alcançável hoje).',
_);

add(slide('Áreas tradicionais de IA (1/2)',
  headerList(bluebold('Symbolic AI / sistemas especialistas'), 'símbolos legíveis por humanos e regras explícitas'),
  headerList(bluebold('Machine Learning'), 'aprender padrões a partir de dados'),
  headerList(bluebold('Predictive Analytics'), 'prever resultados e tendências futuras'),
  headerList(bluebold('Processamento de Linguagem Natural (NLP)'), 'entender, interpretar e gerar linguagem humana'),
_));

add(slide('Áreas tradicionais de IA (2/2)',
  headerList(bluebold('Visão Computacional'), 'ver e interpretar o mundo visual'),
  headerList(bluebold('Planejamento e Otimização'), 'sequências de ações para atingir um objetivo'),
  headerList(bluebold('Voz&harr;texto'), 'reconhecimento e síntese de fala'),
  headerList(bluebold('Robótica'), 'IA + engenharia mecânica para tarefas físicas'),
_));

add(slide('Isso já virou padrão',
  ideiaChave('Toda lista de "tendências emergentes" envelhece rápido — o que segue era vanguarda há pouco tempo e hoje já é prática comum do dia a dia'),
_));

add(slide('Já é prática comum, não mais "fronteira"',
  headerList(bluebold('IA Generativa (Gen AI)'), 'texto, imagem, áudio, vídeo, código — já é ferramenta cotidiana, não mais novidade'),
  headerList(bluebold('IA agêntica / sistemas autônomos'), 'agentes que planejam em múltiplas etapas e usam ferramentas — de experimental a prática comum'),
  headerList(bluebold('Fusão multimodal'), 'processar texto, imagem, áudio e vídeo juntos já é como os modelos principais são construídos por padrão'),
_));

add(slide('Fronteiras se firmando (1/2)',
  headerList(bluebold('Modelos de raciocínio (test-time compute)'), 'treinados para "pensar antes de responder", gerando cadeias de raciocínio explícitas — conecta direto com dedução, indução e abdução vistas nesta aula'),
  headerList(bluebold('Neuro-simbólica / IA explicável'), 'combina lógica simbólica com redes neurais para gerar confiança'),
_));

add(slide('Fronteiras se firmando (2/2)',
  headerList(bluebold('IA para ciência'), 'acelerar descoberta científica (materiais, fármacos, clima)'),
  headerList(bluebold('AutoML'), 'automatizar o processo completo de construir e implantar modelos de IA'),
  headerList(bluebold('Quantum Machine Learning'), 'computação quântica para otimização e representação de dados'),
_));

////////////////////////////////////////////////////////////
roadmap(1);

add(slide('Conceitos fundamentais da IA',
  parentCenter(table(
    ['Representação do conhecimento', pause()],
    ['Raciocínio, lógica e inferência', pause()],
    ['Lidar com incerteza', pause()],
    ['Busca e otimização', pause()],
    ['Ética', pause()],
    ['Letramento em dados (data literacy)', pause()],
    ['Aprendizado', pause()],
    ['Percepção', pause()],
    ['Planejamento', pause()],
  _).xmargin(10).ymargin(2).scale(0.8)),
_));

add(slide('Raciocínio: a marca da inteligência',
  ideiaChave('Um dos marcos da inteligência é a capacidade de raciocinar', 'raciocínio nos permite resolver problemas; para construir máquinas inteligentes, precisamos automatizar o raciocínio'),
  pause(),
  definicao('Lógica', 'o estudo de como raciocinamos corretamente; dois objetivos principais: representar conhecimento do mundo e raciocinar com esse conhecimento'),
_));

add(slide('O que é conhecimento?',
  definicao('Conhecimento',
    'Declarações — fatos, informação ou descrições — consideradas verdadeiras ou corretas, ou pelo menos altamente prováveis de serem verdadeiras',
  _),
  pause(),
  exemplo('conhecimento simples', '"uma moeda de 10 centavos vale mais que uma de 5, e uma de 5 vale mais que uma de 1"'),
  bulletedText('Adquirido por experiência ou educação: percebendo, descobrindo ou aprendendo'),
_));

add(slide('Inferência',
  definicao('Inferência', 'uma conclusão alcançada com base em evidência e raciocínio'),
  pause(),
  stmt('Inferência estatística', 'tirar uma amostra da população maior e generalizar as conclusões de volta para a população inteira'),
_));

add(slide('A fábula dos três cegos e o elefante',
  bulletedText('O primeiro toca a tromba e acredita estar tocando uma cobra'),
  bulletedText('O segundo toca o flanco e conclui que é uma parede'),
  bulletedText('O terceiro segura a cauda e pensa ser um pedaço de corda'),
  pause(),
  ideiaChave('Evidência insuficiente + regras de raciocínio inadequadas levam a conclusões inválidas', 'daí a importância de ter evidência suficiente e boas regras de raciocínio'),
_));

add(slide('Raciocínio',
  definicao('Raciocínio', 'tirar conclusões ou inferências a partir de conhecimento conhecido ou assumido'),
  pause(),
  exemplo('silogismo',
    'Sabemos que uma moeda de 10 vale mais que uma de 5, e uma de 5 vale mais que uma de 1',
    'Por raciocínio, concluímos que uma moeda de 10 vale mais que uma de 1',
  _),
  pause(),
  lesson('Representação do conhecimento e raciocínio estão no núcleo de quase tudo que consideramos "IA"'),
_));

////////////////////////////////////////////////////////////
roadmap(2);

add(slide('Representação do conhecimento',
  definicao('Representação do Conhecimento (RC)',
    'O subcampo da IA dedicado a transformar informação do mundo real em um formato digital estruturado que uma máquina pode usar para realizar tarefas complexas',
  _),
_));

add(slide('Por que RC importa',
  headerList('Importante para',
    cat(greenbold('Raciocínio'), ': permite tirar novas conclusões a partir de conhecimento existente'),
    cat(greenbold('Aprendizado'), ': fornece estrutura para adquirir novo conhecimento'),
    cat(greenbold('Resolução de problemas'), ': permite aplicar informação estruturada a tarefas complexas'),
    cat(greenbold('Entendimento'), ': liga conceitos humanos ao processamento de máquina'),
  _),
_));

add(slide('Tipos de conhecimento (I)',
  headerList(bluebold('Declarativo (o quê)'), 'fatos e descrições estáticas — ex: "Paris é a capital da França"'),
  headerList(bluebold('Estrutural'), 'relações e hierarquias entre conceitos — ex: "um poodle é um cachorro, um cachorro é um mamífero"'),
  headerList(bluebold('Procedural (como)'), 'sequências de passos ou algoritmos — ex: resolver uma equação, fazer um bolo, dirigir'),
_));

add(slide('Tipos de conhecimento (II)',
  headerList(bluebold('Metaconhecimento'), 'conhecimento sobre o conhecimento — ex: saber se uma fonte é confiável (revista científica vs. blog)'),
  headerList(bluebold('Heurístico'), 'regras práticas, intuição de especialista — ex: "controlar o centro do tabuleiro" no xadrez'),
  headerList(bluebold('Temporal / espacial'), 'informação sobre tempo, espaço e movimento — crucial para veículos autônomos'),
_));

add(slide('Tipos de conhecimento (III)',
  headerList(bluebold('Senso comum'), 'fatos óbvios que humanos adquirem naturalmente — ex: "água é molhada", notoriamente difícil de formalizar'),
  headerList(bluebold('Específico de domínio'), 'informação altamente detalhada e restrita — ex: direito, finanças, biologia molecular'),
_));

add(slide('O gargalo do conhecimento',
  stmt('Transferir conhecimento humano para uma máquina é um dos maiores obstáculos da pesquisa em IA'),
  pause(),
  headerList('Conhecimento tácito e intuição',
    'Habilidades difíceis de verbalizar (equilibrar-se numa bicicleta, o "faro" de um médico para um diagnóstico raro)',
  _),
  pause(),
  headerList('Senso comum e o "problema do quadro" (frame problem)',
    'Humanos sabem, sem pensar, que ao mover uma xícara o café se move junto — máquinas não têm essa compreensão inata',
  _),
_));

add(slide('O gargalo do conhecimento (cont.)',
  headerList('Descompasso de formalização',
    'Conhecimento humano é "fuzzy"/probabilístico; sistemas tradicionais exigem lógica binária formal',
  _),
  pause(),
  headerList('Problema da ancoragem (grounding)',
    'Humanos entendem símbolos porque são ancorados na realidade física (sabemos o que é "vermelho" ou "quente"); máquinas lidam com símbolos sem ancoragem',
  _),
  pause(),
  headerList('Viés e subjetividade',
    'Ao transferir conhecimento, humanos também transferem seus vieses cognitivos e suposições culturais',
  _),
_));

add(slide('Ambiguidade linguística',
  stmt('Polissemia', cat('a palavra ', italics('"bank"'), ' pode significar uma instituição financeira ou a margem de um rio')),
  pause(),
  stmt('Pragmática', '"está frio aqui" pode ser um pedido indireto para fechar a janela — uma IA poderia interpretar isso só como um relato de temperatura'),
  pause(),
  exemplo('falácia por ambiguidade',
    '"uma moeda de 1 centavo é melhor que nada; nada é melhor que a paz mundial"',
    cat('&there4; ', redbold('"uma moeda de 1 centavo é melhor que a paz mundial"')), ' &mdash; claramente inválido!',
  _),
_));

prose(
  'A linguagem natural é imprecisa e depende muito de contexto, tom e cultura compartilhada.',
  'Na prática, seria necessária uma base de conhecimento impraticavelmente enorme para capturar todo esse contexto.',
  'Por isso precisamos de uma forma mais consistente e controlada de representar conhecimento.',
_);

add(slide('Rumo a representações formais',
  parentCenter(yseq(
    frameBox(xtable('Fatos em linguagem natural').margin(6).center()).bg.round(10).end, pause(),
    labeledDownArrow('mapeamento semântico', 26),
    frameBox(xtable('Representação formal').margin(6).center()).bg.round(10).end, pause(),
    labeledDownArrow('raciocínio formal', 26),
    frameBox(xtable('Conclusão formal').margin(6).center()).bg.round(10).end, pause(),
    labeledDownArrow('mapeamento semântico', 26),
    frameBox(xtable('Conclusão em linguagem natural').margin(6).center()).bg.round(10).end,
  _).center()).scale(0.75),
_));

add(slide('Estruturas de símbolo',
  exemplo('estrutura de símbolo', 'a estrutura <tt>blue(Monica-car)</tt> denota formalmente o fato de que "o carro da Monica é azul"'),
  pause(),
  bulletedText('Hoje o conhecimento é armazenado em listas, dicionários, arrays, data frames — em vez de cartões perfurados, como nos primórdios da IA'),
_));

add(slide('Propriedades de uma boa RC (1/2)',
  headerList(bluebold('Adequação representacional'), 'consegue representar todo o conhecimento necessário no domínio?'),
  headerList(bluebold('Adequação inferencial'), 'permite inferir novo conhecimento a partir dos fatos existentes?'),
  headerList(bluebold('Eficiência inferencial'), 'inferências podem ser feitas rápida e computacionalmente?'),
_));

add(slide('Propriedades de uma boa RC (2/2)',
  headerList(bluebold('Eficiência aquisicional'), 'permite adquirir novo conhecimento automaticamente?'),
  headerList(bluebold('Sintaxe e semântica claras'), 'expressões permitidas e seus significados são bem definidos?'),
  headerList(bluebold('Naturalidade'), 'é razoavelmente natural e fácil de usar para um ser humano?'),
_));

add(slide('Sintaxe vs. semântica',
  stmt('Sintaxe', 'a forma, gramática ou estrutura de expressões — quais expressões são permitidas'),
  parentCenter(table(
    [text('<tt>blue(Monica-car)</tt>'), 'OK'.fontcolor('green').bold()],
    [text('<tt>Monica-car(blue &amp; black)</tt>'), 'inválido'.fontcolor('red').bold()],
  _).xmargin(20)),
  pause(),
  stmt('Semântica', 'o significado das expressões'),
  bulletedText('<tt>blue(Monica-car)</tt> significa "o carro da Monica é azul" — não é uma instrução para pintá-lo de azul!'),
_));

add(slide('Naturalidade',
  stmt('Fato', 'se alguém tem dor de cabeça, deve tomar aspirina'),
  pause(),
  bulletedText(cat('Representação 1: <tt>if(x, h, a)</tt> &mdash; compacta, mas difícil de ler')),
  bulletedText(cat('Representação 2: <tt>IF symptom(X, headache)<br/>&nbsp;&nbsp;&nbsp;&nbsp;THEN medication(X, aspirin)</tt> &mdash; mais legível')),
  pause(),
  ideiaChave('Ambas são formalmente válidas, mas a naturalidade — o quão fácil é para humanos trabalharem com a representação — também importa'),
_));

add(slide('Estratégias de representação',
  headerList('Tradicionais / lógicas',
    'Representação lógica, regras de produção, redes semânticas, frames',
  _),
  pause(),
  headerList('Estruturadas / contextuais',
    'Ontologias, raciocínio baseado em casos, scripts, conhecimento procedural',
  _),
  pause(),
  headerList('Probabilísticas / modernas',
    'Modelos gráficos probabilísticos, representações vetoriais distribuídas, neuro-simbólicas',
  _),
_));

add(slide('Estratégias (1/11): representação lógica',
  definicao('Representação lógica', 'usa lógica proposicional ou de predicados para representar fatos e regras com inferências precisas'),
  pause(),
  exemplo('', '"se X é um pássaro e todo pássaro tem penas, então X tem penas"'),
  bulletedText('Uso: sistemas de IA jurídica que verificam se contratos cumprem leis estatutárias'),
_));

add(slide('Estratégias (2/11): regras de produção',
  definicao('Regras de produção', 'conhecimento como declarações se-então (if-condition, then-action)'),
  pause(),
  exemplo('', '"se febre e tosse, então considere gripe"'),
  bulletedText('Uso: comum em sistemas especialistas — ferramentas de diagnóstico médico que seguem protocolos clínicos'),
_));

add(slide('Estratégias (3/11): redes semânticas',
  definicao('Redes semânticas', 'grafos com conceitos como nós e relações como arestas'),
  pause(),
  exemplo('', '"pássaro é um animal"'),
  bulletedText('Criadas por Ross Quillian em 1966 — hoje sustentam os knowledge graphs modernos, como o do Google'),
_));

add(slide('Estratégias (4/11): frames',
  definicao('Frames', 'estruturas de dados para situações estereotipadas, com "slots" para atributos'),
  pause(),
  exemplo('', 'um frame de "quarto de hotel" com slots: cama = king-size, preço = $200, Wi-Fi = sim'),
  bulletedText('Criados por Marvin Minsky em 1975 — hoje sobrevivem como os schemas estruturados (JSON, classes de ontologia) do dia a dia'),
_));

add(slide('Estratégias (5/11): ontologias',
  definicao('Ontologias', 'vocabulário formal e compartilhado de conceitos e suas interdependências'),
  pause(),
  exemplo('', 'mapear genes, proteínas e interações de fármacos numa doença'),
  bulletedText('Uso: descoberta de fármacos — acelera a identificação de novos alvos terapêuticos'),
_));

add(slide('Estratégias (6/11): raciocínio por casos',
  definicao('Raciocínio baseado em casos', 'conhecimento como uma biblioteca de experiências passadas, não regras gerais'),
  pause(),
  exemplo('', 'usar 10.000 falhas estruturais passadas para prever se um novo projeto de ponte é seguro'),
  bulletedText('Surgiu nos anos 1980 com Roger Schank — hoje é essencialmente o que RAG (retrieval-augmented generation) faz, trocando similaridade feita à mão por embeddings'),
_));

add(slide('Estratégias (7/11): scripts',
  definicao('Scripts', 'um roteiro cronológico de ações esperadas em um contexto social específico'),
  pause(),
  exemplo('', 'os passos de uma transação em caixa eletrônico: inserir cartão, digitar senha, escolher valor'),
  bulletedText('Criados por Roger Schank e Robert Abelson em 1977 — hoje viraram os workflows de agentes de IA, sequências de passos predefinidos executadas por sistemas autônomos'),
_));

add(slide('Estratégias (8/11): procedural',
  definicao('Conhecimento procedural', 'armazena conhecimento como procedimentos ou algoritmos (receitas)'),
  pause(),
  exemplo('', 'como jogar xadrez'),
  bulletedText('Uso: robótica cirúrgica automatizada'),
_));

add(slide('Estratégias (9/11): PGMs',
  definicao('Modelos gráficos probabilísticos (PGMs)', 'usam lógica bayesiana para representar dependências condicionais e raciocinar sob incerteza'),
  pause(),
  exemplo('', '"dado que está nublado em 80% do tempo, há 60% de chance de chover em 2 horas"'),
  bulletedText('Uso: ferramentas de apoio à decisão clínica, oncologia personalizada'),
_));

add(slide('Estratégias (10/11): vetores distribuídos',
  definicao('Representações vetoriais distribuídas', 'codificam conhecimento como padrões numéricos (embeddings) em um espaço de alta dimensão'),
  pause(),
  exemplo('', 'a palavra "rei" fica matematicamente próxima de "rainha" e "realeza"'),
  bulletedText('Uso: base de redes neurais, deep learning e IA generativa'),
_));

add(slide('Estratégias (11/11): neuro-simbólico',
  definicao('Representações neuro-simbólicas', 'estratégias híbridas que combinam regras lógicas com reconhecimento de padrões de redes neurais'),
  pause(),
  exemplo('', 'uma rede neural reconhece uma placa de pare + uma regra lógica sabe que "pare" sempre significa parar'),
_));

add(slide('Neuro-simbólico: um uso prático',
  ideiaChave('compliance financeiro contra lavagem de dinheiro'),
  bulletedText('É preciso tanto a intuição de uma rede neural (detectar padrões sutis de fraude)'),
  bulletedText('quanto a trilha de auditoria transparente da lógica simbólica (justificar a decisão)'),
_));

add(slide('Da história ao presente',
  stmt('Muitas "técnicas antigas" de representação do conhecimento não morreram — migraram para uma tecnologia nova'),
  pause(),
  headerList(bluebold('Redes semânticas (1966)'), '&rarr; Knowledge Graphs'),
  headerList(bluebold('Frames (1975)'), '&rarr; Schemas estruturados (JSON, ontologias)'),
  headerList(bluebold('Scripts (1977)'), '&rarr; Workflows de agentes de IA'),
  headerList(bluebold('Raciocínio por casos (anos 1980)'), '&rarr; RAG (retrieval-augmented generation)'),
_));

add(slide('Por que elas caíram em desuso?',
  ideiaChave('Nas quatro, o padrão se repete: cada uma dependia de humanos codificarem manualmente toda a estrutura — regras, métricas de similaridade, slots, roteiros fixos — e isso não escala. É o mesmo "gargalo da engenharia do conhecimento" que já vimos nesta aula.'),
  pause(),
  bulletedText('Os sucessores (knowledge graphs, schemas, workflows de agentes, RAG) substituíram essa curadoria manual por estrutura aprendida automaticamente a partir de dados, em escala'),
_));

////////////////////////////////////////////////////////////
roadmap(3);

add(slide('Objetivos da lógica',
  stmt('Representar conhecimento do mundo e raciocinar com esse conhecimento'),
  pause(),
  bulletedText('Uma lógica tem, quase por definição, sintaxe e semântica bem definidas, e se preocupa com inferências que preservam a verdade'),
  bulletedText('O termo "lógica" geralmente se refere à lógica proposicional ou à lógica de predicados de primeira ordem (cobertas em outras aulas)'),
_));

add(slide('Argumento lógico',
  definicao('Argumento lógico', 'um conjunto finito de declarações — premissas (fatos, conhecimento, evidência de apoio) e uma conclusão'),
  pause(),
  exemplo('argumento',
    'Premissa 1: se você dormiu demais, vai se atrasar',
    'Premissa 2: você não se atrasou',
    cat('&there4; Conclusão: você não dormiu demais'),
  _),
  bulletedText('A conclusão costuma ser identificada pelo símbolo "portanto" (&there4;, três pontos)'),
_));

add(slide('Argumentos válidos vs. inválidos',
  definicao('Validade', 'a conclusão deve ser verdadeira SE as premissas forem verdadeiras — é uma questão de forma/estrutura, não da verdade real das premissas'),
  pause(),
  bulletedText(cat('"Se dormiu demais, atrasa. Não atrasou. &there4; Não dormiu demais." &mdash; ', 'Válido'.fontcolor('green').bold())),
  bulletedText(cat('"Se dormiu demais, atrasa. Não dormiu demais. &there4; Não atrasou." &mdash; ', 'Inválido'.fontcolor('red').bold())),
  bulletedText(cat('"Se está na França, está na Europa. Não está na Europa. &there4; Não está na França." &mdash; ', 'Válido'.fontcolor('green').bold())),
  bulletedText(cat('"Se está na França, está na Europa. Não está na França. &there4; Não está na Europa." &mdash; ', 'Inválido'.fontcolor('red').bold())),
_));

prose(
  'O segundo e o quarto exemplo são inválidos pelo mesmo motivo: existem outras formas de se atrasar sem ter dormido demais,',
  'assim como existem outras formas de estar na Europa sem estar na França. Esse é o erro lógico chamado "afirmar o consequente" / "negar o antecedente".',
_);

add(slide('Corretos (sound) vs. incorretos (unsound)',
  definicao('Correção (soundness)', 'um argumento válido cujas premissas também são de fato verdadeiras no mundo real — forma perfeita + precisão factual'),
  pause(),
  bulletedText(cat('"Se você lê isto, não é analfabeto. Você está lendo isto. &there4; Não é analfabeto." &mdash; ', 'Válido e correto'.fontcolor('green').bold())),
  bulletedText(cat('"Todo lógico é milionário. Jen é lógica. &there4; Jen é milionária." &mdash; ', 'Válido, mas incorreto'.fontcolor('orange').bold())),
  bulletedText(cat('"Todo milionário come bem. Sam come bem. &there4; Sam é milionário." &mdash; ', 'Inválido e incorreto'.fontcolor('red').bold())),
_));

add(slide('Lógica silogística (Aristóteles)',
  bulletedText('Letras maiúsculas: categorias gerais &nbsp;&nbsp;|&nbsp;&nbsp; letras minúsculas: indivíduos específicos'),
  pause(),
  exemplo('conversão para linguagem silogística',
    '"lógicos" &rarr; L (categoria) &nbsp;&nbsp; "inteligentes" &rarr; S (categoria) &nbsp;&nbsp; "Jen" &rarr; u (indivíduo)',
  _),
  pause(),
  stmt('Fórmulas bem formadas', 'usam cinco conectores: all, no, some, is, not'),
  parentCenter(table(
    ['All A is B', 'Some A is B', 'X is A', 'X is Y'],
    ['No A is B', 'Some A is not B', 'X is not A', 'X is not Y'],
  _).xmargin(15).ymargin(4).scale(0.7)),
_));

add(slide('Visualizando com diagramas de Venn',
  parentCenter(xtable(
    ytable(
      overlay(
        circle(65).strokeColor('black').strokeWidth(2).fillColor('white'),
        circle(30).strokeColor('black').strokeWidth(2).fillColor('#A4C2F4').shiftBy(-25, 0),
        text('B').shiftBy(35, -55),
        text('A').shiftBy(-32, -3),
      ),
      bold('All A is B'),
    _).center(),
    ytable(
      overlay(
        circle(40).strokeColor('black').strokeWidth(2).fillColor('#A4C2F4'),
        circle(40).strokeColor('black').strokeWidth(2).fillColor('#F9CB9C').shiftBy(105, 0),
        text('A').shiftBy(-5, -3),
        text('B').shiftBy(100, -3),
      ),
      bold('No A is B'),
    _).center(),
    ytable(
      overlay(
        circle(45).strokeColor('black').strokeWidth(2).fillColor('#A4C2F4'),
        circle(45).strokeColor('black').strokeWidth(2).fillColor('#F9CB9C').shiftBy(55, 0),
        text('A').shiftBy(-25, -3),
        text('B').shiftBy(50, -3),
      ),
      bold('Some A is B'),
    _).center(),
  _).margin(30).center()),
_));

add(slide('Silogismo',
  definicao('Silogismo', 'um argumento com duas ou mais fórmulas bem formadas em que cada letra ocorre duas vezes, formando uma cadeia'),
  pause(),
  exemplo('silogismo válido',
    'Premissa maior: All L is S &nbsp; (todo lógico é inteligente)',
    'Premissa menor: u is L &nbsp; (Jen é lógica)',
    cat('&there4; Conclusão: u is S &nbsp; (Jen é inteligente)'),
  _),
_));

add(slide('Silogismo e a matemática',
  ideiaChave('É análogo à propriedade transitiva da matemática: se a = b e b = c, então a = c'),
_));

add(slide('O "teste da estrela" para validade',
  headerList('Passo 1',
    'Identifique letras "distribuídas": qualquer letra depois de "no"/"not", e a primeira letra depois de "all" (mas não a segunda)',
  _),
  pause(),
  headerList('Passo 2',
    'Marque com estrela as letras das premissas que são distribuídas, e as letras da conclusão que NÃO são',
  _),
  pause(),
  stmt('Regra de validade', 'o silogismo é válido se toda letra maiúscula é estrelada exatamente uma vez, e há exatamente uma estrela do lado direito de cada linha'),
_));

add(slide('Entimema',
  definicao('Entimema', 'um argumento em que a premissa maior fica implícita (não dita), mas a conclusão ainda é sustentada por ela'),
  pause(),
  exemplo('entimema',
    'Enunciado: "ela deve ser uma boa aluna, já que está na lista do reitor"',
    'Conclusão: ela deve ser uma boa aluna',
    'Premissa menor (dita): ela está na lista do reitor',
    'Premissa maior (implícita): todo aluno na lista do reitor é bom',
  _),
_));

////////////////////////////////////////////////////////////
roadmap(4);

add(slide('Quatro tipos de raciocínio',
  parentCenter(table(
    ['Dedutivo'.bold(), 'teoria &rarr; hipótese &rarr; observação &rarr; conclusão certa'],
    ['Indutivo'.bold(), 'observações &rarr; padrão &rarr; conclusão provável (hipótese)'],
    ['Abdutivo'.bold(), 'observações incompletas &rarr; hipóteses &rarr; melhor explicação'],
    ['Analógico'.bold(), 'observações específicas &rarr; semelhanças &rarr; hipótese por comparação'],
  _).xmargin(15).ymargin(8).scale(0.78)),
  pause(),
  stmt('A maior parte da pesquisa em IA até hoje usa principalmente raciocínio dedutivo e indutivo'),
_));

add(slide('Raciocínio dedutivo',
  definicao('Raciocínio dedutivo', 'aplica princípios/regras gerais para chegar a uma conclusão específica e certa &mdash; "de cima para baixo"'),
  pause(),
  exemplo('exemplo médico',
    'Regra geral: todo paciente com a mutação X é alérgico a penicilina',
    'Caso específico: o paciente A tem a mutação X',
    cat('&there4; Conclusão certa: o paciente A é alérgico a penicilina'),
  _),
_));

add(slide('Raciocínio dedutivo: uso em IA',
  bulletedText('Sistemas especialistas e softwares baseados em regras'),
  bulletedText('Onde segurança e certeza nas conclusões são essenciais'),
_));

add(slide('Raciocínio indutivo',
  definicao('Raciocínio indutivo', 'observa casos específicos, identifica um padrão, e generaliza uma regra &mdash; "de baixo para cima"; a conclusão é no máximo provável, nunca garantida'),
  pause(),
  exemplo('exemplo médico',
    'Observação: em um estudo com 10.000 pessoas, 95% das que tinham o biomarcador X responderam bem ao medicamento Y',
    cat('&there4; Hipótese: pessoas com o biomarcador X geralmente respondem bem ao medicamento Y'),
  _),
_));

add(slide('Raciocínio indutivo: cuidado',
  ideiaChave('O raciocínio indutivo é a base do machine learning — mas atenção: não é o mesmo que "indução matemática" (que na verdade é uma forma de dedução!)'),
_));

add(slide('Silogismo estatístico',
  exemplo('trilha',
    '90% dos abrigos da Appalachian Trail têm água',
    'Rocky Gap é um abrigo da Appalachian Trail',
    cat('&there4; É 90% provável que Rocky Gap tenha água'),
  _),
  pause(),
  stmt('Força do vínculo premissa&rarr;conclusão', 'forte ou fraco (em vez de válido/inválido)'),
  stmt('Confiabilidade das premissas', 'cogente ou incogente (em vez de verdadeiro/falso)'),
_));

add(slide('Dedução vs. indução',
  parentCenter(table(
    [nil(), 'Dedutivo'.bold(), 'Indutivo'.bold()],
    ['Direção', 'geral &rarr; específico', 'específico &rarr; geral'],
    ['Certeza', 'certeza (se premissas verdadeiras)', 'apenas probabilidade'],
    ['Estatística', 'população conhecida &rarr; conclusão', 'amostra &rarr; hipótese sobre população'],
    ['Ensino', 'professor apresenta a regra geral', 'aluno percebe o padrão sozinho'],
    ['Qualidade', 'válido / inválido, correto / incorreto', 'forte / fraco, cogente / incogente'],
  _).xmargin(15).ymargin(4).scale(0.68)),
_));

add(slide('Raciocínio abdutivo',
  definicao('Raciocínio abdutivo', 'parte de observações incompletas e busca a explicação mais provável &mdash; "raciocínio de detetive"'),
  pause(),
  exemplo('exemplo médico',
    'Observação: paciente com febre alta, rigidez no pescoço e dor de cabeça',
    'Hipóteses possíveis: gripe, meningite, estresse',
    cat('&there4; Melhor explicação a investigar primeiro (dada a gravidade): meningite'),
  _),
_));

add(slide('Raciocínio abdutivo: uso em IA',
  bulletedText('Sistemas de diagnóstico e solução de problemas com dados ruidosos ou incompletos'),
_));

add(slide('Raciocínio analógico',
  definicao('Raciocínio analógico', 'se duas coisas são parecidas de formas conhecidas, provavelmente são parecidas de outras formas desconhecidas também'),
  pause(),
  exemplo('exemplo médico',
    'Observação: um vírus recém-descoberto tem estrutura proteica similar à da gripe',
    cat('&there4; Hipótese: antivirais de gripe podem inibi-lo'),
  _),
_));

add(slide('Raciocínio analógico: uso em IA',
  bulletedText('Raciocínio baseado em casos: buscar pacientes passados semelhantes para sugerir um plano de tratamento'),
_));

add(slide('Ponte com hoje: modelos de raciocínio',
  definicao('Modelo de raciocínio (reasoning model)', 'treinado para gerar uma cadeia de passos explícita — chain-of-thought — antes de responder, em vez de responder direto; ex: o1/o3 (OpenAI), DeepSeek-R1, "extended thinking" (Claude)'),
_));

add(slide('Todos os tipos de raciocínio, em ação',
  headerList(bluebold('Abdução'), 'para formar hipóteses sobre o que o problema está realmente pedindo'),
  headerList(bluebold('Dedução'), 'para encadear passos lógicos a partir dessas hipóteses'),
  headerList(bluebold('Indução'), 'os padrões generalizados durante o treinamento moldam quais passos "parecem certos"'),
_));

add(slide('Pensar mais, responder melhor',
  ideiaChave('"Pensar mais antes de responder" (test-time compute) tende a melhorar a qualidade da resposta — um eco direto do que esta aula chamou de raciocínio'),
_));

////////////////////////////////////////////////////////////

add(summarySlide('Resumo',
  bulletedText('IA é um termo amplo que engloba e se sobrepõe a vários campos, incluindo machine learning'),
  bulletedText('Conceitos fundamentais: representação do conhecimento, raciocínio, lógica, incerteza, busca e otimização'),
  bulletedText('Há muitas estratégias de representação do conhecimento, cada uma com seus trade-offs'),
  bulletedText('A lógica oferece formas bem estabelecidas de representar e raciocinar com conhecimento'),
  bulletedText('Quatro abordagens de raciocínio: dedutivo, indutivo, abdutivo e analógico'),
_));

////////////////////////////////////////////////////////////
// Perguntas de revisão: uma pergunta -> slide só com a pergunta; a próxima -> a MESMA pergunta
// + resposta. Blocos são reconstruídos do zero em cada slide (não reusados) — um bloco sfig já
// "congelado" (freeze()) numa slide não deve ser reencaixado em outra.
function resposta(txt) { return blockquote({title: xtable(image('images/thumbs-up.jpg').width(50), redbold('Resposta')).margin(10).center(), contents: [txt].map(wrapContent)}); }
function qBlock(q) { return parentCenter(frameBox(text(q).width(600)).bg.round(10).end); }
function qa(n, q, a) {
  add(slide('Pergunta ' + n, qBlock(q)));
  add(slide('Pergunta ' + n, qBlock(q), resposta(a)));
}

add(dividerSlide(parentCenter(xtable(image('images/light-bulb.jpg').width(80), italics('Perguntas de revisão')).center().margin(10))));

qa(1, 'Qual a diferença fundamental entre Inteligência Artificial e Machine Learning?',
  'Machine Learning é um subcampo da IA — a estratégia de aprender padrões a partir de dados. IA é o campo inteiro, e inclui abordagens que não usam aprendizado de máquina, como sistemas baseados em regras.');

qa(2, 'Coloque em ordem, do mais abrangente ao mais específico: ChatGPT, Deep Learning, IA, IA Generativa, Aprendizado de Máquina, LLMs.',
  'IA &rarr; Aprendizado de Máquina &rarr; Deep Learning &rarr; IA Generativa &rarr; Grandes Modelos de Linguagem (LLMs) &rarr; ChatGPT.');

qa(3, 'Por que listas de "fronteiras emergentes" em IA envelhecem tão rápido?',
  'Porque o ritmo de adoção é rápido: o que é experimental hoje vira prática comum em poucos anos — como aconteceu com IA generativa e IA agêntica.');

qa(4, 'Qual a diferença entre conhecimento e inferência?',
  'Conhecimento são fatos ou declarações consideradas verdadeiras. Inferência é o processo de chegar a uma conclusão nova a partir desse conhecimento e de raciocínio.');

qa(5, 'O que a fábula dos três cegos e o elefante ilustra sobre raciocínio?',
  'Que evidência insuficiente, mesmo com raciocínio correto, leva a conclusões erradas — cada cego raciocinou bem a partir do que sentiu, mas todos erraram o todo.');

qa(6, 'Qual a diferença entre conhecimento declarativo e conhecimento procedural?',
  'Declarativo é o "o quê" — fatos estáticos (ex: Paris é a capital da França). Procedural é o "como" — sequências de passos para realizar uma tarefa (ex: como dirigir).');

qa(7, 'O que é o "gargalo da engenharia do conhecimento"?',
  'A dificuldade fundamental de transferir conhecimento humano — muitas vezes tácito, ambíguo ou dependente de contexto — para uma forma que uma máquina consiga usar.');

qa(8, 'O que é o "problema do quadro" (frame problem)?',
  'A dificuldade de dizer a uma máquina tudo o que NÃO muda quando uma ação acontece — humanos sabem sem pensar que mover uma xícara move o café junto; máquinas não têm essa noção automática.');

qa(9, 'Qual a diferença entre sintaxe e semântica numa representação de conhecimento?',
  'Sintaxe é a forma — quais expressões são permitidas. Semântica é o significado — o que essas expressões realmente representam.');

qa(10, 'Se duas representações são formalmente equivalentes, por que a "naturalidade" de uma delas ainda importa?',
  'Porque uma representação difícil de ler ou escrever para humanos, mesmo que correta, atrapalha quem precisa criar, revisar ou depurar o sistema.');

qa(11, 'Qual a diferença entre um argumento válido e um argumento correto (sound)?',
  'Válido é sobre a forma: a conclusão segue das premissas, sejam elas verdadeiras ou não. Correto exige validade E que as premissas sejam de fato verdadeiras.');

qa(12, 'Um argumento pode ser válido mas incorreto (unsound) ao mesmo tempo? Dê um exemplo.',
  'Sim: "todo lógico é milionário; Jen é lógica; logo Jen é milionária" — a estrutura é válida, mas a premissa é falsa, então o argumento é incorreto.');

qa(13, 'O que é um entimema?',
  'Um argumento em que uma premissa (geralmente a maior) fica implícita, não dita, mas a conclusão continua sendo sustentada por ela.');

qa(14, 'O que é um silogismo, e como ele se relaciona com a propriedade transitiva da matemática?',
  'Um argumento de duas premissas onde cada letra aparece duas vezes, formando uma cadeia — assim como se a = b e b = c, então a = c.');

qa(15, 'Qual a diferença entre raciocínio dedutivo e indutivo?',
  'Dedutivo vai do geral para o específico e dá certeza (se as premissas forem verdadeiras). Indutivo vai do específico para o geral e só dá probabilidade.');

qa(16, 'Por que "indução matemática", apesar do nome, é na verdade uma forma de dedução?',
  'Porque ela aplica um princípio geral (o passo indutivo) com certeza lógica a partir de premissas — exatamente a estrutura de um argumento dedutivo, não uma generalização probabilística.');

qa(17, 'Qual a diferença entre raciocínio abdutivo e indutivo?',
  'Indutivo generaliza um padrão a partir de muitas observações. Abdutivo parte de poucas observações incompletas e busca a explicação mais provável — como um detetive.');

qa(18, 'Como os "modelos de raciocínio" atuais (test-time compute) se conectam com os quatro tipos clássicos de raciocínio vistos nesta aula?',
  'Eles usam abdução para formular hipóteses sobre o problema, dedução para encadear passos lógicos, e indução (dos padrões aprendidos no treino) para julgar quais passos "parecem certos".');

qa(19, 'Por que técnicas clássicas de RC como redes semânticas, frames, scripts e raciocínio por casos caíram em desuso — e o que os sucessores modernos fizeram de diferente?',
  'Todas dependiam de humanos codificarem a estrutura manualmente — regras, similaridade, slots, roteiros — o que não escala (o gargalo da engenharia do conhecimento). Os sucessores trocaram essa curadoria manual por estrutura aprendida automaticamente a partir de dados.');

add(slide(null,
  parentCenter(image('images/robot-thinker.jpg').width(120)),
  parentCenter(italics('Baseado na aula "Introduction to Artificial Intelligence" de Ryan Urbanowicz.')),
  parentCenter('Fique cético, curioso e criativo.'.bold()),
_));

initializeLecture();
