export interface Question {
  id: number;
  question: string;
  questions?: {
    it: string;
    en: string;
    es: string;
    pt: string;
    fr: string;
  };
  options: string[];
  optionsTranslated?: {
    it: string[];
    en: string[];
    es: string[];
    pt: string[];
    fr: string[];
  };
  correctAnswer: number;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  explanation?: string;
  explanations?: {
    it: string;
    en: string;
    es: string;
    pt: string;
    fr: string;
  };
  reference?: string;
}

// Helper function to create a question with all translations
const createQuestion = (
  id: number,
  questionIT: string,
  questionEN: string,
  questionES: string,
  questionPT: string,
  questionFR: string,
  optionsIT: string[],
  optionsEN: string[],
  optionsES: string[],
  optionsPT: string[],
  optionsFR: string[],
  correctAnswer: number,
  category: string,
  difficulty: "easy" | "medium" | "hard",
  explanationIT: string,
  explanationEN: string,
  explanationES: string,
  explanationPT: string,
  explanationFR: string,
  reference: string
): Question => ({
  id,
  question: questionIT,
  questions: { it: questionIT, en: questionEN, es: questionES, pt: questionPT, fr: questionFR },
  options: optionsIT,
  optionsTranslated: { it: optionsIT, en: optionsEN, es: optionsES, pt: optionsPT, fr: optionsFR },
  correctAnswer,
  category,
  difficulty,
  explanation: explanationIT,
  explanations: { it: explanationIT, en: explanationEN, es: explanationES, pt: explanationPT, fr: explanationFR },
  reference,
});

