export interface DailyVerse {
  id: number;
  reference: string;
  text: {
    it: string;
    en: string;
  };
}

export const dailyVerses: DailyVerse[] = [
  {
    id: 1,
    reference: "Giovanni 3:16",
    text: {
      it: "Perché Dio ha tanto amato il mondo, che ha dato il suo unigenito Figlio, affinché chiunque crede in lui non perisca, ma abbia vita eterna.",
      en: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    },
  },
  {
    id: 2,
    reference: "Salmo 23:1",
    text: {
      it: "Il Signore è il mio pastore: non manco di nulla.",
      en: "The Lord is my shepherd, I lack nothing.",
    },
  },
  {
    id: 3,
    reference: "Filippesi 4:13",
    text: {
      it: "Tutto posso in colui che mi dà la forza.",
      en: "I can do all this through him who gives me strength.",
    },
  },
  {
    id: 4,
    reference: "Romani 8:28",
    text: {
      it: "Del resto, noi sappiamo che tutto concorre al bene di coloro che amano Dio.",
      en: "And we know that in all things God works for the good of those who love him.",
    },
  },
  {
    id: 5,
    reference: "Isaia 41:10",
    text: {
      it: "Non temere, perché io sono con te; non smarrirti, perché io sono il tuo Dio.",
      en: "So do not fear, for I am with you; do not be dismayed, for I am your God.",
    },
  },
  {
    id: 6,
    reference: "Proverbi 3:5-6",
    text: {
      it: "Confida nel Signore con tutto il cuore e non appoggiarti sulla tua intelligenza.",
      en: "Trust in the Lord with all your heart and lean not on your own understanding.",
    },
  },
  {
    id: 7,
    reference: "Matteo 11:28",
    text: {
      it: "Venite a me, voi tutti che siete affaticati e oppressi, e io vi ristorerò.",
      en: "Come to me, all you who are weary and burdened, and I will give you rest.",
    },
  },
];

export const getDailyVerse = (): DailyVerse => {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  const index = dayOfYear % dailyVerses.length;
  return dailyVerses[index];
};