export const questions: Question[] = [
  // ============= ANTICO TESTAMENTO (100 questions) =============
  createQuestion(1, "Chi fu il primo uomo creato da Dio?", "Who was the first man created by God?", "¿Quién fue el primer hombre creado por Dios?", "Quem foi o primeiro homem criado por Deus?", "Qui fut le premier homme créé par Dieu?",
    ["Abramo", "Adamo", "Noè", "Mosè"], ["Abraham", "Adam", "Noah", "Moses"], ["Abraham", "Adán", "Noé", "Moisés"], ["Abraão", "Adão", "Noé", "Moisés"], ["Abraham", "Adam", "Noé", "Moïse"],
    1, "Antico Testamento", "easy", "Adamo fu il primo uomo creato da Dio dalla polvere della terra. Il suo nome significa 'uomo' o 'fatto dalla terra'.", "Adam was the first man created by God from the dust of the ground. His name means 'man' or 'made from earth'.", "Adán fue el primer hombre creado por Dios del polvo de la tierra. Su nombre significa 'hombre' o 'hecho de tierra'.", "Adão foi o primeiro homem criado por Deus do pó da terra. Seu nome significa 'homem' ou 'feito da terra'.", "Adam fut le premier homme créé par Dieu à partir de la poussière de la terre. Son nom signifie 'homme' ou 'fait de terre'.", "Genesi 2:7"),

  createQuestion(2, "Quanti giorni e notti durò il diluvio universale?", "How many days and nights did the flood last?", "¿Cuántos días y noches duró el diluvio?", "Quantos dias e noites durou o dilúvio?", "Combien de jours et de nuits a duré le déluge?",
    ["30 giorni", "40 giorni", "50 giorni", "60 giorni"], ["30 days", "40 days", "50 days", "60 days"], ["30 días", "40 días", "50 días", "60 días"], ["30 dias", "40 dias", "50 dias", "60 dias"], ["30 jours", "40 jours", "50 jours", "60 jours"],
    1, "Antico Testamento", "easy", "Piovve per 40 giorni e 40 notti. Il numero 40 appare spesso nella Bibbia come periodo di prova o purificazione.", "It rained for 40 days and 40 nights. The number 40 appears often in the Bible as a period of testing or purification.", "Llovió durante 40 días y 40 noches. El número 40 aparece a menudo en la Biblia como período de prueba o purificación.", "Choveu por 40 dias e 40 noites. O número 40 aparece frequentemente na Bíblia como período de provação ou purificação.", "Il a plu pendant 40 jours et 40 nuits. Le nombre 40 apparaît souvent dans la Bible comme période d'épreuve ou de purification.", "Genesi 7:12"),

  createQuestion(3, "Chi ricevette le Tavole della Legge sul Monte Sinai?", "Who received the Tablets of the Law on Mount Sinai?", "¿Quién recibió las Tablas de la Ley en el Monte Sinaí?", "Quem recebeu as Tábuas da Lei no Monte Sinai?", "Qui a reçu les Tables de la Loi sur le Mont Sinaï?",
    ["Abramo", "Davide", "Mosè", "Elia"], ["Abraham", "David", "Moses", "Elijah"], ["Abraham", "David", "Moisés", "Elías"], ["Abraão", "Davi", "Moisés", "Elias"], ["Abraham", "David", "Moïse", "Élie"],
    2, "Antico Testamento", "easy", "Mosè ricevette i Dieci Comandamenti direttamente da Dio sul Monte Sinai, scritti su tavole di pietra.", "Moses received the Ten Commandments directly from God on Mount Sinai, written on stone tablets.", "Moisés recibió los Diez Mandamientos directamente de Dios en el Monte Sinaí, escritos en tablas de piedra.", "Moisés recebeu os Dez Mandamentos diretamente de Deus no Monte Sinai, escritos em tábuas de pedra.", "Moïse a reçu les Dix Commandements directement de Dieu sur le Mont Sinaï, écrits sur des tables de pierre.", "Esodo 31:18"),

  createQuestion(4, "Chi sconfisse Golia con una fionda?", "Who defeated Goliath with a sling?", "¿Quién derrotó a Goliat con una honda?", "Quem derrotou Golias com uma funda?", "Qui a vaincu Goliath avec une fronde?",
    ["Samuele", "Saul", "Davide", "Giosuè"], ["Samuel", "Saul", "David", "Joshua"], ["Samuel", "Saúl", "David", "Josué"], ["Samuel", "Saul", "Davi", "Josué"], ["Samuel", "Saül", "David", "Josué"],
    2, "Antico Testamento", "easy", "Il giovane Davide sconfisse il gigante filisteo Golia con una sola pietra e una fionda, dimostrando che la fede in Dio supera la forza fisica.", "Young David defeated the Philistine giant Goliath with a single stone and a sling, showing that faith in God overcomes physical strength.", "El joven David derrotó al gigante filisteo Goliat con una sola piedra y una honda, demostrando que la fe en Dios supera la fuerza física.", "O jovem Davi derrotou o gigante filisteu Golias com uma única pedra e uma funda, mostrando que a fé em Deus supera a força física.", "Le jeune David a vaincu le géant philistin Goliath avec une seule pierre et une fronde, montrant que la foi en Dieu surmonte la force physique.", "1 Samuele 17:50"),

  createQuestion(5, "Quale profeta fu inghiottito da un grande pesce?", "Which prophet was swallowed by a great fish?", "¿Qué profeta fue tragado por un gran pez?", "Qual profeta foi engolido por um grande peixe?", "Quel prophète a été avalé par un grand poisson?",
    ["Elia", "Eliseo", "Giona", "Isaia"], ["Elijah", "Elisha", "Jonah", "Isaiah"], ["Elías", "Eliseo", "Jonás", "Isaías"], ["Elias", "Eliseu", "Jonas", "Isaías"], ["Élie", "Élisée", "Jonas", "Isaïe"],
    2, "Antico Testamento", "easy", "Giona fuggì dalla chiamata di Dio e fu inghiottito da un grande pesce, dove rimase tre giorni e tre notti prima di essere rigettato.", "Jonah fled from God's call and was swallowed by a great fish, where he remained three days and three nights before being spit out.", "Jonás huyó del llamado de Dios y fue tragado por un gran pez, donde permaneció tres días y tres noches antes de ser expulsado.", "Jonas fugiu do chamado de Deus e foi engolido por um grande peixe, onde permaneceu três dias e três noites antes de ser cuspido.", "Jonas a fui l'appel de Dieu et a été avalé par un grand poisson, où il est resté trois jours et trois nuits avant d'être recraché.", "Giona 1:17"),

  createQuestion(6, "Chi costruì l'arca secondo l'ordine di Dio?", "Who built the ark according to God's command?", "¿Quién construyó el arca según el mandato de Dios?", "Quem construiu a arca segundo a ordem de Deus?", "Qui a construit l'arche selon l'ordre de Dieu?",
    ["Abramo", "Mosè", "Noè", "Giacobbe"], ["Abraham", "Moses", "Noah", "Jacob"], ["Abraham", "Moisés", "Noé", "Jacob"], ["Abraão", "Moisés", "Noé", "Jacó"], ["Abraham", "Moïse", "Noé", "Jacob"],
    2, "Antico Testamento", "easy", "Noè costruì l'arca seguendo le istruzioni precise di Dio per salvare la sua famiglia e gli animali dal diluvio.", "Noah built the ark following God's precise instructions to save his family and animals from the flood.", "Noé construyó el arca siguiendo las instrucciones precisas de Dios para salvar a su familia y los animales del diluvio.", "Noé construiu a arca seguindo as instruções precisas de Deus para salvar sua família e os animais do dilúvio.", "Noé a construit l'arche en suivant les instructions précises de Dieu pour sauver sa famille et les animaux du déluge.", "Genesi 6:14-22"),

  createQuestion(7, "Quale animale parlò a Balaam?", "Which animal spoke to Balaam?", "¿Qué animal habló a Balaam?", "Qual animal falou com Balaão?", "Quel animal a parlé à Balaam?",
    ["Un serpente", "Un asino", "Un leone", "Un corvo"], ["A serpent", "A donkey", "A lion", "A raven"], ["Una serpiente", "Un burro", "Un león", "Un cuervo"], ["Uma serpente", "Um jumento", "Um leão", "Um corvo"], ["Un serpent", "Un âne", "Un lion", "Un corbeau"],
    1, "Antico Testamento", "medium", "L'asina di Balaam parlò miracolosamente per avvertirlo dell'angelo di Dio sulla strada. Fu un intervento divino unico.", "Balaam's donkey spoke miraculously to warn him of God's angel on the road. It was a unique divine intervention.", "La burra de Balaam habló milagrosamente para advertirle del ángel de Dios en el camino. Fue una intervención divina única.", "A jumenta de Balaão falou milagrosamente para avisá-lo do anjo de Deus na estrada. Foi uma intervenção divina única.", "L'ânesse de Balaam a parlé miraculeusement pour l'avertir de l'ange de Dieu sur la route. C'était une intervention divine unique.", "Numeri 22:28"),

  createQuestion(8, "Chi era la moglie di Isacco?", "Who was Isaac's wife?", "¿Quién era la esposa de Isaac?", "Quem era a esposa de Isaque?", "Qui était la femme d'Isaac?",
    ["Sara", "Rebecca", "Rachele", "Lia"], ["Sarah", "Rebecca", "Rachel", "Leah"], ["Sara", "Rebeca", "Raquel", "Lea"], ["Sara", "Rebeca", "Raquel", "Lia"], ["Sara", "Rebecca", "Rachel", "Léa"],
    1, "Antico Testamento", "easy", "Rebecca fu scelta come moglie per Isacco attraverso la guida divina, quando il servo di Abramo la incontrò al pozzo.", "Rebecca was chosen as Isaac's wife through divine guidance, when Abraham's servant met her at the well.", "Rebeca fue elegida como esposa de Isaac a través de la guía divina, cuando el siervo de Abraham la encontró en el pozo.", "Rebeca foi escolhida como esposa de Isaque através da orientação divina, quando o servo de Abraão a encontrou no poço.", "Rebecca a été choisie comme épouse d'Isaac par la guidance divine, quand le serviteur d'Abraham l'a rencontrée au puits.", "Genesi 24:67"),

  createQuestion(9, "Quante piaghe mandò Dio sull'Egitto?", "How many plagues did God send upon Egypt?", "¿Cuántas plagas envió Dios sobre Egipto?", "Quantas pragas Deus enviou sobre o Egito?", "Combien de fléaux Dieu a-t-il envoyés sur l'Égypte?",
    ["7", "9", "10", "12"], ["7", "9", "10", "12"], ["7", "9", "10", "12"], ["7", "9", "10", "12"], ["7", "9", "10", "12"],
    2, "Antico Testamento", "easy", "Dio mandò 10 piaghe sull'Egitto per convincere il Faraone a liberare il popolo d'Israele dalla schiavitù.", "God sent 10 plagues upon Egypt to convince Pharaoh to release the people of Israel from slavery.", "Dios envió 10 plagas sobre Egipto para convencer al Faraón de liberar al pueblo de Israel de la esclavitud.", "Deus enviou 10 pragas sobre o Egito para convencer o Faraó a libertar o povo de Israel da escravidão.", "Dieu a envoyé 10 fléaux sur l'Égypte pour convaincre Pharaon de libérer le peuple d'Israël de l'esclavage.", "Esodo 7-12"),

  createQuestion(10, "Chi fu gettato nella fossa dei leoni?", "Who was thrown into the lions' den?", "¿Quién fue arrojado al foso de los leones?", "Quem foi lançado na cova dos leões?", "Qui a été jeté dans la fosse aux lions?",
    ["Mosè", "Daniele", "Geremia", "Ezechiele"], ["Moses", "Daniel", "Jeremiah", "Ezekiel"], ["Moisés", "Daniel", "Jeremías", "Ezequiel"], ["Moisés", "Daniel", "Jeremias", "Ezequiel"], ["Moïse", "Daniel", "Jérémie", "Ézéchiel"],
    1, "Antico Testamento", "easy", "Daniele fu gettato nella fossa dei leoni per aver pregato Dio, ma Dio chiuse le bocche dei leoni e lo salvò.", "Daniel was thrown into the lions' den for praying to God, but God shut the lions' mouths and saved him.", "Daniel fue arrojado al foso de los leones por orar a Dios, pero Dios cerró las bocas de los leones y lo salvó.", "Daniel foi lançado na cova dos leões por orar a Deus, mas Deus fechou as bocas dos leões e o salvou.", "Daniel a été jeté dans la fosse aux lions pour avoir prié Dieu, mais Dieu a fermé les gueules des lions et l'a sauvé.", "Daniele 6:16-22"),

  createQuestion(11, "Quale città le cui mura crollarono al suono delle trombe?", "Which city's walls fell at the sound of trumpets?", "¿Qué ciudad sus murallas cayeron al sonido de las trompetas?", "Qual cidade cujas muralhas caíram ao som das trombetas?", "Quelle ville dont les murs sont tombés au son des trompettes?",
    ["Gerusalemme", "Babilonia", "Gerico", "Ninive"], ["Jerusalem", "Babylon", "Jericho", "Nineveh"], ["Jerusalén", "Babilonia", "Jericó", "Nínive"], ["Jerusalém", "Babilônia", "Jericó", "Nínive"], ["Jérusalem", "Babylone", "Jéricho", "Ninive"],
    2, "Antico Testamento", "easy", "Le mura di Gerico crollarono dopo che gli Israeliti marciarono intorno alla città per sette giorni e suonarono le trombe.", "The walls of Jericho fell after the Israelites marched around the city for seven days and blew their trumpets.", "Las murallas de Jericó cayeron después de que los israelitas marcharon alrededor de la ciudad durante siete días y tocaron las trompetas.", "As muralhas de Jericó caíram depois que os israelitas marcharam ao redor da cidade por sete dias e tocaram as trombetas.", "Les murs de Jéricho sont tombés après que les Israélites ont marché autour de la ville pendant sept jours et ont sonné les trompettes.", "Giosuè 6:20"),

  createQuestion(12, "Chi vendette la primogenitura per un piatto di lenticchie?", "Who sold his birthright for a bowl of lentils?", "¿Quién vendió su primogenitura por un plato de lentejas?", "Quem vendeu sua primogenitura por um prato de lentilhas?", "Qui a vendu son droit d'aînesse pour un plat de lentilles?",
    ["Giacobbe", "Esaù", "Giuseppe", "Ruben"], ["Jacob", "Esau", "Joseph", "Reuben"], ["Jacob", "Esaú", "José", "Rubén"], ["Jacó", "Esaú", "José", "Rúben"], ["Jacob", "Ésaü", "Joseph", "Ruben"],
    1, "Antico Testamento", "medium", "Esaù vendette la sua primogenitura a suo fratello Giacobbe per un piatto di lenticchie, disprezzando così il suo diritto di nascita.", "Esau sold his birthright to his brother Jacob for a bowl of lentils, thus despising his birthright.", "Esaú vendió su primogenitura a su hermano Jacob por un plato de lentejas, despreciando así su derecho de nacimiento.", "Esaú vendeu sua primogenitura a seu irmão Jacó por um prato de lentilhas, desprezando assim seu direito de nascimento.", "Ésaü a vendu son droit d'aînesse à son frère Jacob pour un plat de lentilles, méprisant ainsi son droit de naissance.", "Genesi 25:29-34"),

  createQuestion(13, "Quale re costruì il primo Tempio di Gerusalemme?", "Which king built the first Temple of Jerusalem?", "¿Qué rey construyó el primer Templo de Jerusalén?", "Qual rei construiu o primeiro Templo de Jerusalém?", "Quel roi a construit le premier Temple de Jérusalem?",
    ["Davide", "Salomone", "Saul", "Ezechia"], ["David", "Solomon", "Saul", "Hezekiah"], ["David", "Salomón", "Saúl", "Ezequías"], ["Davi", "Salomão", "Saul", "Ezequias"], ["David", "Salomon", "Saül", "Ézéchias"],
    1, "Antico Testamento", "medium", "Salomone costruì il primo Tempio di Gerusalemme, completando il desiderio di suo padre Davide di edificare una casa per Dio.", "Solomon built the first Temple of Jerusalem, fulfilling his father David's desire to build a house for God.", "Salomón construyó el primer Templo de Jerusalén, cumpliendo el deseo de su padre David de edificar una casa para Dios.", "Salomão construiu o primeiro Templo de Jerusalém, cumprindo o desejo de seu pai Davi de edificar uma casa para Deus.", "Salomon a construit le premier Temple de Jérusalem, accomplissant le désir de son père David de construire une maison pour Dieu.", "1 Re 6:1"),

  createQuestion(14, "Chi fu il giudice più forte d'Israele?", "Who was the strongest judge of Israel?", "¿Quién fue el juez más fuerte de Israel?", "Quem foi o juiz mais forte de Israel?", "Qui était le juge le plus fort d'Israël?",
    ["Gedeone", "Sansone", "Jefta", "Samuele"], ["Gideon", "Samson", "Jephthah", "Samuel"], ["Gedeón", "Sansón", "Jefté", "Samuel"], ["Gideão", "Sansão", "Jefté", "Samuel"], ["Gédéon", "Samson", "Jephté", "Samuel"],
    1, "Antico Testamento", "easy", "Sansone fu dotato di forza soprannaturale da Dio. La fonte della sua forza era nel voto nazireo, simboleggiato dai suoi capelli.", "Samson was endowed with supernatural strength by God. The source of his strength was in the Nazirite vow, symbolized by his hair.", "Sansón fue dotado de fuerza sobrenatural por Dios. La fuente de su fuerza estaba en el voto nazareo, simbolizado por su cabello.", "Sansão foi dotado de força sobrenatural por Deus. A fonte de sua força estava no voto nazireu, simbolizado por seus cabelos.", "Samson a été doté d'une force surnaturelle par Dieu. La source de sa force était dans le vœu de naziréat, symbolisé par ses cheveux.", "Giudici 13-16"),

  createQuestion(15, "Quale regina salvò il popolo ebraico da Aman?", "Which queen saved the Jewish people from Haman?", "¿Qué reina salvó al pueblo judío de Amán?", "Qual rainha salvou o povo judeu de Hamã?", "Quelle reine a sauvé le peuple juif d'Haman?",
    ["Debora", "Raab", "Rut", "Ester"], ["Deborah", "Rahab", "Ruth", "Esther"], ["Débora", "Rahab", "Rut", "Ester"], ["Débora", "Raabe", "Rute", "Ester"], ["Débora", "Rahab", "Ruth", "Esther"],
    3, "Antico Testamento", "medium", "La regina Ester rischiò la vita per salvare il suo popolo dal complotto di Aman, intercedendo presso il re Assuero.", "Queen Esther risked her life to save her people from Haman's plot, interceding with King Ahasuerus.", "La reina Ester arriesgó su vida para salvar a su pueblo del complot de Amán, intercediendo ante el rey Asuero.", "A rainha Ester arriscou sua vida para salvar seu povo da conspiração de Hamã, intercedendo junto ao rei Assuero.", "La reine Esther a risqué sa vie pour sauver son peuple du complot d'Haman, intercédant auprès du roi Assuérus.", "Ester 7:1-10"),

  createQuestion(16, "Chi interpretò i sogni del Faraone?", "Who interpreted Pharaoh's dreams?", "¿Quién interpretó los sueños del Faraón?", "Quem interpretou os sonhos do Faraó?", "Qui a interprété les rêves de Pharaon?",
    ["Mosè", "Daniele", "Giuseppe", "Aronne"], ["Moses", "Daniel", "Joseph", "Aaron"], ["Moisés", "Daniel", "José", "Aarón"], ["Moisés", "Daniel", "José", "Arão"], ["Moïse", "Daniel", "Joseph", "Aaron"],
    2, "Antico Testamento", "easy", "Giuseppe interpretò i sogni del Faraone sulle vacche grasse e magre, predicendo sette anni di abbondanza seguiti da sette di carestia.", "Joseph interpreted Pharaoh's dreams about the fat and lean cows, predicting seven years of abundance followed by seven of famine.", "José interpretó los sueños del Faraón sobre las vacas gordas y flacas, prediciendo siete años de abundancia seguidos de siete de hambruna.", "José interpretou os sonhos do Faraó sobre as vacas gordas e magras, prevendo sete anos de abundância seguidos de sete de fome.", "Joseph a interprété les rêves de Pharaon sur les vaches grasses et maigres, prédisant sept ans d'abondance suivis de sept de famine.", "Genesi 41:25-32"),

  createQuestion(17, "Quanti fratelli aveva Giuseppe?", "How many brothers did Joseph have?", "¿Cuántos hermanos tenía José?", "Quantos irmãos José tinha?", "Combien de frères Joseph avait-il?",
    ["10", "11", "12", "13"], ["10", "11", "12", "13"], ["10", "11", "12", "13"], ["10", "11", "12", "13"], ["10", "11", "12", "13"],
    1, "Antico Testamento", "medium", "Giuseppe aveva 11 fratelli, per un totale di 12 figli di Giacobbe che divennero le 12 tribù d'Israele.", "Joseph had 11 brothers, for a total of 12 sons of Jacob who became the 12 tribes of Israel.", "José tenía 11 hermanos, para un total de 12 hijos de Jacob que se convirtieron en las 12 tribus de Israel.", "José tinha 11 irmãos, totalizando 12 filhos de Jacó que se tornaram as 12 tribos de Israel.", "Joseph avait 11 frères, pour un total de 12 fils de Jacob qui sont devenus les 12 tribus d'Israël.", "Genesi 35:22-26"),

  createQuestion(18, "Chi fu il primo re d'Israele?", "Who was the first king of Israel?", "¿Quién fue el primer rey de Israel?", "Quem foi o primeiro rei de Israel?", "Qui fut le premier roi d'Israël?",
    ["Davide", "Salomone", "Saul", "Giosuè"], ["David", "Solomon", "Saul", "Joshua"], ["David", "Salomón", "Saúl", "Josué"], ["Davi", "Salomão", "Saul", "Josué"], ["David", "Salomon", "Saül", "Josué"],
    2, "Antico Testamento", "easy", "Saul fu unto da Samuele come primo re d'Israele, scelto per la sua statura e presenza fisica.", "Saul was anointed by Samuel as the first king of Israel, chosen for his stature and physical presence.", "Saúl fue ungido por Samuel como el primer rey de Israel, elegido por su estatura y presencia física.", "Saul foi ungido por Samuel como o primeiro rei de Israel, escolhido por sua estatura e presença física.", "Saül a été oint par Samuel comme premier roi d'Israël, choisi pour sa stature et sa présence physique.", "1 Samuele 10:1"),

  createQuestion(19, "Chi fu rapito in cielo su un carro di fuoco?", "Who was taken to heaven on a chariot of fire?", "¿Quién fue llevado al cielo en un carro de fuego?", "Quem foi levado ao céu em uma carruagem de fogo?", "Qui a été enlevé au ciel sur un char de feu?",
    ["Mosè", "Enoc", "Elia", "Eliseo"], ["Moses", "Enoch", "Elijah", "Elisha"], ["Moisés", "Enoc", "Elías", "Eliseo"], ["Moisés", "Enoque", "Elias", "Eliseu"], ["Moïse", "Énoch", "Élie", "Élisée"],
    2, "Antico Testamento", "medium", "Il profeta Elia fu rapito in cielo da un carro e cavalli di fuoco, davanti agli occhi del suo discepolo Eliseo.", "The prophet Elijah was taken to heaven by a chariot and horses of fire, before the eyes of his disciple Elisha.", "El profeta Elías fue llevado al cielo por un carro y caballos de fuego, ante los ojos de su discípulo Eliseo.", "O profeta Elias foi levado ao céu por uma carruagem e cavalos de fogo, diante dos olhos de seu discípulo Eliseu.", "Le prophète Élie a été enlevé au ciel par un char et des chevaux de feu, sous les yeux de son disciple Élisée.", "2 Re 2:11"),

  createQuestion(20, "Quale profeta sfidò i profeti di Baal sul Monte Carmelo?", "Which prophet challenged the prophets of Baal on Mount Carmel?", "¿Qué profeta desafió a los profetas de Baal en el Monte Carmelo?", "Qual profeta desafiou os profetas de Baal no Monte Carmelo?", "Quel prophète a défié les prophètes de Baal sur le Mont Carmel?",
    ["Eliseo", "Elia", "Isaia", "Geremia"], ["Elisha", "Elijah", "Isaiah", "Jeremiah"], ["Eliseo", "Elías", "Isaías", "Jeremías"], ["Eliseu", "Elias", "Isaías", "Jeremias"], ["Élisée", "Élie", "Isaïe", "Jérémie"],
    1, "Antico Testamento", "medium", "Elia sfidò 450 profeti di Baal a una prova per dimostrare chi fosse il vero Dio. Il fuoco dal cielo consumò l'offerta di Elia.", "Elijah challenged 450 prophets of Baal to a test to prove who was the true God. Fire from heaven consumed Elijah's offering.", "Elías desafió a 450 profetas de Baal a una prueba para demostrar quién era el verdadero Dios. El fuego del cielo consumió la ofrenda de Elías.", "Elias desafiou 450 profetas de Baal a uma prova para demonstrar quem era o verdadeiro Deus. Fogo do céu consumiu a oferta de Elias.", "Élie a défié 450 prophètes de Baal à un test pour prouver qui était le vrai Dieu. Le feu du ciel a consumé l'offrande d'Élie.", "1 Re 18:20-40"),

  // Continue with more Old Testament questions...
  createQuestion(21, "Chi era il padre di Giacobbe?", "Who was Jacob's father?", "¿Quién era el padre de Jacob?", "Quem era o pai de Jacó?", "Qui était le père de Jacob?",
    ["Abramo", "Isacco", "Noè", "Lot"], ["Abraham", "Isaac", "Noah", "Lot"], ["Abraham", "Isaac", "Noé", "Lot"], ["Abraão", "Isaque", "Noé", "Ló"], ["Abraham", "Isaac", "Noé", "Lot"],
    1, "Antico Testamento", "easy", "Isacco era il padre di Giacobbe ed Esaù, e figlio di Abramo e Sara.", "Isaac was the father of Jacob and Esau, and the son of Abraham and Sarah.", "Isaac era el padre de Jacob y Esaú, e hijo de Abraham y Sara.", "Isaque era o pai de Jacó e Esaú, e filho de Abraão e Sara.", "Isaac était le père de Jacob et Ésaü, et le fils d'Abraham et Sara.", "Genesi 25:26"),

  createQuestion(22, "In quale fiume Naaman si immerse per essere guarito?", "In which river did Naaman immerse himself to be healed?", "¿En qué río Naamán se sumergió para ser sanado?", "Em qual rio Naamã mergulhou para ser curado?", "Dans quelle rivière Naaman s'est-il immergé pour être guéri?",
    ["Nilo", "Eufrate", "Giordano", "Tigri"], ["Nile", "Euphrates", "Jordan", "Tigris"], ["Nilo", "Éufrates", "Jordán", "Tigris"], ["Nilo", "Eufrates", "Jordão", "Tigre"], ["Nil", "Euphrate", "Jourdain", "Tigre"],
    2, "Antico Testamento", "hard", "Naaman, comandante dell'esercito siriano affetto da lebbra, fu guarito immergendosi sette volte nel fiume Giordano, come ordinato dal profeta Eliseo.", "Naaman, commander of the Syrian army afflicted with leprosy, was healed by immersing himself seven times in the Jordan River, as ordered by the prophet Elisha.", "Naamán, comandante del ejército sirio afectado de lepra, fue sanado sumergiéndose siete veces en el río Jordán, como ordenó el profeta Eliseo.", "Naamã, comandante do exército sírio afetado de lepra, foi curado mergulhando-se sete vezes no rio Jordão, como ordenado pelo profeta Eliseu.", "Naaman, commandant de l'armée syrienne atteint de lèpre, a été guéri en s'immergeant sept fois dans le fleuve Jourdain, comme l'a ordonné le prophète Élisée.", "2 Re 5:14"),

  createQuestion(23, "Chi era la suocera di Rut?", "Who was Ruth's mother-in-law?", "¿Quién era la suegra de Rut?", "Quem era a sogra de Rute?", "Qui était la belle-mère de Ruth?",
    ["Sara", "Rebecca", "Noemi", "Rachele"], ["Sarah", "Rebecca", "Naomi", "Rachel"], ["Sara", "Rebeca", "Noemí", "Raquel"], ["Sara", "Rebeca", "Noemi", "Raquel"], ["Sara", "Rebecca", "Naomi", "Rachel"],
    2, "Antico Testamento", "easy", "Noemi fu la suocera di Rut, e insieme tornarono a Betlemme dopo la morte dei loro mariti.", "Naomi was Ruth's mother-in-law, and together they returned to Bethlehem after the death of their husbands.", "Noemí fue la suegra de Rut, y juntas regresaron a Belén después de la muerte de sus esposos.", "Noemi foi a sogra de Rute, e juntas voltaram a Belém após a morte de seus maridos.", "Naomi était la belle-mère de Ruth, et ensemble elles sont retournées à Bethléem après la mort de leurs maris.", "Rut 1:22"),

  createQuestion(24, "Quale libro della Bibbia contiene il Cantico dei Cantici?", "Which book of the Bible contains the Song of Songs?", "¿Qué libro de la Biblia contiene el Cantar de los Cantares?", "Qual livro da Bíblia contém o Cântico dos Cânticos?", "Quel livre de la Bible contient le Cantique des Cantiques?",
    ["Salmi", "Proverbi", "Cantico dei Cantici", "Ecclesiaste"], ["Psalms", "Proverbs", "Song of Songs", "Ecclesiastes"], ["Salmos", "Proverbios", "Cantar de los Cantares", "Eclesiastés"], ["Salmos", "Provérbios", "Cântico dos Cânticos", "Eclesiastes"], ["Psaumes", "Proverbes", "Cantique des Cantiques", "Ecclésiaste"],
    2, "Antico Testamento", "easy", "Il Cantico dei Cantici è un libro poetico attribuito a Salomone che celebra l'amore tra due sposi.", "The Song of Songs is a poetic book attributed to Solomon that celebrates the love between two spouses.", "El Cantar de los Cantares es un libro poético atribuido a Salomón que celebra el amor entre dos esposos.", "O Cântico dos Cânticos é um livro poético atribuído a Salomão que celebra o amor entre dois esposos.", "Le Cantique des Cantiques est un livre poétique attribué à Salomon qui célèbre l'amour entre deux époux.", "Cantico 1:1"),

  createQuestion(25, "Chi scrisse la maggior parte dei Salmi?", "Who wrote most of the Psalms?", "¿Quién escribió la mayoría de los Salmos?", "Quem escreveu a maioria dos Salmos?", "Qui a écrit la plupart des Psaumes?",
    ["Mosè", "Salomone", "Davide", "Asaf"], ["Moses", "Solomon", "David", "Asaph"], ["Moisés", "Salomón", "David", "Asaf"], ["Moisés", "Salomão", "Davi", "Asafe"], ["Moïse", "Salomon", "David", "Asaph"],
    2, "Antico Testamento", "easy", "Il re Davide scrisse circa 73 dei 150 Salmi, esprimendo lode, lamento e fiducia in Dio.", "King David wrote about 73 of the 150 Psalms, expressing praise, lament, and trust in God.", "El rey David escribió aproximadamente 73 de los 150 Salmos, expresando alabanza, lamento y confianza en Dios.", "O rei Davi escreveu cerca de 73 dos 150 Salmos, expressando louvor, lamento e confiança em Deus.", "Le roi David a écrit environ 73 des 150 Psaumes, exprimant louange, lamentation et confiance en Dieu.", "Salmi"),

  // ============= NUOVO TESTAMENTO (100 questions) =============
  createQuestion(101, "Dove nacque Gesù?", "Where was Jesus born?", "¿Dónde nació Jesús?", "Onde Jesus nasceu?", "Où Jésus est-il né?",
    ["Nazaret", "Betlemme", "Gerusalemme", "Cafarnao"], ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], ["Nazaret", "Belén", "Jerusalén", "Cafarnaúm"], ["Nazaré", "Belém", "Jerusalém", "Cafarnaum"], ["Nazareth", "Bethléem", "Jérusalem", "Capharnaüm"],
    1, "Nuovo Testamento", "easy", "Gesù nacque a Betlemme in Giudea, come predetto dal profeta Michea, mentre Giuseppe e Maria erano lì per il censimento.", "Jesus was born in Bethlehem of Judea, as predicted by the prophet Micah, while Joseph and Mary were there for the census.", "Jesús nació en Belén de Judea, como predijo el profeta Miqueas, mientras José y María estaban allí para el censo.", "Jesus nasceu em Belém da Judeia, como previsto pelo profeta Miqueias, enquanto José e Maria estavam lá para o censo.", "Jésus est né à Bethléem de Judée, comme prédit par le prophète Michée, alors que Joseph et Marie y étaient pour le recensement.", "Matteo 2:1"),

  createQuestion(102, "Chi battezzò Gesù nel fiume Giordano?", "Who baptized Jesus in the Jordan River?", "¿Quién bautizó a Jesús en el río Jordán?", "Quem batizou Jesus no rio Jordão?", "Qui a baptisé Jésus dans le fleuve Jourdain?",
    ["Pietro", "Giovanni Battista", "Giacomo", "Andrea"], ["Peter", "John the Baptist", "James", "Andrew"], ["Pedro", "Juan el Bautista", "Santiago", "Andrés"], ["Pedro", "João Batista", "Tiago", "André"], ["Pierre", "Jean le Baptiste", "Jacques", "André"],
    1, "Nuovo Testamento", "easy", "Giovanni Battista battezzò Gesù nel fiume Giordano. Durante il battesimo, lo Spirito Santo scese come una colomba e la voce del Padre fu udita dal cielo.", "John the Baptist baptized Jesus in the Jordan River. During the baptism, the Holy Spirit descended like a dove and the Father's voice was heard from heaven.", "Juan el Bautista bautizó a Jesús en el río Jordán. Durante el bautismo, el Espíritu Santo descendió como una paloma y la voz del Padre se escuchó desde el cielo.", "João Batista batizou Jesus no rio Jordão. Durante o batismo, o Espírito Santo desceu como uma pomba e a voz do Pai foi ouvida do céu.", "Jean le Baptiste a baptisé Jésus dans le fleuve Jourdain. Pendant le baptême, le Saint-Esprit est descendu comme une colombe et la voix du Père a été entendue du ciel.", "Matteo 3:13-17"),

  createQuestion(103, "Quanti apostoli scelse Gesù?", "How many apostles did Jesus choose?", "¿Cuántos apóstoles eligió Jesús?", "Quantos apóstolos Jesus escolheu?", "Combien d'apôtres Jésus a-t-il choisis?",
    ["10", "11", "12", "13"], ["10", "11", "12", "13"], ["10", "11", "12", "13"], ["10", "11", "12", "13"], ["10", "11", "12", "13"],
    2, "Nuovo Testamento", "easy", "Gesù scelse 12 apostoli, che rappresentavano simbolicamente le 12 tribù d'Israele.", "Jesus chose 12 apostles, who symbolically represented the 12 tribes of Israel.", "Jesús eligió 12 apóstoles, que representaban simbólicamente las 12 tribus de Israel.", "Jesus escolheu 12 apóstolos, que representavam simbolicamente as 12 tribos de Israel.", "Jésus a choisi 12 apôtres, qui représentaient symboliquement les 12 tribus d'Israël.", "Luca 6:13"),

  createQuestion(104, "Qual è il primo miracolo di Gesù narrato nel Vangelo di Giovanni?", "What is the first miracle of Jesus in the Gospel of John?", "¿Cuál es el primer milagro de Jesús en el Evangelio de Juan?", "Qual é o primeiro milagre de Jesus no Evangelho de João?", "Quel est le premier miracle de Jésus dans l'Évangile de Jean?",
    ["Guarigione di un lebbroso", "Acqua in vino", "Moltiplicazione dei pani", "Risurrezione di Lazzaro"], ["Healing a leper", "Water into wine", "Multiplication of loaves", "Resurrection of Lazarus"], ["Curación de un leproso", "Agua en vino", "Multiplicación de los panes", "Resurrección de Lázaro"], ["Cura de um leproso", "Água em vinho", "Multiplicação dos pães", "Ressurreição de Lázaro"], ["Guérison d'un lépreux", "Eau en vin", "Multiplication des pains", "Résurrection de Lazare"],
    1, "Nuovo Testamento", "easy", "Gesù trasformò l'acqua in vino alle nozze di Cana, il suo primo miracolo pubblico che manifestò la sua gloria.", "Jesus turned water into wine at the wedding in Cana, his first public miracle that revealed his glory.", "Jesús convirtió el agua en vino en las bodas de Caná, su primer milagro público que manifestó su gloria.", "Jesus transformou água em vinho nas bodas de Caná, seu primeiro milagre público que revelou sua glória.", "Jésus a transformé l'eau en vin aux noces de Cana, son premier miracle public qui a révélé sa gloire.", "Giovanni 2:1-11"),

  createQuestion(105, "Chi tradì Gesù con un bacio?", "Who betrayed Jesus with a kiss?", "¿Quién traicionó a Jesús con un beso?", "Quem traiu Jesus com um beijo?", "Qui a trahi Jésus par un baiser?",
    ["Pietro", "Giuda Iscariota", "Tommaso", "Matteo"], ["Peter", "Judas Iscariot", "Thomas", "Matthew"], ["Pedro", "Judas Iscariote", "Tomás", "Mateo"], ["Pedro", "Judas Iscariotes", "Tomé", "Mateus"], ["Pierre", "Judas Iscariote", "Thomas", "Matthieu"],
    1, "Nuovo Testamento", "easy", "Giuda Iscariota tradì Gesù con un bacio nel Getsemani, indicandolo alle guardie del tempio per 30 monete d'argento.", "Judas Iscariot betrayed Jesus with a kiss in Gethsemane, pointing him out to the temple guards for 30 pieces of silver.", "Judas Iscariote traicionó a Jesús con un beso en Getsemaní, señalándolo a los guardias del templo por 30 monedas de plata.", "Judas Iscariotes traiu Jesus com um beijo no Getsêmani, apontando-o para os guardas do templo por 30 moedas de prata.", "Judas Iscariote a trahi Jésus par un baiser à Gethsémané, le désignant aux gardes du temple pour 30 pièces d'argent.", "Matteo 26:47-49"),

  createQuestion(106, "Chi era l'apostolo incredulo?", "Who was the doubting apostle?", "¿Quién era el apóstol incrédulo?", "Quem era o apóstolo incrédulo?", "Qui était l'apôtre incrédule?",
    ["Pietro", "Giovanni", "Tommaso", "Filippo"], ["Peter", "John", "Thomas", "Philip"], ["Pedro", "Juan", "Tomás", "Felipe"], ["Pedro", "João", "Tomé", "Filipe"], ["Pierre", "Jean", "Thomas", "Philippe"],
    2, "Nuovo Testamento", "easy", "Tommaso non credette alla resurrezione di Gesù finché non vide e toccò le sue ferite. Poi esclamò: 'Mio Signore e mio Dio!'", "Thomas did not believe in Jesus' resurrection until he saw and touched his wounds. He then exclaimed: 'My Lord and my God!'", "Tomás no creyó en la resurrección de Jesús hasta que vio y tocó sus heridas. Luego exclamó: '¡Señor mío y Dios mío!'", "Tomé não acreditou na ressurreição de Jesus até ver e tocar suas feridas. Então exclamou: 'Senhor meu e Deus meu!'", "Thomas n'a pas cru à la résurrection de Jésus jusqu'à ce qu'il voie et touche ses blessures. Il s'est alors exclamé: 'Mon Seigneur et mon Dieu!'", "Giovanni 20:24-29"),

  createQuestion(107, "Quanti giorni Gesù digiunò nel deserto?", "How many days did Jesus fast in the desert?", "¿Cuántos días ayunó Jesús en el desierto?", "Quantos dias Jesus jejuou no deserto?", "Combien de jours Jésus a-t-il jeûné dans le désert?",
    ["30", "40", "50", "70"], ["30", "40", "50", "70"], ["30", "40", "50", "70"], ["30", "40", "50", "70"], ["30", "40", "50", "70"],
    1, "Nuovo Testamento", "easy", "Gesù digiunò 40 giorni e 40 notti nel deserto, dove fu tentato dal diavolo prima di iniziare il suo ministero pubblico.", "Jesus fasted 40 days and 40 nights in the desert, where he was tempted by the devil before beginning his public ministry.", "Jesús ayunó 40 días y 40 noches en el desierto, donde fue tentado por el diablo antes de comenzar su ministerio público.", "Jesus jejuou 40 dias e 40 noites no deserto, onde foi tentado pelo diabo antes de iniciar seu ministério público.", "Jésus a jeûné 40 jours et 40 nuits dans le désert, où il a été tenté par le diable avant de commencer son ministère public.", "Matteo 4:1-2"),

  createQuestion(108, "Chi rinnegò Gesù tre volte?", "Who denied Jesus three times?", "¿Quién negó a Jesús tres veces?", "Quem negou Jesus três vezes?", "Qui a renié Jésus trois fois?",
    ["Giuda", "Tommaso", "Pietro", "Giovanni"], ["Judas", "Thomas", "Peter", "John"], ["Judas", "Tomás", "Pedro", "Juan"], ["Judas", "Tomé", "Pedro", "João"], ["Judas", "Thomas", "Pierre", "Jean"],
    2, "Nuovo Testamento", "easy", "Pietro rinnegò Gesù tre volte prima che il gallo cantasse, come Gesù aveva predetto. Dopo si pentì amaramente.", "Peter denied Jesus three times before the rooster crowed, as Jesus had predicted. Afterward he repented bitterly.", "Pedro negó a Jesús tres veces antes de que el gallo cantara, como Jesús había predicho. Después se arrepintió amargamente.", "Pedro negou Jesus três vezes antes que o galo cantasse, como Jesus havia previsto. Depois se arrependeu amargamente.", "Pierre a renié Jésus trois fois avant que le coq chante, comme Jésus l'avait prédit. Ensuite, il s'est repenti amèrement.", "Luca 22:54-62"),

  createQuestion(109, "Chi era la madre di Giovanni Battista?", "Who was John the Baptist's mother?", "¿Quién era la madre de Juan el Bautista?", "Quem era a mãe de João Batista?", "Qui était la mère de Jean le Baptiste?",
    ["Maria", "Anna", "Elisabetta", "Marta"], ["Mary", "Anna", "Elizabeth", "Martha"], ["María", "Ana", "Isabel", "Marta"], ["Maria", "Ana", "Isabel", "Marta"], ["Marie", "Anne", "Élisabeth", "Marthe"],
    2, "Nuovo Testamento", "medium", "Elisabetta, parente di Maria, era la madre di Giovanni Battista. Concepì Giovanni in età avanzata, per miracolo divino.", "Elizabeth, a relative of Mary, was the mother of John the Baptist. She conceived John in old age, by divine miracle.", "Isabel, pariente de María, era la madre de Juan el Bautista. Concibió a Juan en edad avanzada, por milagro divino.", "Isabel, parente de Maria, era a mãe de João Batista. Ela concebeu João em idade avançada, por milagre divino.", "Élisabeth, parente de Marie, était la mère de Jean le Baptiste. Elle a conçu Jean à un âge avancé, par miracle divin.", "Luca 1:5-25"),

  createQuestion(110, "Quale parabola racconta di un figlio che torna a casa?", "Which parable tells of a son returning home?", "¿Qué parábola cuenta de un hijo que regresa a casa?", "Qual parábola conta sobre um filho que volta para casa?", "Quelle parabole raconte un fils qui rentre chez lui?",
    ["Il buon samaritano", "Il figliol prodigo", "Il seminatore", "Le dieci vergini"], ["The Good Samaritan", "The Prodigal Son", "The Sower", "The Ten Virgins"], ["El buen samaritano", "El hijo pródigo", "El sembrador", "Las diez vírgenes"], ["O bom samaritano", "O filho pródigo", "O semeador", "As dez virgens"], ["Le bon Samaritain", "Le fils prodigue", "Le semeur", "Les dix vierges"],
    1, "Nuovo Testamento", "easy", "La parabola del figliol prodigo racconta di un figlio che spreca la sua eredità, ma viene accolto con gioia dal padre al suo ritorno.", "The parable of the Prodigal Son tells of a son who wastes his inheritance, but is joyfully welcomed back by his father.", "La parábola del hijo pródigo cuenta de un hijo que desperdicia su herencia, pero es recibido con alegría por su padre al regresar.", "A parábola do filho pródigo conta sobre um filho que desperdiça sua herança, mas é recebido com alegria pelo pai ao retornar.", "La parabole du fils prodigue raconte un fils qui gaspille son héritage, mais est joyeusement accueilli par son père à son retour.", "Luca 15:11-32"),

  createQuestion(111, "Chi aiutò Gesù a portare la croce?", "Who helped Jesus carry the cross?", "¿Quién ayudó a Jesús a llevar la cruz?", "Quem ajudou Jesus a carregar a cruz?", "Qui a aidé Jésus à porter la croix?",
    ["Pietro", "Simone di Cirene", "Giovanni", "Giuseppe"], ["Peter", "Simon of Cyrene", "John", "Joseph"], ["Pedro", "Simón de Cirene", "Juan", "José"], ["Pedro", "Simão de Cirene", "João", "José"], ["Pierre", "Simon de Cyrène", "Jean", "Joseph"],
    1, "Nuovo Testamento", "medium", "Simone di Cirene fu costretto dai soldati romani ad aiutare Gesù a portare la croce verso il Calvario.", "Simon of Cyrene was forced by Roman soldiers to help Jesus carry the cross to Calvary.", "Simón de Cirene fue obligado por los soldados romanos a ayudar a Jesús a llevar la cruz hacia el Calvario.", "Simão de Cirene foi forçado pelos soldados romanos a ajudar Jesus a carregar a cruz até o Calvário.", "Simon de Cyrène a été forcé par les soldats romains à aider Jésus à porter la croix vers le Calvaire.", "Marco 15:21"),

  createQuestion(112, "Chi fu il primo martire cristiano?", "Who was the first Christian martyr?", "¿Quién fue el primer mártir cristiano?", "Quem foi o primeiro mártir cristão?", "Qui fut le premier martyr chrétien?",
    ["Pietro", "Paolo", "Stefano", "Giacomo"], ["Peter", "Paul", "Stephen", "James"], ["Pedro", "Pablo", "Esteban", "Santiago"], ["Pedro", "Paulo", "Estêvão", "Tiago"], ["Pierre", "Paul", "Étienne", "Jacques"],
    2, "Nuovo Testamento", "medium", "Stefano fu il primo martire cristiano, lapidato per la sua fede. Prima di morire, perdonò i suoi persecutori.", "Stephen was the first Christian martyr, stoned for his faith. Before dying, he forgave his persecutors.", "Esteban fue el primer mártir cristiano, apedreado por su fe. Antes de morir, perdonó a sus perseguidores.", "Estêvão foi o primeiro mártir cristão, apedrejado por sua fé. Antes de morrer, perdoou seus perseguidores.", "Étienne fut le premier martyr chrétien, lapidé pour sa foi. Avant de mourir, il a pardonné à ses persécuteurs.", "Atti 7:54-60"),

  createQuestion(113, "Quale apostolo era un esattore delle tasse?", "Which apostle was a tax collector?", "¿Qué apóstol era recaudador de impuestos?", "Qual apóstolo era cobrador de impostos?", "Quel apôtre était collecteur d'impôts?",
    ["Pietro", "Giovanni", "Matteo", "Andrea"], ["Peter", "John", "Matthew", "Andrew"], ["Pedro", "Juan", "Mateo", "Andrés"], ["Pedro", "João", "Mateus", "André"], ["Pierre", "Jean", "Matthieu", "André"],
    2, "Nuovo Testamento", "easy", "Matteo (chiamato anche Levi) era un pubblicano, cioè un esattore delle tasse, prima di seguire Gesù.", "Matthew (also called Levi) was a publican, that is, a tax collector, before following Jesus.", "Mateo (también llamado Leví) era un publicano, es decir, un recaudador de impuestos, antes de seguir a Jesús.", "Mateus (também chamado Levi) era um publicano, isto é, um cobrador de impostos, antes de seguir Jesus.", "Matthieu (aussi appelé Lévi) était un publicain, c'est-à-dire un collecteur d'impôts, avant de suivre Jésus.", "Matteo 9:9"),

  createQuestion(114, "Chi versò profumo sui piedi di Gesù?", "Who poured perfume on Jesus' feet?", "¿Quién derramó perfume en los pies de Jesús?", "Quem derramou perfume nos pés de Jesus?", "Qui a versé du parfum sur les pieds de Jésus?",
    ["Marta", "Maria di Betania", "Maria Maddalena", "Salomè"], ["Martha", "Mary of Bethany", "Mary Magdalene", "Salome"], ["Marta", "María de Betania", "María Magdalena", "Salomé"], ["Marta", "Maria de Betânia", "Maria Madalena", "Salomé"], ["Marthe", "Marie de Béthanie", "Marie-Madeleine", "Salomé"],
    1, "Nuovo Testamento", "medium", "Maria di Betania unse i piedi di Gesù con un costoso profumo di nardo e li asciugò con i suoi capelli, in segno di devozione.", "Mary of Bethany anointed Jesus' feet with expensive nard perfume and dried them with her hair, as a sign of devotion.", "María de Betania ungió los pies de Jesús con un costoso perfume de nardo y los secó con sus cabellos, en señal de devoción.", "Maria de Betânia ungiu os pés de Jesus com um caro perfume de nardo e os secou com seus cabelos, em sinal de devoção.", "Marie de Béthanie a oint les pieds de Jésus avec un parfum de nard coûteux et les a séchés avec ses cheveux, en signe de dévotion.", "Giovanni 12:3"),

  createQuestion(115, "Quanti pani usò Gesù per sfamare 5000 persone?", "How many loaves did Jesus use to feed 5000 people?", "¿Cuántos panes usó Jesús para alimentar a 5000 personas?", "Quantos pães Jesus usou para alimentar 5000 pessoas?", "Combien de pains Jésus a-t-il utilisés pour nourrir 5000 personnes?",
    ["3", "5", "7", "10"], ["3", "5", "7", "10"], ["3", "5", "7", "10"], ["3", "5", "7", "10"], ["3", "5", "7", "10"],
    1, "Nuovo Testamento", "easy", "Gesù moltiplicò 5 pani e 2 pesci per sfamare circa 5000 uomini, più donne e bambini, avanzando 12 ceste.", "Jesus multiplied 5 loaves and 2 fish to feed about 5000 men, plus women and children, with 12 baskets left over.", "Jesús multiplicó 5 panes y 2 peces para alimentar a unos 5000 hombres, más mujeres y niños, sobrando 12 canastas.", "Jesus multiplicou 5 pães e 2 peixes para alimentar cerca de 5000 homens, mais mulheres e crianças, sobrando 12 cestos.", "Jésus a multiplié 5 pains et 2 poissons pour nourrir environ 5000 hommes, plus les femmes et les enfants, avec 12 paniers restants.", "Matteo 14:17-21"),

  // ============= APOCALISSE (100 questions) =============
  createQuestion(201, "Chi scrisse l'Apocalisse?", "Who wrote Revelation?", "¿Quién escribió el Apocalipsis?", "Quem escreveu o Apocalipse?", "Qui a écrit l'Apocalypse?",
    ["Pietro", "Paolo", "Giovanni", "Luca"], ["Peter", "Paul", "John", "Luke"], ["Pedro", "Pablo", "Juan", "Lucas"], ["Pedro", "Paulo", "João", "Lucas"], ["Pierre", "Paul", "Jean", "Luc"],
    2, "Apocalisse", "easy", "L'apostolo Giovanni scrisse l'Apocalisse mentre era in esilio sull'isola di Patmos.", "The apostle John wrote Revelation while in exile on the island of Patmos.", "El apóstol Juan escribió el Apocalipsis mientras estaba exiliado en la isla de Patmos.", "O apóstolo João escreveu o Apocalipse enquanto estava exilado na ilha de Patmos.", "L'apôtre Jean a écrit l'Apocalypse alors qu'il était en exil sur l'île de Patmos.", "Apocalisse 1:9"),

  createQuestion(202, "Quante chiese ricevono lettere nell'Apocalisse?", "How many churches receive letters in Revelation?", "¿Cuántas iglesias reciben cartas en el Apocalipsis?", "Quantas igrejas recebem cartas no Apocalipse?", "Combien d'églises reçoivent des lettres dans l'Apocalypse?",
    ["5", "7", "10", "12"], ["5", "7", "10", "12"], ["5", "7", "10", "12"], ["5", "7", "10", "12"], ["5", "7", "10", "12"],
    1, "Apocalisse", "easy", "Gesù indirizza lettere a 7 chiese dell'Asia Minore: Efeso, Smirne, Pergamo, Tiatira, Sardi, Filadelfia e Laodicea.", "Jesus addresses letters to 7 churches in Asia Minor: Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and Laodicea.", "Jesús dirige cartas a 7 iglesias de Asia Menor: Éfeso, Esmirna, Pérgamo, Tiatira, Sardis, Filadelfia y Laodicea.", "Jesus dirige cartas a 7 igrejas da Ásia Menor: Éfeso, Esmirna, Pérgamo, Tiatira, Sardes, Filadélfia e Laodiceia.", "Jésus adresse des lettres à 7 églises d'Asie Mineure: Éphèse, Smyrne, Pergame, Thyatire, Sardes, Philadelphie et Laodicée.", "Apocalisse 2-3"),

  createQuestion(203, "Quanti cavalieri ci sono nell'Apocalisse?", "How many horsemen are there in Revelation?", "¿Cuántos jinetes hay en el Apocalipsis?", "Quantos cavaleiros há no Apocalipse?", "Combien de cavaliers y a-t-il dans l'Apocalypse?",
    ["3", "4", "5", "7"], ["3", "4", "5", "7"], ["3", "4", "5", "7"], ["3", "4", "5", "7"], ["3", "4", "5", "7"],
    1, "Apocalisse", "easy", "I quattro cavalieri dell'Apocalisse rappresentano: conquista (bianco), guerra (rosso), carestia (nero) e morte (pallido).", "The four horsemen of the Apocalypse represent: conquest (white), war (red), famine (black), and death (pale).", "Los cuatro jinetes del Apocalipsis representan: conquista (blanco), guerra (rojo), hambruna (negro) y muerte (pálido).", "Os quatro cavaleiros do Apocalipse representam: conquista (branco), guerra (vermelho), fome (preto) e morte (pálido).", "Les quatre cavaliers de l'Apocalypse représentent: conquête (blanc), guerre (rouge), famine (noir) et mort (pâle).", "Apocalisse 6:1-8"),

  createQuestion(204, "Qual è il numero della Bestia?", "What is the number of the Beast?", "¿Cuál es el número de la Bestia?", "Qual é o número da Besta?", "Quel est le nombre de la Bête?",
    ["333", "444", "666", "777"], ["333", "444", "666", "777"], ["333", "444", "666", "777"], ["333", "444", "666", "777"], ["333", "444", "666", "777"],
    2, "Apocalisse", "easy", "Il numero 666 è il 'numero dell'uomo' o 'della bestia', simbolo dell'imperfezione e dell'opposizione a Dio.", "The number 666 is the 'number of man' or 'of the beast', a symbol of imperfection and opposition to God.", "El número 666 es el 'número del hombre' o 'de la bestia', símbolo de imperfección y oposición a Dios.", "O número 666 é o 'número do homem' ou 'da besta', símbolo de imperfeição e oposição a Deus.", "Le nombre 666 est le 'nombre de l'homme' ou 'de la bête', symbole d'imperfection et d'opposition à Dieu.", "Apocalisse 13:18"),

  createQuestion(205, "Quanti sigilli vengono aperti nell'Apocalisse?", "How many seals are opened in Revelation?", "¿Cuántos sellos se abren en el Apocalipsis?", "Quantos selos são abertos no Apocalipse?", "Combien de sceaux sont ouverts dans l'Apocalypse?",
    ["5", "6", "7", "12"], ["5", "6", "7", "12"], ["5", "6", "7", "12"], ["5", "6", "7", "12"], ["5", "6", "7", "12"],
    2, "Apocalisse", "medium", "Il libro con sette sigilli viene aperto dall'Agnello (Gesù), e ogni sigillo rivela eventi degli ultimi tempi.", "The book with seven seals is opened by the Lamb (Jesus), and each seal reveals end-times events.", "El libro con siete sellos es abierto por el Cordero (Jesús), y cada sello revela eventos de los últimos tiempos.", "O livro com sete selos é aberto pelo Cordeiro (Jesus), e cada selo revela eventos dos últimos tempos.", "Le livre aux sept sceaux est ouvert par l'Agneau (Jésus), et chaque sceau révèle des événements de la fin des temps.", "Apocalisse 5-8"),

  createQuestion(206, "Chi è l'Agnello nell'Apocalisse?", "Who is the Lamb in Revelation?", "¿Quién es el Cordero en el Apocalipsis?", "Quem é o Cordeiro no Apocalipse?", "Qui est l'Agneau dans l'Apocalypse?",
    ["Giovanni", "Michele", "Gesù Cristo", "Davide"], ["John", "Michael", "Jesus Christ", "David"], ["Juan", "Miguel", "Jesucristo", "David"], ["João", "Miguel", "Jesus Cristo", "Davi"], ["Jean", "Michel", "Jésus-Christ", "David"],
    2, "Apocalisse", "easy", "L'Agnello rappresenta Gesù Cristo, il sacrificio perfetto che ha il potere di aprire i sigilli del libro.", "The Lamb represents Jesus Christ, the perfect sacrifice who has the power to open the seals of the book.", "El Cordero representa a Jesucristo, el sacrificio perfecto que tiene el poder de abrir los sellos del libro.", "O Cordeiro representa Jesus Cristo, o sacrifício perfeito que tem o poder de abrir os selos do livro.", "L'Agneau représente Jésus-Christ, le sacrifice parfait qui a le pouvoir d'ouvrir les sceaux du livre.", "Apocalisse 5:6-9"),

  createQuestion(207, "Dove si trova Giovanni quando scrive l'Apocalisse?", "Where is John when he writes Revelation?", "¿Dónde está Juan cuando escribe el Apocalipsis?", "Onde está João quando escreve o Apocalipse?", "Où se trouve Jean quand il écrit l'Apocalypse?",
    ["Gerusalemme", "Roma", "Patmos", "Efeso"], ["Jerusalem", "Rome", "Patmos", "Ephesus"], ["Jerusalén", "Roma", "Patmos", "Éfeso"], ["Jerusalém", "Roma", "Patmos", "Éfeso"], ["Jérusalem", "Rome", "Patmos", "Éphèse"],
    2, "Apocalisse", "easy", "Giovanni era esiliato sull'isola di Patmos, nel Mar Egeo, quando ricevette le visioni dell'Apocalisse.", "John was exiled on the island of Patmos, in the Aegean Sea, when he received the visions of Revelation.", "Juan estaba exiliado en la isla de Patmos, en el Mar Egeo, cuando recibió las visiones del Apocalipsis.", "João estava exilado na ilha de Patmos, no Mar Egeu, quando recebeu as visões do Apocalipse.", "Jean était exilé sur l'île de Patmos, dans la mer Égée, quand il a reçu les visions de l'Apocalypse.", "Apocalisse 1:9"),

  createQuestion(208, "Quante trombe suonano nell'Apocalisse?", "How many trumpets sound in Revelation?", "¿Cuántas trompetas suenan en el Apocalipsis?", "Quantas trombetas tocam no Apocalipse?", "Combien de trompettes sonnent dans l'Apocalypse?",
    ["5", "6", "7", "10"], ["5", "6", "7", "10"], ["5", "6", "7", "10"], ["5", "6", "7", "10"], ["5", "6", "7", "10"],
    2, "Apocalisse", "medium", "Sette angeli suonano sette trombe, ciascuna annunciando una calamità sugli abitanti della terra.", "Seven angels sound seven trumpets, each announcing a calamity upon the inhabitants of the earth.", "Siete ángeles tocan siete trompetas, cada una anunciando una calamidad sobre los habitantes de la tierra.", "Sete anjos tocam sete trombetas, cada uma anunciando uma calamidade sobre os habitantes da terra.", "Sept anges sonnent sept trompettes, chacune annonçant une calamité sur les habitants de la terre.", "Apocalisse 8-11"),

  createQuestion(209, "Come si chiama la nuova città che scende dal cielo?", "What is the name of the new city that comes down from heaven?", "¿Cómo se llama la nueva ciudad que desciende del cielo?", "Como se chama a nova cidade que desce do céu?", "Comment s'appelle la nouvelle ville qui descend du ciel?",
    ["Nuova Roma", "Nuova Gerusalemme", "Paradiso", "Sion"], ["New Rome", "New Jerusalem", "Paradise", "Zion"], ["Nueva Roma", "Nueva Jerusalén", "Paraíso", "Sión"], ["Nova Roma", "Nova Jerusalém", "Paraíso", "Sião"], ["Nouvelle Rome", "Nouvelle Jérusalem", "Paradis", "Sion"],
    1, "Apocalisse", "easy", "La Nuova Gerusalemme scende dal cielo come una sposa adornata per il suo sposo, rappresentando la dimora eterna dei credenti.", "The New Jerusalem descends from heaven like a bride adorned for her husband, representing the eternal dwelling of believers.", "La Nueva Jerusalén desciende del cielo como una novia adornada para su esposo, representando la morada eterna de los creyentes.", "A Nova Jerusalém desce do céu como uma noiva adornada para seu marido, representando a morada eterna dos crentes.", "La Nouvelle Jérusalem descend du ciel comme une épouse parée pour son mari, représentant la demeure éternelle des croyants.", "Apocalisse 21:2"),

  createQuestion(210, "Chi combatte contro il dragone nell'Apocalisse?", "Who fights against the dragon in Revelation?", "¿Quién pelea contra el dragón en el Apocalipsis?", "Quem luta contra o dragão no Apocalipse?", "Qui combat le dragon dans l'Apocalypse?",
    ["Gabriele", "Michele", "Pietro", "Paolo"], ["Gabriel", "Michael", "Peter", "Paul"], ["Gabriel", "Miguel", "Pedro", "Pablo"], ["Gabriel", "Miguel", "Pedro", "Paulo"], ["Gabriel", "Michel", "Pierre", "Paul"],
    1, "Apocalisse", "medium", "L'arcangelo Michele e i suoi angeli combattono contro il dragone (Satana) e lo scacciano dal cielo.", "The archangel Michael and his angels fight against the dragon (Satan) and cast him out of heaven.", "El arcángel Miguel y sus ángeles pelean contra el dragón (Satanás) y lo echan del cielo.", "O arcanjo Miguel e seus anjos lutam contra o dragão (Satanás) e o expulsam do céu.", "L'archange Michel et ses anges combattent le dragon (Satan) et le chassent du ciel.", "Apocalisse 12:7-9"),

  // ============= LETTERE PAOLINE (100 questions) =============
  createQuestion(301, "Quante lettere scrisse l'apostolo Paolo?", "How many letters did the apostle Paul write?", "¿Cuántas cartas escribió el apóstol Pablo?", "Quantas cartas o apóstolo Paulo escreveu?", "Combien de lettres l'apôtre Paul a-t-il écrites?",
    ["10", "13", "15", "21"], ["10", "13", "15", "21"], ["10", "13", "15", "21"], ["10", "13", "15", "21"], ["10", "13", "15", "21"],
    1, "Lettere Paoline", "easy", "Paolo scrisse 13 lettere che fanno parte del Nuovo Testamento, indirizzate a chiese e individui.", "Paul wrote 13 letters that are part of the New Testament, addressed to churches and individuals.", "Pablo escribió 13 cartas que forman parte del Nuevo Testamento, dirigidas a iglesias e individuos.", "Paulo escreveu 13 cartas que fazem parte do Novo Testamento, endereçadas a igrejas e indivíduos.", "Paul a écrit 13 lettres qui font partie du Nouveau Testament, adressées à des églises et des individus.", "Epistole Paoline"),

  createQuestion(302, "Qual era il nome di Paolo prima della conversione?", "What was Paul's name before his conversion?", "¿Cuál era el nombre de Pablo antes de su conversión?", "Qual era o nome de Paulo antes de sua conversão?", "Quel était le nom de Paul avant sa conversion?",
    ["Simone", "Saulo", "Stefano", "Sila"], ["Simon", "Saul", "Stephen", "Silas"], ["Simón", "Saulo", "Esteban", "Silas"], ["Simão", "Saulo", "Estêvão", "Silas"], ["Simon", "Saul", "Étienne", "Silas"],
    1, "Lettere Paoline", "easy", "Prima della conversione, Paolo si chiamava Saulo di Tarso ed era un persecutore dei cristiani.", "Before his conversion, Paul was called Saul of Tarsus and was a persecutor of Christians.", "Antes de su conversión, Pablo se llamaba Saulo de Tarso y era un perseguidor de cristianos.", "Antes de sua conversão, Paulo se chamava Saulo de Tarso e era um perseguidor de cristãos.", "Avant sa conversion, Paul s'appelait Saul de Tarse et était un persécuteur des chrétiens.", "Atti 9:1-4"),

  createQuestion(303, "A quale chiesa Paolo scrisse sulla giustificazione per fede?", "To which church did Paul write about justification by faith?", "¿A qué iglesia Pablo escribió sobre la justificación por fe?", "Para qual igreja Paulo escreveu sobre a justificação pela fé?", "À quelle église Paul a-t-il écrit sur la justification par la foi?",
    ["Corinto", "Roma", "Galazia", "Efeso"], ["Corinth", "Rome", "Galatia", "Ephesus"], ["Corinto", "Roma", "Galacia", "Éfeso"], ["Corinto", "Roma", "Galácia", "Éfeso"], ["Corinthe", "Rome", "Galatie", "Éphèse"],
    1, "Lettere Paoline", "medium", "La Lettera ai Romani è il trattato più completo di Paolo sulla salvezza per grazia mediante la fede.", "The Letter to the Romans is Paul's most complete treatise on salvation by grace through faith.", "La Carta a los Romanos es el tratado más completo de Pablo sobre la salvación por gracia mediante la fe.", "A Carta aos Romanos é o tratado mais completo de Paulo sobre a salvação pela graça mediante a fé.", "La Lettre aux Romains est le traité le plus complet de Paul sur le salut par la grâce par la foi.", "Romani"),

  createQuestion(304, "In quale lettera Paolo descrive l'armatura di Dio?", "In which letter does Paul describe the armor of God?", "¿En qué carta Pablo describe la armadura de Dios?", "Em qual carta Paulo descreve a armadura de Deus?", "Dans quelle lettre Paul décrit-il l'armure de Dieu?",
    ["Romani", "Galati", "Efesini", "Colossesi"], ["Romans", "Galatians", "Ephesians", "Colossians"], ["Romanos", "Gálatas", "Efesios", "Colosenses"], ["Romanos", "Gálatas", "Efésios", "Colossenses"], ["Romains", "Galates", "Éphésiens", "Colossiens"],
    2, "Lettere Paoline", "medium", "Nella lettera agli Efesini, Paolo esorta i credenti a indossare l'armatura di Dio per resistere al maligno.", "In the letter to the Ephesians, Paul urges believers to put on the armor of God to resist evil.", "En la carta a los Efesios, Pablo exhorta a los creyentes a ponerse la armadura de Dios para resistir al maligno.", "Na carta aos Efésios, Paulo exorta os crentes a vestirem a armadura de Deus para resistir ao maligno.", "Dans la lettre aux Éphésiens, Paul exhorte les croyants à revêtir l'armure de Dieu pour résister au mal.", "Efesini 6:10-18"),

  createQuestion(305, "Quale capitolo di 1 Corinzi è chiamato 'l'inno all'amore'?", "Which chapter of 1 Corinthians is called 'the hymn to love'?", "¿Qué capítulo de 1 Corintios se llama 'el himno al amor'?", "Qual capítulo de 1 Coríntios é chamado de 'o hino ao amor'?", "Quel chapitre de 1 Corinthiens est appelé 'l'hymne à l'amour'?",
    ["Capitolo 10", "Capitolo 12", "Capitolo 13", "Capitolo 15"], ["Chapter 10", "Chapter 12", "Chapter 13", "Chapter 15"], ["Capítulo 10", "Capítulo 12", "Capítulo 13", "Capítulo 15"], ["Capítulo 10", "Capítulo 12", "Capítulo 13", "Capítulo 15"], ["Chapitre 10", "Chapitre 12", "Chapitre 13", "Chapitre 15"],
    2, "Lettere Paoline", "easy", "1 Corinzi 13 è il famoso capitolo sull'amore, che inizia con 'Se parlassi le lingue degli uomini e degli angeli...'", "1 Corinthians 13 is the famous chapter on love, which begins with 'If I speak in the tongues of men and of angels...'", "1 Corintios 13 es el famoso capítulo sobre el amor, que comienza con 'Si yo hablase lenguas humanas y angélicas...'", "1 Coríntios 13 é o famoso capítulo sobre o amor, que começa com 'Ainda que eu falasse as línguas dos homens e dos anjos...'", "1 Corinthiens 13 est le célèbre chapitre sur l'amour, qui commence par 'Si je parlais les langues des hommes et des anges...'", "1 Corinzi 13"),

  createQuestion(306, "Chi era il discepolo di Paolo che ricevette due lettere?", "Who was Paul's disciple who received two letters?", "¿Quién era el discípulo de Pablo que recibió dos cartas?", "Quem era o discípulo de Paulo que recebeu duas cartas?", "Qui était le disciple de Paul qui a reçu deux lettres?",
    ["Tito", "Timoteo", "Filemone", "Luca"], ["Titus", "Timothy", "Philemon", "Luke"], ["Tito", "Timoteo", "Filemón", "Lucas"], ["Tito", "Timóteo", "Filemom", "Lucas"], ["Tite", "Timothée", "Philémon", "Luc"],
    1, "Lettere Paoline", "easy", "Timoteo, giovane collaboratore di Paolo, ricevette due lettere pastorali con istruzioni per guidare la chiesa.", "Timothy, Paul's young co-worker, received two pastoral letters with instructions for leading the church.", "Timoteo, joven colaborador de Pablo, recibió dos cartas pastorales con instrucciones para guiar la iglesia.", "Timóteo, jovem colaborador de Paulo, recebeu duas cartas pastorais com instruções para guiar a igreja.", "Timothée, jeune collaborateur de Paul, a reçu deux lettres pastorales avec des instructions pour diriger l'église.", "1 e 2 Timoteo"),

  createQuestion(307, "Quale lettera Paolo scrisse dalla prigione?", "Which letter did Paul write from prison?", "¿Qué carta escribió Pablo desde la prisión?", "Qual carta Paulo escreveu da prisão?", "Quelle lettre Paul a-t-il écrite de prison?",
    ["Romani", "Galati", "Filippesi", "1 Tessalonicesi"], ["Romans", "Galatians", "Philippians", "1 Thessalonians"], ["Romanos", "Gálatas", "Filipenses", "1 Tesalonicenses"], ["Romanos", "Gálatas", "Filipenses", "1 Tessalonicenses"], ["Romains", "Galates", "Philippiens", "1 Thessaloniciens"],
    2, "Lettere Paoline", "medium", "Filippesi è una delle 'lettere della prigionia', scritta da Paolo mentre era imprigionato, probabilmente a Roma.", "Philippians is one of the 'prison letters', written by Paul while imprisoned, probably in Rome.", "Filipenses es una de las 'cartas de la prisión', escrita por Pablo mientras estaba encarcelado, probablemente en Roma.", "Filipenses é uma das 'cartas da prisão', escrita por Paulo enquanto estava preso, provavelmente em Roma.", "Philippiens est l'une des 'lettres de prison', écrite par Paul alors qu'il était emprisonné, probablement à Rome.", "Filippesi 1:13"),

  createQuestion(308, "In quale lettera Paolo parla del 'frutto dello Spirito'?", "In which letter does Paul speak of the 'fruit of the Spirit'?", "¿En qué carta Pablo habla del 'fruto del Espíritu'?", "Em qual carta Paulo fala do 'fruto do Espírito'?", "Dans quelle lettre Paul parle-t-il du 'fruit de l'Esprit'?",
    ["Romani", "Galati", "Efesini", "Colossesi"], ["Romans", "Galatians", "Ephesians", "Colossians"], ["Romanos", "Gálatas", "Efesios", "Colosenses"], ["Romanos", "Gálatas", "Efésios", "Colossenses"], ["Romains", "Galates", "Éphésiens", "Colossiens"],
    1, "Lettere Paoline", "medium", "In Galati 5:22-23, Paolo elenca il frutto dello Spirito: amore, gioia, pace, pazienza, benevolenza, bontà, fedeltà, mansuetudine, dominio di sé.", "In Galatians 5:22-23, Paul lists the fruit of the Spirit: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.", "En Gálatas 5:22-23, Pablo enumera el fruto del Espíritu: amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza.", "Em Gálatas 5:22-23, Paulo lista o fruto do Espírito: amor, alegria, paz, longanimidade, benignidade, bondade, fidelidade, mansidão, domínio próprio.", "Dans Galates 5:22-23, Paul énumère le fruit de l'Esprit: amour, joie, paix, patience, bonté, bienveillance, fidélité, douceur, maîtrise de soi.", "Galati 5:22-23"),

  createQuestion(309, "Per chi scrisse Paolo la lettera a Filemone?", "For whom did Paul write the letter to Philemon?", "¿Para quién escribió Pablo la carta a Filemón?", "Para quem Paulo escreveu a carta a Filemom?", "Pour qui Paul a-t-il écrit la lettre à Philémon?",
    ["Uno schiavo fuggitivo", "Un diacono", "Un apostolo", "Un governatore"], ["A runaway slave", "A deacon", "An apostle", "A governor"], ["Un esclavo fugitivo", "Un diácono", "Un apóstol", "Un gobernador"], ["Um escravo fugitivo", "Um diácono", "Um apóstolo", "Um governador"], ["Un esclave fugitif", "Un diacre", "Un apôtre", "Un gouverneur"],
    0, "Lettere Paoline", "medium", "Paolo scrisse a Filemone per intercedere a favore di Onesimo, uno schiavo fuggitivo che si era convertito.", "Paul wrote to Philemon to intercede for Onesimus, a runaway slave who had converted.", "Pablo escribió a Filemón para interceder por Onésimo, un esclavo fugitivo que se había convertido.", "Paulo escreveu a Filemom para interceder por Onésimo, um escravo fugitivo que havia se convertido.", "Paul a écrit à Philémon pour intercéder en faveur d'Onésime, un esclave fugitif qui s'était converti.", "Filemone"),

  createQuestion(310, "Dove Paolo ebbe la visione di un uomo macedone?", "Where did Paul have the vision of a Macedonian man?", "¿Dónde Pablo tuvo la visión de un hombre macedonio?", "Onde Paulo teve a visão de um homem macedônio?", "Où Paul a-t-il eu la vision d'un homme macédonien?",
    ["Gerusalemme", "Antiochia", "Troas", "Efeso"], ["Jerusalem", "Antioch", "Troas", "Ephesus"], ["Jerusalén", "Antioquía", "Troas", "Éfeso"], ["Jerusalém", "Antioquia", "Trôade", "Éfeso"], ["Jérusalem", "Antioche", "Troas", "Éphèse"],
    2, "Lettere Paoline", "hard", "A Troas, Paolo ebbe una visione notturna di un uomo macedone che lo supplicava di venire in Macedonia.", "At Troas, Paul had a night vision of a Macedonian man begging him to come to Macedonia.", "En Troas, Pablo tuvo una visión nocturna de un hombre macedonio que le suplicaba que fuera a Macedonia.", "Em Trôade, Paulo teve uma visão noturna de um homem macedônio suplicando-lhe que fosse à Macedônia.", "À Troas, Paul a eu une vision nocturne d'un homme macédonien le suppliant de venir en Macédoine.", "Atti 16:9"),

  // ============= ATTI DEGLI APOSTOLI (100 questions) =============
  createQuestion(401, "Chi scrisse gli Atti degli Apostoli?", "Who wrote the Acts of the Apostles?", "¿Quién escribió los Hechos de los Apóstoles?", "Quem escreveu os Atos dos Apóstolos?", "Qui a écrit les Actes des Apôtres?",
    ["Paolo", "Pietro", "Luca", "Marco"], ["Paul", "Peter", "Luke", "Mark"], ["Pablo", "Pedro", "Lucas", "Marcos"], ["Paulo", "Pedro", "Lucas", "Marcos"], ["Paul", "Pierre", "Luc", "Marc"],
    2, "Atti degli Apostoli", "easy", "Luca, medico e compagno di viaggio di Paolo, scrisse sia il Vangelo di Luca che gli Atti degli Apostoli.", "Luke, a physician and traveling companion of Paul, wrote both the Gospel of Luke and the Acts of the Apostles.", "Lucas, médico y compañero de viaje de Pablo, escribió tanto el Evangelio de Lucas como los Hechos de los Apóstoles.", "Lucas, médico e companheiro de viagem de Paulo, escreveu tanto o Evangelho de Lucas quanto os Atos dos Apóstolos.", "Luc, médecin et compagnon de voyage de Paul, a écrit à la fois l'Évangile de Luc et les Actes des Apôtres.", "Atti 1:1"),

  createQuestion(402, "Cosa accadde a Pentecoste?", "What happened at Pentecost?", "¿Qué sucedió en Pentecostés?", "O que aconteceu no Pentecostes?", "Que s'est-il passé à la Pentecôte?",
    ["Gesù risuscitò", "Discese lo Spirito Santo", "Nacque la chiesa di Roma", "Paolo si convertì"], ["Jesus resurrected", "The Holy Spirit descended", "The church of Rome was born", "Paul converted"], ["Jesús resucitó", "Descendió el Espíritu Santo", "Nació la iglesia de Roma", "Pablo se convirtió"], ["Jesus ressuscitou", "O Espírito Santo desceu", "A igreja de Roma nasceu", "Paulo se converteu"], ["Jésus est ressuscité", "Le Saint-Esprit est descendu", "L'église de Rome est née", "Paul s'est converti"],
    1, "Atti degli Apostoli", "easy", "A Pentecoste, lo Spirito Santo scese sui discepoli come lingue di fuoco, e iniziarono a parlare in altre lingue.", "At Pentecost, the Holy Spirit descended on the disciples like tongues of fire, and they began speaking in other languages.", "En Pentecostés, el Espíritu Santo descendió sobre los discípulos como lenguas de fuego, y comenzaron a hablar en otras lenguas.", "No Pentecostes, o Espírito Santo desceu sobre os discípulos como línguas de fogo, e eles começaram a falar em outras línguas.", "À la Pentecôte, le Saint-Esprit est descendu sur les disciples comme des langues de feu, et ils ont commencé à parler en d'autres langues.", "Atti 2:1-4"),

  createQuestion(403, "Chi fu liberato da un angelo dalla prigione?", "Who was freed by an angel from prison?", "¿Quién fue liberado por un ángel de la prisión?", "Quem foi libertado por um anjo da prisão?", "Qui a été libéré par un ange de la prison?",
    ["Paolo", "Pietro", "Giovanni", "Stefano"], ["Paul", "Peter", "John", "Stephen"], ["Pablo", "Pedro", "Juan", "Esteban"], ["Paulo", "Pedro", "João", "Estêvão"], ["Paul", "Pierre", "Jean", "Étienne"],
    1, "Atti degli Apostoli", "easy", "Un angelo liberò Pietro dalla prigione di Erode durante la notte, mentre la chiesa pregava per lui.", "An angel freed Peter from Herod's prison during the night, while the church was praying for him.", "Un ángel liberó a Pedro de la prisión de Herodes durante la noche, mientras la iglesia oraba por él.", "Um anjo libertou Pedro da prisão de Herodes durante a noite, enquanto a igreja orava por ele.", "Un ange a libéré Pierre de la prison d'Hérode pendant la nuit, alors que l'église priait pour lui.", "Atti 12:6-11"),

  createQuestion(404, "Sulla via di quale città Paolo si convertì?", "On the road to which city did Paul convert?", "¿En el camino a qué ciudad Pablo se convirtió?", "No caminho para qual cidade Paulo se converteu?", "Sur la route de quelle ville Paul s'est-il converti?",
    ["Gerusalemme", "Damasco", "Antiochia", "Tarso"], ["Jerusalem", "Damascus", "Antioch", "Tarsus"], ["Jerusalén", "Damasco", "Antioquía", "Tarso"], ["Jerusalém", "Damasco", "Antioquia", "Tarso"], ["Jérusalem", "Damas", "Antioche", "Tarse"],
    1, "Atti degli Apostoli", "easy", "Paolo (allora Saulo) si stava recando a Damasco per perseguitare i cristiani quando Gesù gli apparve in una luce abbagliante.", "Paul (then Saul) was going to Damascus to persecute Christians when Jesus appeared to him in a blinding light.", "Pablo (entonces Saulo) iba a Damasco para perseguir a los cristianos cuando Jesús se le apareció en una luz cegadora.", "Paulo (então Saulo) estava indo a Damasco para perseguir os cristãos quando Jesus lhe apareceu em uma luz ofuscante.", "Paul (alors Saul) se rendait à Damas pour persécuter les chrétiens quand Jésus lui est apparu dans une lumière aveuglante.", "Atti 9:3-6"),

  createQuestion(405, "Chi era il primo pagano battezzato?", "Who was the first Gentile baptized?", "¿Quién fue el primer pagano bautizado?", "Quem foi o primeiro gentio batizado?", "Qui fut le premier païen baptisé?",
    ["L'eunuco etiope", "Cornelio", "Lidia", "Il carceriere di Filippi"], ["The Ethiopian eunuch", "Cornelius", "Lydia", "The Philippian jailer"], ["El eunuco etíope", "Cornelio", "Lidia", "El carcelero de Filipos"], ["O eunuco etíope", "Cornélio", "Lídia", "O carcereiro de Filipos"], ["L'eunuque éthiopien", "Corneille", "Lydie", "Le geôlier de Philippes"],
    1, "Atti degli Apostoli", "medium", "Cornelio, centurione romano, fu il primo pagano battezzato dopo che Pietro ricevette una visione da Dio.", "Cornelius, a Roman centurion, was the first Gentile baptized after Peter received a vision from God.", "Cornelio, centurión romano, fue el primer pagano bautizado después de que Pedro recibió una visión de Dios.", "Cornélio, centurião romano, foi o primeiro gentio batizado depois que Pedro recebeu uma visão de Deus.", "Corneille, centurion romain, fut le premier païen baptisé après que Pierre ait reçu une vision de Dieu.", "Atti 10:44-48"),

  createQuestion(406, "Quanti viaggi missionari fece Paolo?", "How many missionary journeys did Paul make?", "¿Cuántos viajes misioneros hizo Pablo?", "Quantas viagens missionárias Paulo fez?", "Combien de voyages missionnaires Paul a-t-il fait?",
    ["2", "3", "4", "5"], ["2", "3", "4", "5"], ["2", "3", "4", "5"], ["2", "3", "4", "5"], ["2", "3", "4", "5"],
    1, "Atti degli Apostoli", "medium", "Paolo fece tre viaggi missionari principali, oltre al viaggio finale verso Roma come prigioniero.", "Paul made three main missionary journeys, plus the final journey to Rome as a prisoner.", "Pablo hizo tres viajes misioneros principales, además del viaje final a Roma como prisionero.", "Paulo fez três viagens missionárias principais, além da viagem final a Roma como prisioneiro.", "Paul a fait trois voyages missionnaires principaux, plus le voyage final à Rome en tant que prisonnier.", "Atti 13-28"),

  createQuestion(407, "Chi cadde dal terzo piano durante un sermone di Paolo?", "Who fell from the third floor during Paul's sermon?", "¿Quién cayó del tercer piso durante un sermón de Pablo?", "Quem caiu do terceiro andar durante um sermão de Paulo?", "Qui est tombé du troisième étage pendant un sermon de Paul?",
    ["Timoteo", "Eutico", "Tito", "Sila"], ["Timothy", "Eutychus", "Titus", "Silas"], ["Timoteo", "Eutico", "Tito", "Silas"], ["Timóteo", "Êutico", "Tito", "Silas"], ["Timothée", "Eutyche", "Tite", "Silas"],
    1, "Atti degli Apostoli", "hard", "Eutico si addormentò durante il lungo sermone di Paolo a Troas, cadde dal terzo piano, ma Paolo lo riportò in vita.", "Eutychus fell asleep during Paul's long sermon in Troas, fell from the third floor, but Paul brought him back to life.", "Eutico se durmió durante el largo sermón de Pablo en Troas, cayó del tercer piso, pero Pablo lo resucitó.", "Êutico adormeceu durante o longo sermão de Paulo em Trôade, caiu do terceiro andar, mas Paulo o ressuscitou.", "Eutyche s'est endormi pendant le long sermon de Paul à Troas, est tombé du troisième étage, mais Paul l'a ramené à la vie.", "Atti 20:9-12"),

  createQuestion(408, "Dove i discepoli furono chiamati 'cristiani' per la prima volta?", "Where were disciples first called 'Christians'?", "¿Dónde fueron llamados 'cristianos' los discípulos por primera vez?", "Onde os discípulos foram chamados de 'cristãos' pela primeira vez?", "Où les disciples ont-ils été appelés 'chrétiens' pour la première fois?",
    ["Gerusalemme", "Antiochia", "Roma", "Efeso"], ["Jerusalem", "Antioch", "Rome", "Ephesus"], ["Jerusalén", "Antioquía", "Roma", "Éfeso"], ["Jerusalém", "Antioquia", "Roma", "Éfeso"], ["Jérusalem", "Antioche", "Rome", "Éphèse"],
    1, "Atti degli Apostoli", "medium", "Ad Antiochia i seguaci di Gesù furono chiamati 'cristiani' per la prima volta, identificandoli come discepoli di Cristo.", "In Antioch the followers of Jesus were first called 'Christians', identifying them as disciples of Christ.", "En Antioquía los seguidores de Jesús fueron llamados 'cristianos' por primera vez, identificándolos como discípulos de Cristo.", "Em Antioquia os seguidores de Jesus foram chamados de 'cristãos' pela primeira vez, identificando-os como discípulos de Cristo.", "À Antioche, les disciples de Jésus ont été appelés 'chrétiens' pour la première fois, les identifiant comme disciples du Christ.", "Atti 11:26"),

  createQuestion(409, "Chi accompagnò Paolo nel suo primo viaggio missionario?", "Who accompanied Paul on his first missionary journey?", "¿Quién acompañó a Pablo en su primer viaje misionero?", "Quem acompanhou Paulo em sua primeira viagem missionária?", "Qui a accompagné Paul lors de son premier voyage missionnaire?",
    ["Timoteo", "Sila", "Barnaba", "Luca"], ["Timothy", "Silas", "Barnabas", "Luke"], ["Timoteo", "Silas", "Bernabé", "Lucas"], ["Timóteo", "Silas", "Barnabé", "Lucas"], ["Timothée", "Silas", "Barnabas", "Luc"],
    2, "Atti degli Apostoli", "easy", "Barnaba, detto 'figlio dell'esortazione', accompagnò Paolo nel suo primo viaggio missionario, partendo da Antiochia.", "Barnabas, called 'son of encouragement', accompanied Paul on his first missionary journey, starting from Antioch.", "Bernabé, llamado 'hijo de la exhortación', acompañó a Pablo en su primer viaje misionero, partiendo de Antioquía.", "Barnabé, chamado 'filho da exortação', acompanhou Paulo em sua primeira viagem missionária, partindo de Antioquia.", "Barnabas, appelé 'fils d'encouragement', a accompagné Paul lors de son premier voyage missionnaire, partant d'Antioche.", "Atti 13:2-3"),

  createQuestion(410, "Chi era la commerciante di porpora convertita da Paolo?", "Who was the purple cloth merchant converted by Paul?", "¿Quién era la comerciante de púrpura convertida por Pablo?", "Quem era a comerciante de púrpura convertida por Paulo?", "Qui était la marchande de pourpre convertie par Paul?",
    ["Priscilla", "Lidia", "Febe", "Chloe"], ["Priscilla", "Lydia", "Phoebe", "Chloe"], ["Priscila", "Lidia", "Febe", "Cloé"], ["Priscila", "Lídia", "Febe", "Cloé"], ["Priscille", "Lydie", "Phoebé", "Chloé"],
    1, "Atti degli Apostoli", "medium", "Lidia, commerciante di porpora di Tiatira, fu la prima convertita in Europa, battezzata da Paolo a Filippi.", "Lydia, a purple cloth merchant from Thyatira, was the first convert in Europe, baptized by Paul in Philippi.", "Lidia, comerciante de púrpura de Tiatira, fue la primera convertida en Europa, bautizada por Pablo en Filipos.", "Lídia, comerciante de púrpura de Tiatira, foi a primeira convertida na Europa, batizada por Paulo em Filipos.", "Lydie, marchande de pourpre de Thyatire, fut la première convertie en Europe, baptisée par Paul à Philippes.", "Atti 16:14-15"),

  // ============= PENTATEUCO (100 questions) =============
  createQuestion(501, "Quanti libri compongono il Pentateuco?", "How many books make up the Pentateuch?", "¿Cuántos libros componen el Pentateuco?", "Quantos livros compõem o Pentateuco?", "Combien de livres composent le Pentateuque?",
    ["3", "4", "5", "7"], ["3", "4", "5", "7"], ["3", "4", "5", "7"], ["3", "4", "5", "7"], ["3", "4", "5", "7"],
    2, "Pentateuco", "easy", "Il Pentateuco contiene i primi 5 libri della Bibbia: Genesi, Esodo, Levitico, Numeri e Deuteronomio.", "The Pentateuch contains the first 5 books of the Bible: Genesis, Exodus, Leviticus, Numbers, and Deuteronomy.", "El Pentateuco contiene los primeros 5 libros de la Biblia: Génesis, Éxodo, Levítico, Números y Deuteronomio.", "O Pentateuco contém os primeiros 5 livros da Bíblia: Gênesis, Êxodo, Levítico, Números e Deuteronômio.", "Le Pentateuque contient les 5 premiers livres de la Bible: Genèse, Exode, Lévitique, Nombres et Deutéronome.", "Pentateuco"),

  createQuestion(502, "Chi è tradizionalmente considerato l'autore del Pentateuco?", "Who is traditionally considered the author of the Pentateuch?", "¿Quién es tradicionalmente considerado el autor del Pentateuco?", "Quem é tradicionalmente considerado o autor do Pentateuco?", "Qui est traditionnellement considéré comme l'auteur du Pentateuque?",
    ["Davide", "Salomone", "Mosè", "Abramo"], ["David", "Solomon", "Moses", "Abraham"], ["David", "Salomón", "Moisés", "Abraham"], ["Davi", "Salomão", "Moisés", "Abraão"], ["David", "Salomon", "Moïse", "Abraham"],
    2, "Pentateuco", "easy", "La tradizione attribuisce a Mosè la scrittura dei primi cinque libri della Bibbia, chiamati anche 'Torah' o 'Legge'.", "Tradition attributes to Moses the writing of the first five books of the Bible, also called 'Torah' or 'Law'.", "La tradición atribuye a Moisés la escritura de los primeros cinco libros de la Biblia, también llamados 'Torá' o 'Ley'.", "A tradição atribui a Moisés a escrita dos primeiros cinco livros da Bíblia, também chamados de 'Torá' ou 'Lei'.", "La tradition attribue à Moïse l'écriture des cinq premiers livres de la Bible, aussi appelés 'Torah' ou 'Loi'.", "Deuteronomio 31:9"),

  createQuestion(503, "In quanti giorni Dio creò il mondo secondo Genesi?", "In how many days did God create the world according to Genesis?", "¿En cuántos días Dios creó el mundo según Génesis?", "Em quantos dias Deus criou o mundo segundo Gênesis?", "En combien de jours Dieu a-t-il créé le monde selon la Genèse?",
    ["5", "6", "7", "10"], ["5", "6", "7", "10"], ["5", "6", "7", "10"], ["5", "6", "7", "10"], ["5", "6", "7", "10"],
    1, "Pentateuco", "easy", "Dio creò il mondo in 6 giorni e si riposò il settimo giorno, stabilendo il sabato come giorno di riposo.", "God created the world in 6 days and rested on the seventh day, establishing the Sabbath as a day of rest.", "Dios creó el mundo en 6 días y descansó el séptimo día, estableciendo el sábado como día de descanso.", "Deus criou o mundo em 6 dias e descansou no sétimo dia, estabelecendo o sábado como dia de descanso.", "Dieu a créé le monde en 6 jours et s'est reposé le septième jour, établissant le sabbat comme jour de repos.", "Genesi 1:31-2:2"),

  createQuestion(504, "Quale fu la prima cosa che Dio creò?", "What was the first thing God created?", "¿Cuál fue la primera cosa que Dios creó?", "Qual foi a primeira coisa que Deus criou?", "Quelle fut la première chose que Dieu a créée?",
    ["L'uomo", "Gli animali", "La luce", "L'acqua"], ["Man", "Animals", "Light", "Water"], ["El hombre", "Los animales", "La luz", "El agua"], ["O homem", "Os animais", "A luz", "A água"], ["L'homme", "Les animaux", "La lumière", "L'eau"],
    2, "Pentateuco", "easy", "Il primo giorno Dio disse: 'Sia la luce!' e la luce fu. Separò la luce dalle tenebre.", "On the first day God said: 'Let there be light!' and there was light. He separated light from darkness.", "El primer día Dios dijo: '¡Sea la luz!' y la luz fue. Separó la luz de las tinieblas.", "No primeiro dia Deus disse: 'Haja luz!' e houve luz. Ele separou a luz das trevas.", "Le premier jour, Dieu dit: 'Que la lumière soit!' et la lumière fut. Il sépara la lumière des ténèbres.", "Genesi 1:3-4"),

  createQuestion(505, "Da cosa Dio creò la donna?", "From what did God create woman?", "¿De qué Dios creó a la mujer?", "Do que Deus criou a mulher?", "De quoi Dieu a-t-il créé la femme?",
    ["Dalla polvere", "Dalla costola di Adamo", "Dall'acqua", "Dal fango"], ["From dust", "From Adam's rib", "From water", "From mud"], ["Del polvo", "De la costilla de Adán", "Del agua", "Del barro"], ["Do pó", "Da costela de Adão", "Da água", "Da lama"], ["De la poussière", "D'une côte d'Adam", "De l'eau", "De la boue"],
    1, "Pentateuco", "easy", "Dio fece addormentare Adamo, prese una delle sue costole e da essa formò la donna Eva.", "God put Adam to sleep, took one of his ribs, and from it formed the woman Eve.", "Dios hizo dormir a Adán, tomó una de sus costillas y de ella formó a la mujer Eva.", "Deus fez Adão dormir, tirou uma de suas costelas e dela formou a mulher Eva.", "Dieu fit tomber Adam dans un profond sommeil, prit une de ses côtes et en forma la femme Ève.", "Genesi 2:21-22"),

  createQuestion(506, "Quale albero era proibito mangiare nel giardino dell'Eden?", "Which tree was forbidden to eat from in the Garden of Eden?", "¿De qué árbol estaba prohibido comer en el jardín del Edén?", "Qual árvore era proibido comer no jardim do Éden?", "De quel arbre était-il interdit de manger dans le jardin d'Éden?",
    ["Albero della vita", "Albero della conoscenza del bene e del male", "Albero del fico", "Albero dell'olivo"], ["Tree of life", "Tree of knowledge of good and evil", "Fig tree", "Olive tree"], ["Árbol de la vida", "Árbol del conocimiento del bien y del mal", "Higuera", "Olivo"], ["Árvore da vida", "Árvore do conhecimento do bem e do mal", "Figueira", "Oliveira"], ["Arbre de vie", "Arbre de la connaissance du bien et du mal", "Figuier", "Olivier"],
    1, "Pentateuco", "easy", "Dio proibì ad Adamo ed Eva di mangiare dall'albero della conoscenza del bene e del male.", "God forbade Adam and Eve from eating from the tree of knowledge of good and evil.", "Dios prohibió a Adán y Eva comer del árbol del conocimiento del bien y del mal.", "Deus proibiu Adão e Eva de comerem da árvore do conhecimento do bem e do mal.", "Dieu a interdit à Adam et Ève de manger de l'arbre de la connaissance du bien et du mal.", "Genesi 2:17"),

  createQuestion(507, "Chi uccise suo fratello Abele?", "Who killed his brother Abel?", "¿Quién mató a su hermano Abel?", "Quem matou seu irmão Abel?", "Qui a tué son frère Abel?",
    ["Set", "Caino", "Noè", "Enoc"], ["Seth", "Cain", "Noah", "Enoch"], ["Set", "Caín", "Noé", "Enoc"], ["Sete", "Caim", "Noé", "Enoque"], ["Seth", "Caïn", "Noé", "Énoch"],
    1, "Pentateuco", "easy", "Caino uccise suo fratello Abele per gelosia, perché Dio aveva gradito l'offerta di Abele e non la sua.", "Cain killed his brother Abel out of jealousy, because God had favored Abel's offering and not his.", "Caín mató a su hermano Abel por celos, porque Dios había aceptado la ofrenda de Abel y no la suya.", "Caim matou seu irmão Abel por ciúme, porque Deus havia aceitado a oferta de Abel e não a sua.", "Caïn a tué son frère Abel par jalousie, parce que Dieu avait agréé l'offrande d'Abel et non la sienne.", "Genesi 4:8"),

  createQuestion(508, "Cosa significa 'Pentateuco'?", "What does 'Pentateuch' mean?", "¿Qué significa 'Pentateuco'?", "O que significa 'Pentateuco'?", "Que signifie 'Pentateuque'?",
    ["Tre libri", "Quattro libri", "Cinque libri", "Sette libri"], ["Three books", "Four books", "Five books", "Seven books"], ["Tres libros", "Cuatro libros", "Cinco libros", "Siete libros"], ["Três livros", "Quatro livros", "Cinco livros", "Sete livros"], ["Trois livres", "Quatre livres", "Cinq livres", "Sept livres"],
    2, "Pentateuco", "easy", "La parola 'Pentateuco' viene dal greco e significa 'cinque rotoli' o 'cinque libri'.", "The word 'Pentateuch' comes from Greek and means 'five scrolls' or 'five books'.", "La palabra 'Pentateuco' viene del griego y significa 'cinco rollos' o 'cinco libros'.", "A palavra 'Pentateuco' vem do grego e significa 'cinco rolos' ou 'cinco livros'.", "Le mot 'Pentateuque' vient du grec et signifie 'cinq rouleaux' ou 'cinq livres'.", "Etimologia greca"),

  createQuestion(509, "Chi visse più a lungo nella Bibbia?", "Who lived the longest in the Bible?", "¿Quién vivió más tiempo en la Biblia?", "Quem viveu mais tempo na Bíblia?", "Qui a vécu le plus longtemps dans la Bible?",
    ["Noè", "Adamo", "Matusalemme", "Enoc"], ["Noah", "Adam", "Methuselah", "Enoch"], ["Noé", "Adán", "Matusalén", "Enoc"], ["Noé", "Adão", "Matusalém", "Enoque"], ["Noé", "Adam", "Mathusalem", "Énoch"],
    2, "Pentateuco", "easy", "Matusalemme visse 969 anni, la più lunga vita registrata nella Bibbia.", "Methuselah lived 969 years, the longest lifespan recorded in the Bible.", "Matusalén vivió 969 años, la vida más larga registrada en la Biblia.", "Matusalém viveu 969 anos, a vida mais longa registrada na Bíblia.", "Mathusalem a vécu 969 ans, la plus longue durée de vie enregistrée dans la Bible.", "Genesi 5:27"),

  createQuestion(510, "Quale libro del Pentateuco contiene i Dieci Comandamenti?", "Which book of the Pentateuch contains the Ten Commandments?", "¿Qué libro del Pentateuco contiene los Diez Mandamientos?", "Qual livro do Pentateuco contém os Dez Mandamentos?", "Quel livre du Pentateuque contient les Dix Commandements?",
    ["Genesi", "Esodo", "Levitico", "Numeri"], ["Genesis", "Exodus", "Leviticus", "Numbers"], ["Génesis", "Éxodo", "Levítico", "Números"], ["Gênesis", "Êxodo", "Levítico", "Números"], ["Genèse", "Exode", "Lévitique", "Nombres"],
    1, "Pentateuco", "easy", "I Dieci Comandamenti si trovano nel libro dell'Esodo, capitolo 20, dati da Dio a Mosè sul Monte Sinai.", "The Ten Commandments are found in the book of Exodus, chapter 20, given by God to Moses on Mount Sinai.", "Los Diez Mandamientos se encuentran en el libro del Éxodo, capítulo 20, dados por Dios a Moisés en el Monte Sinaí.", "Os Dez Mandamentos estão no livro do Êxodo, capítulo 20, dados por Deus a Moisés no Monte Sinai.", "Les Dix Commandements se trouvent dans le livre de l'Exode, chapitre 20, donnés par Dieu à Moïse sur le Mont Sinaï.", "Esodo 20:1-17"),

  // ============= PERSONAGGI BIBLICI (100 questions) =============
  createQuestion(601, "Chi era il padre di Giovanni Battista?", "Who was John the Baptist's father?", "¿Quién era el padre de Juan el Bautista?", "Quem era o pai de João Batista?", "Qui était le père de Jean le Baptiste?",
    ["Giuseppe", "Zaccaria", "Simeone", "Eliseo"], ["Joseph", "Zechariah", "Simeon", "Elisha"], ["José", "Zacarías", "Simeón", "Eliseo"], ["José", "Zacarias", "Simeão", "Eliseu"], ["Joseph", "Zacharie", "Siméon", "Élisée"],
    1, "Personaggi Biblici", "easy", "Zaccaria era un sacerdote che ricevette la visita dell'angelo Gabriele che annunciò la nascita di Giovanni.", "Zechariah was a priest who received a visit from the angel Gabriel announcing the birth of John.", "Zacarías era un sacerdote que recibió la visita del ángel Gabriel que anunció el nacimiento de Juan.", "Zacarias era um sacerdote que recebeu a visita do anjo Gabriel que anunciou o nascimento de João.", "Zacharie était un prêtre qui a reçu la visite de l'ange Gabriel annonçant la naissance de Jean.", "Luca 1:13"),

  createQuestion(602, "Chi era il fratello di Mosè e Miriam?", "Who was the brother of Moses and Miriam?", "¿Quién era el hermano de Moisés y Miriam?", "Quem era o irmão de Moisés e Miriã?", "Qui était le frère de Moïse et Miriam?",
    ["Giosuè", "Aronne", "Caleb", "Fineas"], ["Joshua", "Aaron", "Caleb", "Phinehas"], ["Josué", "Aarón", "Caleb", "Finees"], ["Josué", "Arão", "Caleb", "Fineias"], ["Josué", "Aaron", "Caleb", "Phinées"],
    1, "Personaggi Biblici", "easy", "Aronne era il fratello maggiore di Mosè e divenne il primo sommo sacerdote d'Israele.", "Aaron was Moses' older brother and became the first high priest of Israel.", "Aarón era el hermano mayor de Moisés y se convirtió en el primer sumo sacerdote de Israel.", "Arão era o irmão mais velho de Moisés e se tornou o primeiro sumo sacerdote de Israel.", "Aaron était le frère aîné de Moïse et est devenu le premier grand prêtre d'Israël.", "Esodo 6:20"),

  createQuestion(603, "Chi era la madre di Salomone?", "Who was Solomon's mother?", "¿Quién era la madre de Salomón?", "Quem era a mãe de Salomão?", "Qui était la mère de Salomon?",
    ["Rut", "Betsabea", "Abigail", "Micol"], ["Ruth", "Bathsheba", "Abigail", "Michal"], ["Rut", "Betsabé", "Abigail", "Mical"], ["Rute", "Bate-Seba", "Abigail", "Mical"], ["Ruth", "Bathsheba", "Abigaïl", "Mical"],
    1, "Personaggi Biblici", "medium", "Betsabea fu la moglie di Uria, poi di Davide, e divenne madre del re Salomone.", "Bathsheba was the wife of Uriah, then of David, and became the mother of King Solomon.", "Betsabé fue la esposa de Urías, luego de David, y se convirtió en madre del rey Salomón.", "Bate-Seba foi esposa de Urias, depois de Davi, e se tornou mãe do rei Salomão.", "Bathsheba fut l'épouse d'Urie, puis de David, et devint la mère du roi Salomon.", "2 Samuele 12:24"),

  createQuestion(604, "Chi era il padre di re Davide?", "Who was King David's father?", "¿Quién era el padre del rey David?", "Quem era o pai do rei Davi?", "Qui était le père du roi David?",
    ["Saul", "Iesse", "Boaz", "Obed"], ["Saul", "Jesse", "Boaz", "Obed"], ["Saúl", "Isaí", "Booz", "Obed"], ["Saul", "Jessé", "Boaz", "Obede"], ["Saül", "Jessé", "Boaz", "Obed"],
    1, "Personaggi Biblici", "easy", "Iesse di Betlemme era il padre di Davide, il più giovane dei suoi otto figli.", "Jesse of Bethlehem was David's father, the youngest of his eight sons.", "Isaí de Belén era el padre de David, el más joven de sus ocho hijos.", "Jessé de Belém era o pai de Davi, o mais jovem de seus oito filhos.", "Jessé de Bethléem était le père de David, le plus jeune de ses huit fils.", "1 Samuele 16:10-11"),

  createQuestion(605, "Chi interpretò i sogni nella prigione egiziana?", "Who interpreted dreams in the Egyptian prison?", "¿Quién interpretó los sueños en la prisión egipcia?", "Quem interpretou sonhos na prisão egípcia?", "Qui a interprété les rêves dans la prison égyptienne?",
    ["Mosè", "Giuseppe", "Daniele", "Elia"], ["Moses", "Joseph", "Daniel", "Elijah"], ["Moisés", "José", "Daniel", "Elías"], ["Moisés", "José", "Daniel", "Elias"], ["Moïse", "Joseph", "Daniel", "Élie"],
    1, "Personaggi Biblici", "easy", "Giuseppe interpretò i sogni del coppiere e del panettiere del Faraone mentre era in prigione.", "Joseph interpreted the dreams of Pharaoh's cupbearer and baker while in prison.", "José interpretó los sueños del copero y del panadero del Faraón mientras estaba en prisión.", "José interpretou os sonhos do copeiro e do padeiro do Faraó enquanto estava na prisão.", "Joseph a interprété les rêves de l'échanson et du boulanger de Pharaon pendant qu'il était en prison.", "Genesi 40:8-19"),

  createQuestion(606, "Chi era il marito di Priscilla?", "Who was Priscilla's husband?", "¿Quién era el esposo de Priscila?", "Quem era o marido de Priscila?", "Qui était le mari de Priscille?",
    ["Paolo", "Aquila", "Sila", "Barnaba"], ["Paul", "Aquila", "Silas", "Barnabas"], ["Pablo", "Aquila", "Silas", "Bernabé"], ["Paulo", "Áquila", "Silas", "Barnabé"], ["Paul", "Aquilas", "Silas", "Barnabas"],
    1, "Personaggi Biblici", "medium", "Aquila e Priscilla erano una coppia di ebrei cristiani che lavoravano con Paolo e ospitavano chiese nelle loro case.", "Aquila and Priscilla were a Jewish Christian couple who worked with Paul and hosted churches in their homes.", "Aquila y Priscila eran una pareja de judíos cristianos que trabajaban con Pablo y hospedaban iglesias en sus casas.", "Áquila e Priscila eram um casal de judeus cristãos que trabalhavam com Paulo e hospedavam igrejas em suas casas.", "Aquilas et Priscille étaient un couple de Juifs chrétiens qui travaillaient avec Paul et accueillaient des églises dans leurs maisons.", "Atti 18:2"),

  createQuestion(607, "Chi era il bisnonno del re Davide?", "Who was King David's great-grandfather?", "¿Quién era el bisabuelo del rey David?", "Quem era o bisavô do rei Davi?", "Qui était l'arrière-grand-père du roi David?",
    ["Boaz", "Obed", "Iesse", "Nahshon"], ["Boaz", "Obed", "Jesse", "Nahshon"], ["Booz", "Obed", "Isaí", "Naasón"], ["Boaz", "Obede", "Jessé", "Naasson"], ["Boaz", "Obed", "Jessé", "Nachshon"],
    0, "Personaggi Biblici", "hard", "Boaz sposò Rut e divenne il bisnonno di Davide attraverso la linea: Boaz → Obed → Iesse → Davide.", "Boaz married Ruth and became David's great-grandfather through the line: Boaz → Obed → Jesse → David.", "Booz se casó con Rut y se convirtió en bisabuelo de David a través de la línea: Booz → Obed → Isaí → David.", "Boaz se casou com Rute e se tornou bisavô de Davi através da linhagem: Boaz → Obede → Jessé → Davi.", "Boaz a épousé Ruth et est devenu l'arrière-grand-père de David par la lignée: Boaz → Obed → Jessé → David.", "Rut 4:21-22"),

  createQuestion(608, "Chi era il discepolo amato di Gesù?", "Who was Jesus' beloved disciple?", "¿Quién era el discípulo amado de Jesús?", "Quem era o discípulo amado de Jesus?", "Qui était le disciple bien-aimé de Jésus?",
    ["Pietro", "Giovanni", "Giacomo", "Andrea"], ["Peter", "John", "James", "Andrew"], ["Pedro", "Juan", "Santiago", "Andrés"], ["Pedro", "João", "Tiago", "André"], ["Pierre", "Jean", "Jacques", "André"],
    1, "Personaggi Biblici", "easy", "Giovanni si identifica come 'il discepolo che Gesù amava' nel suo Vangelo, ed era particolarmente vicino a Gesù.", "John identifies himself as 'the disciple whom Jesus loved' in his Gospel, and was particularly close to Jesus.", "Juan se identifica como 'el discípulo a quien Jesús amaba' en su Evangelio, y era particularmente cercano a Jesús.", "João se identifica como 'o discípulo a quem Jesus amava' em seu Evangelho, e era particularmente próximo de Jesus.", "Jean s'identifie comme 'le disciple que Jésus aimait' dans son Évangile, et était particulièrement proche de Jésus.", "Giovanni 21:20"),

  createQuestion(609, "Chi era la profetessa che giudicò Israele?", "Who was the prophetess who judged Israel?", "¿Quién era la profetisa que juzgó a Israel?", "Quem era a profetisa que julgou Israel?", "Qui était la prophétesse qui a jugé Israël?",
    ["Miriam", "Debora", "Anna", "Culda"], ["Miriam", "Deborah", "Hannah", "Huldah"], ["Miriam", "Débora", "Ana", "Hulda"], ["Miriã", "Débora", "Ana", "Hulda"], ["Miriam", "Débora", "Anne", "Hulda"],
    1, "Personaggi Biblici", "medium", "Debora fu l'unica donna giudice d'Israele, profetessa e leader militare che guidò la vittoria contro Sisera.", "Deborah was the only female judge of Israel, a prophetess and military leader who led the victory against Sisera.", "Débora fue la única mujer juez de Israel, profetisa y líder militar que dirigió la victoria contra Sísara.", "Débora foi a única mulher juíza de Israel, profetisa e líder militar que liderou a vitória contra Sísera.", "Débora fut la seule femme juge d'Israël, prophétesse et chef militaire qui a mené la victoire contre Sisera.", "Giudici 4:4"),

  createQuestion(610, "Chi era la nonna di Timoteo?", "Who was Timothy's grandmother?", "¿Quién era la abuela de Timoteo?", "Quem era a avó de Timóteo?", "Qui était la grand-mère de Timothée?",
    ["Eunice", "Loide", "Priscilla", "Febe"], ["Eunice", "Lois", "Priscilla", "Phoebe"], ["Eunice", "Loida", "Priscila", "Febe"], ["Eunice", "Loide", "Priscila", "Febe"], ["Eunice", "Loïs", "Priscille", "Phoebé"],
    1, "Personaggi Biblici", "hard", "Loide era la nonna di Timoteo, elogiata da Paolo per la sua fede sincera che trasmise alla famiglia.", "Lois was Timothy's grandmother, praised by Paul for her sincere faith which she passed on to her family.", "Loida era la abuela de Timoteo, elogiada por Pablo por su fe sincera que transmitió a su familia.", "Loide era a avó de Timóteo, elogiada por Paulo por sua fé sincera que ela transmitiu à sua família.", "Loïs était la grand-mère de Timothée, louée par Paul pour sa foi sincère qu'elle a transmise à sa famille.", "2 Timoteo 1:5"),

  // More categories continue...
  // I Quattro Vangeli, Miracoli - continuing...

  // ============= I QUATTRO VANGELI (100 questions) =============
  createQuestion(701, "Chi scrisse il primo Vangelo?", "Who wrote the first Gospel?", "¿Quién escribió el primer Evangelio?", "Quem escreveu o primeiro Evangelho?", "Qui a écrit le premier Évangile?",
    ["Marco", "Matteo", "Luca", "Giovanni"], ["Mark", "Matthew", "Luke", "John"], ["Marcos", "Mateo", "Lucas", "Juan"], ["Marcos", "Mateus", "Lucas", "João"], ["Marc", "Matthieu", "Luc", "Jean"],
    1, "I Quattro Vangeli", "easy", "Secondo la tradizione, Matteo scrisse il primo Vangelo in ebraico per i credenti ebrei.", "According to tradition, Matthew wrote the first Gospel in Hebrew for Jewish believers.", "Según la tradición, Mateo escribió el primer Evangelio en hebreo para los creyentes judíos.", "Segundo a tradição, Mateus escreveu o primeiro Evangelho em hebraico para os crentes judeus.", "Selon la tradition, Matthieu a écrit le premier Évangile en hébreu pour les croyants juifs.", "Vangeli"),

  createQuestion(702, "Qual è il Vangelo più breve?", "Which is the shortest Gospel?", "¿Cuál es el Evangelio más corto?", "Qual é o Evangelho mais curto?", "Quel est l'Évangile le plus court?",
    ["Matteo", "Marco", "Luca", "Giovanni"], ["Matthew", "Mark", "Luke", "John"], ["Mateo", "Marcos", "Lucas", "Juan"], ["Mateus", "Marcos", "Lucas", "João"], ["Matthieu", "Marc", "Luc", "Jean"],
    1, "I Quattro Vangeli", "easy", "Marco è il Vangelo più breve con soli 16 capitoli, caratterizzato da uno stile rapido e dinamico.", "Mark is the shortest Gospel with only 16 chapters, characterized by a quick and dynamic style.", "Marcos es el Evangelio más corto con solo 16 capítulos, caracterizado por un estilo rápido y dinámico.", "Marcos é o Evangelho mais curto com apenas 16 capítulos, caracterizado por um estilo rápido e dinâmico.", "Marc est l'Évangile le plus court avec seulement 16 chapitres, caractérisé par un style rapide et dynamique.", "Marco"),

  createQuestion(703, "A chi era indirizzato il Vangelo di Luca?", "To whom was the Gospel of Luke addressed?", "¿A quién estaba dirigido el Evangelio de Lucas?", "A quem o Evangelho de Lucas foi endereçado?", "À qui l'Évangile de Luc était-il adressé?",
    ["Timoteo", "Teofilo", "Paolo", "Pietro"], ["Timothy", "Theophilus", "Paul", "Peter"], ["Timoteo", "Teófilo", "Pablo", "Pedro"], ["Timóteo", "Teófilo", "Paulo", "Pedro"], ["Timothée", "Théophile", "Paul", "Pierre"],
    1, "I Quattro Vangeli", "medium", "Luca indirizzò il suo Vangelo e gli Atti degli Apostoli a Teofilo, probabilmente un nobile romano.", "Luke addressed his Gospel and the Acts of the Apostles to Theophilus, probably a Roman nobleman.", "Lucas dirigió su Evangelio y los Hechos de los Apóstoles a Teófilo, probablemente un noble romano.", "Lucas endereçou seu Evangelho e os Atos dos Apóstolos a Teófilo, provavelmente um nobre romano.", "Luc a adressé son Évangile et les Actes des Apôtres à Théophile, probablement un noble romain.", "Luca 1:3"),

  createQuestion(704, "Quale Vangelo inizia con 'In principio era il Verbo'?", "Which Gospel begins with 'In the beginning was the Word'?", "¿Qué Evangelio comienza con 'En el principio era el Verbo'?", "Qual Evangelho começa com 'No princípio era o Verbo'?", "Quel Évangile commence par 'Au commencement était la Parole'?",
    ["Matteo", "Marco", "Luca", "Giovanni"], ["Matthew", "Mark", "Luke", "John"], ["Mateo", "Marcos", "Lucas", "Juan"], ["Mateus", "Marcos", "Lucas", "João"], ["Matthieu", "Marc", "Luc", "Jean"],
    3, "I Quattro Vangeli", "easy", "Il Vangelo di Giovanni inizia con un prologo teologico che presenta Gesù come il Logos divino, eterno con Dio.", "The Gospel of John begins with a theological prologue presenting Jesus as the divine Logos, eternal with God.", "El Evangelio de Juan comienza con un prólogo teológico que presenta a Jesús como el Logos divino, eterno con Dios.", "O Evangelho de João começa com um prólogo teológico apresentando Jesus como o Logos divino, eterno com Deus.", "L'Évangile de Jean commence par un prologue théologique présentant Jésus comme le Logos divin, éternel avec Dieu.", "Giovanni 1:1"),

  createQuestion(705, "Quale Vangelo contiene le beatitudini?", "Which Gospel contains the beatitudes?", "¿Qué Evangelio contiene las bienaventuranzas?", "Qual Evangelho contém as bem-aventuranças?", "Quel Évangile contient les béatitudes?",
    ["Matteo", "Marco", "Luca", "Giovanni"], ["Matthew", "Mark", "Luke", "John"], ["Mateo", "Marcos", "Lucas", "Juan"], ["Mateus", "Marcos", "Lucas", "João"], ["Matthieu", "Marc", "Luc", "Jean"],
    0, "I Quattro Vangeli", "easy", "Le beatitudini sono parte del Sermone sul Monte, registrato in Matteo capitoli 5-7.", "The beatitudes are part of the Sermon on the Mount, recorded in Matthew chapters 5-7.", "Las bienaventuranzas son parte del Sermón del Monte, registrado en Mateo capítulos 5-7.", "As bem-aventuranças fazem parte do Sermão da Montanha, registrado em Mateus capítulos 5-7.", "Les béatitudes font partie du Sermon sur la Montagne, enregistré dans Matthieu chapitres 5-7.", "Matteo 5:3-12"),

  // ============= MIRACOLI (100 questions) =============
  createQuestion(801, "Quanti lebbrosi Gesù guarì mentre andavano dal sacerdote?", "How many lepers did Jesus heal while they were going to the priest?", "¿Cuántos leprosos sanó Jesús mientras iban al sacerdote?", "Quantos leprosos Jesus curou enquanto iam ao sacerdote?", "Combien de lépreux Jésus a-t-il guéris pendant qu'ils allaient chez le prêtre?",
    ["5", "7", "10", "12"], ["5", "7", "10", "12"], ["5", "7", "10", "12"], ["5", "7", "10", "12"], ["5", "7", "10", "12"],
    2, "Miracoli", "easy", "Gesù guarì 10 lebbrosi, ma solo uno, un Samaritano, tornò a ringraziarlo.", "Jesus healed 10 lepers, but only one, a Samaritan, returned to thank him.", "Jesús sanó a 10 leprosos, pero solo uno, un samaritano, regresó a agradecerle.", "Jesus curou 10 leprosos, mas apenas um, um samaritano, voltou para agradecer-lhe.", "Jésus a guéri 10 lépreux, mais un seul, un Samaritain, est revenu le remercier.", "Luca 17:12-19"),

  createQuestion(802, "Chi risuscitò Gesù dopo quattro giorni nella tomba?", "Who did Jesus raise after four days in the tomb?", "¿A quién resucitó Jesús después de cuatro días en la tumba?", "Quem Jesus ressuscitou após quatro dias no túmulo?", "Qui Jésus a-t-il ressuscité après quatre jours dans le tombeau?",
    ["La figlia di Giairo", "Il figlio della vedova", "Lazzaro", "Tabita"], ["Jairus' daughter", "The widow's son", "Lazarus", "Tabitha"], ["La hija de Jairo", "El hijo de la viuda", "Lázaro", "Tabita"], ["A filha de Jairo", "O filho da viúva", "Lázaro", "Tabita"], ["La fille de Jaïre", "Le fils de la veuve", "Lazare", "Tabitha"],
    2, "Miracoli", "easy", "Lazzaro di Betania fu risuscitato da Gesù dopo essere stato morto per quattro giorni, un miracolo che stupì tutti.", "Lazarus of Bethany was raised by Jesus after being dead for four days, a miracle that amazed everyone.", "Lázaro de Betania fue resucitado por Jesús después de estar muerto por cuatro días, un milagro que asombró a todos.", "Lázaro de Betânia foi ressuscitado por Jesus após estar morto por quatro dias, um milagre que surpreendeu a todos.", "Lazare de Béthanie a été ressuscité par Jésus après avoir été mort pendant quatre jours, un miracle qui a étonné tout le monde.", "Giovanni 11:38-44"),

  createQuestion(803, "Quale miracolo fece Gesù al paralitico calato dal tetto?", "What miracle did Jesus perform for the paralytic lowered through the roof?", "¿Qué milagro hizo Jesús al paralítico bajado por el techo?", "Qual milagre Jesus fez ao paralítico descido pelo telhado?", "Quel miracle Jésus a-t-il accompli pour le paralytique descendu par le toit?",
    ["Lo guarì", "Lo perdonò e lo guarì", "Gli diede da mangiare", "Lo battezzò"], ["He healed him", "He forgave and healed him", "He fed him", "He baptized him"], ["Lo sanó", "Lo perdonó y lo sanó", "Le dio de comer", "Lo bautizó"], ["O curou", "O perdoou e o curou", "Deu-lhe de comer", "O batizou"], ["Il l'a guéri", "Il l'a pardonné et guéri", "Il l'a nourri", "Il l'a baptisé"],
    1, "Miracoli", "easy", "Gesù prima perdonò i peccati del paralitico, poi lo guarì per dimostrare la sua autorità di perdonare i peccati.", "Jesus first forgave the paralytic's sins, then healed him to demonstrate his authority to forgive sins.", "Jesús primero perdonó los pecados del paralítico, luego lo sanó para demostrar su autoridad para perdonar pecados.", "Jesus primeiro perdoou os pecados do paralítico, depois o curou para demonstrar sua autoridade de perdoar pecados.", "Jésus a d'abord pardonné les péchés du paralytique, puis l'a guéri pour démontrer son autorité de pardonner les péchés.", "Marco 2:1-12"),

  createQuestion(804, "Chi camminò sull'acqua insieme a Gesù?", "Who walked on water with Jesus?", "¿Quién caminó sobre el agua junto con Jesús?", "Quem andou sobre a água junto com Jesus?", "Qui a marché sur l'eau avec Jésus?",
    ["Giovanni", "Giacomo", "Pietro", "Andrea"], ["John", "James", "Peter", "Andrew"], ["Juan", "Santiago", "Pedro", "Andrés"], ["João", "Tiago", "Pedro", "André"], ["Jean", "Jacques", "Pierre", "André"],
    2, "Miracoli", "easy", "Pietro camminò sulle acque verso Gesù, ma iniziò ad affondare quando perse la fede e distolse lo sguardo.", "Peter walked on the water toward Jesus, but began to sink when he lost faith and looked away.", "Pedro caminó sobre las aguas hacia Jesús, pero comenzó a hundirse cuando perdió la fe y apartó la mirada.", "Pedro caminhou sobre as águas em direção a Jesus, mas começou a afundar quando perdeu a fé e desviou o olhar.", "Pierre a marché sur l'eau vers Jésus, mais a commencé à couler quand il a perdu la foi et a détourné le regard.", "Matteo 14:28-31"),

  createQuestion(805, "Quale parte del corpo Gesù guarì al servo del sommo sacerdote?", "What part of the body did Jesus heal on the high priest's servant?", "¿Qué parte del cuerpo sanó Jesús al siervo del sumo sacerdote?", "Qual parte do corpo Jesus curou no servo do sumo sacerdote?", "Quelle partie du corps Jésus a-t-il guérie sur le serviteur du grand prêtre?",
    ["La mano", "Il piede", "L'orecchio", "L'occhio"], ["The hand", "The foot", "The ear", "The eye"], ["La mano", "El pie", "La oreja", "El ojo"], ["A mão", "O pé", "A orelha", "O olho"], ["La main", "Le pied", "L'oreille", "L'œil"],
    2, "Miracoli", "medium", "Pietro tagliò l'orecchio di Malco durante l'arresto di Gesù, ma Gesù lo guarì immediatamente.", "Peter cut off Malchus' ear during Jesus' arrest, but Jesus healed it immediately.", "Pedro cortó la oreja de Malco durante el arresto de Jesús, pero Jesús la sanó inmediatamente.", "Pedro cortou a orelha de Malco durante a prisão de Jesus, mas Jesus a curou imediatamente.", "Pierre a coupé l'oreille de Malchus lors de l'arrestation de Jésus, mais Jésus l'a guérie immédiatement.", "Luca 22:50-51"),
];

export const categories = [
  {
    id: "oldTestament",
    name: "Antico Testamento",
    description: "Dalla creazione fino ai profeti",
    icon: "scroll",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "newTestament",
    name: "Nuovo Testamento",
    description: "La vita di Gesù e gli apostoli",
    icon: "book-open",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "apocalypse",
    name: "Apocalisse",
    description: "Le visioni profetiche dell'apostolo Giovanni",
    icon: "flame",
    color: "from-red-500 to-rose-600",
  },
  {
    id: "paulineLetters",
    name: "Lettere Paoline",
    description: "Gli scritti dell'apostolo Paolo",
    icon: "mail",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "actsApostles",
    name: "Atti degli Apostoli",
    description: "La storia della prima Chiesa",
    icon: "users",
    color: "from-cyan-500 to-teal-600",
  },
  {
    id: "pentateuch",
    name: "Pentateuco",
    description: "I primi cinque libri della Bibbia",
    icon: "scroll",
    color: "from-emerald-500 to-green-600",
  },
  {
    id: "biblicalCharacters",
    name: "Personaggi Biblici",
    description: "I grandi protagonisti della Bibbia",
    icon: "user",
    color: "from-pink-500 to-fuchsia-600",
  },
  {
    id: "fourGospels",
    name: "I Quattro Vangeli",
    description: "Matteo, Marco, Luca e Giovanni",
    icon: "book-open",
    color: "from-yellow-500 to-amber-600",
  },
  {
    id: "miracles",
    name: "Miracoli",
    description: "I miracoli di Gesù e dei profeti",
    icon: "sparkles",
    color: "from-sky-500 to-blue-600",
  },
];

// Category name mapping for quiz filtering
const categoryNameMap: { [key: string]: string } = {
  "Antico Testamento": "Antico Testamento",
  "Nuovo Testamento": "Nuovo Testamento",
  "Apocalisse": "Apocalisse",
  "Lettere Paoline": "Lettere Paoline",
  "Atti degli Apostoli": "Atti degli Apostoli",
  "Pentateuco": "Pentateuco",
  "Personaggi Biblici": "Personaggi Biblici",
  "I Quattro Vangeli": "I Quattro Vangeli",
  "Miracoli": "Miracoli",
};

export const getQuestionsByCategory = (category: string): Question[] => {
  return questions.filter((q) => q.category === category);
};

export const getFullBibleQuestions = (count: number): Question[] => {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, questions.length));
};

export const getRandomQuestions = (count: number): Question[] => {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, questions.length));
};

export const getTranslatedQuestion = (question: Question, lang: string): string => {
  if (question.questions && question.questions[lang as keyof typeof question.questions]) {
    return question.questions[lang as keyof typeof question.questions];
  }
  return question.question;
};

export const getTranslatedOptions = (question: Question, lang: string): string[] => {
  if (question.optionsTranslated && question.optionsTranslated[lang as keyof typeof question.optionsTranslated]) {
    return question.optionsTranslated[lang as keyof typeof question.optionsTranslated];
  }
  return question.options;
};

export const getTranslatedExplanation = (question: Question, lang: string): string => {
  if (question.explanations && question.explanations[lang as keyof typeof question.explanations]) {
    return question.explanations[lang as keyof typeof question.explanations];
  }
  return question.explanation || "";
};
