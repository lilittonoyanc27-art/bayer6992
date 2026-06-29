export interface Sentence {
  id: string;
  spanish: string;
  armenian: string;
}

export interface Question {
  id: string;
  questionEs: string;
  questionAm: string;
  answerEs: string;
  answerAm: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    key: string;
    textEs: string;
    textAm?: string;
  }[];
  correctAnswer: string;
  explanationEs: string;
  explanationAm: string;
}

export interface VocabWord {
  spanish: string;
  armenian: string;
  category: 'objects' | 'nature' | 'clothing' | 'colors' | 'time';
  gender?: 'm' | 'f';
}

export interface Chapter {
  id: string;
  titleEs: string;
  titleAm: string;
  iconName: string;
  descriptionEs: string;
  descriptionAm: string;
  sentences: Sentence[];
  questions: Question[];
  quiz: QuizQuestion[];
}

export const vocabList: VocabWord[] = [
  { spanish: "el teléfono", armenian: "հեռախոս", category: "objects", gender: "m" },
  { spanish: "el ordenador", armenian: "համակարգիչ", category: "objects", gender: "m" },
  { spanish: "la mochila", armenian: "պայուսակ", category: "objects", gender: "f" },
  { spanish: "el cuaderno", armenian: "տետր", category: "objects", gender: "m" },
  { spanish: "el lápiz", armenian: "մատիտ", category: "objects", gender: "m" },
  { spanish: "el bolígrafo", armenian: "գրիչ", category: "objects", gender: "m" },
  { spanish: "la llave", armenian: "բանալի", category: "objects", gender: "f" },
  { spanish: "la mesa", armenian: "սեղան", category: "objects", gender: "f" },
  { spanish: "la mañana", armenian: "առավոտ", category: "time", gender: "f" },
  { spanish: "la noche", armenian: "գիշեր", category: "time", gender: "f" },
  { spanish: "la película", armenian: "ֆիլմ", category: "objects", gender: "f" },
  { spanish: "la montaña", armenian: "սար", category: "nature", gender: "f" },
  { spanish: "el río", armenian: "գետ", category: "nature", gender: "m" },
  { spanish: "el cielo", armenian: "երկինք", category: "nature", gender: "m" },
  { spanish: "la estrella", armenian: "աստղ", category: "nature", gender: "f" },
  { spanish: "el espejo", armenian: "հայելի", category: "objects", gender: "m" },
  { spanish: "el peine", armenian: "սանր", category: "objects", gender: "m" },
  { spanish: "la cuchara", armenian: "գդալ", category: "objects", gender: "f" },
  { spanish: "el tenedor", armenian: "պատառաքաղ", category: "objects", gender: "m" },
  { spanish: "el cuchillo", armenian: "դանակ", category: "objects", gender: "m" },
  { spanish: "el abrigo", armenian: "վերարկու", category: "clothing", gender: "m" },
  { spanish: "la chaqueta", armenian: "բաճկոն", category: "clothing", gender: "f" },
  { spanish: "el pantalón", armenian: "տաբատ", category: "clothing", gender: "m" },
  { spanish: "el sombrero", armenian: "գլխարկ", category: "clothing", gender: "m" },
  { spanish: "negro", armenian: "սև", category: "colors" },
  { spanish: "gris", armenian: "մոխրագույն", category: "colors" },
  { spanish: "azul", armenian: "կապույտ", category: "colors" },
  { spanish: "rojo", armenian: "կարմիր", category: "colors" },
  { spanish: "verde", armenian: "կանաչ", category: "colors" },
  { spanish: "amarillo", armenian: "դեղին", category: "colors" },
  { spanish: "plateado", armenian: "արծաթագույն", category: "colors" },
  { spanish: "marrón", armenian: "շագանակագույն", category: "colors" },
  { spanish: "blanco", armenian: "սպիտակ", category: "colors" }
];

export const chapters: Chapter[] = [
  {
    id: "mi-dia",
    titleEs: "Mi día",
    titleAm: "Իմ օրը",
    iconName: "Sun",
    descriptionEs: "Aprende el vocabulario sobre objetos cotidianos y la rutina diaria en español.",
    descriptionAm: "Սովորեք առօրյա իրերի և օրվա գրաֆիկի վերաբերյալ բառապաշարը իսպաներենով։",
    sentences: [
      { id: "md1", spanish: "Tengo un teléfono.", armenian: "Ես ունեմ հեռախոս։" },
      { id: "md2", spanish: "También tengo un ordenador.", armenian: "Ես նաև ունեմ համակարգիչ։" },
      { id: "md3", spanish: "En mi mochila hay un cuaderno, un lápiz y un bolígrafo.", armenian: "Իմ պայուսակում կա տետր, մատիտ և գրիչ։" },
      { id: "md4", spanish: "La llave está en la mesa.", armenian: "Բանալին սեղանի վրա է։" },
      { id: "md5", spanish: "Por la mañana escribo en mi cuaderno.", armenian: "Առավոտյան ես գրում եմ իմ տետրում։" },
      { id: "md6", spanish: "Uso el lápiz y el bolígrafo.", armenian: "Ես օգտագործում եմ մատիտը և գրիչը։" },
      { id: "md7", spanish: "Después miro una película en el ordenador.", armenian: "Հետո ես ֆիլմ եմ դիտում համակարգչով։" },
      { id: "md8", spanish: "En la película hay una montaña, un río y un cielo azul.", armenian: "Ֆիլմում կա սար, գետ և կապույտ երկինք։" },
      { id: "md9", spanish: "Por la noche veo una estrella en el cielo.", armenian: "Գիշերը ես երկնքում տեսնում եմ աստղ։" },
      { id: "md10", spanish: "En el baño hay un espejo y un peine.", armenian: "Լոգարանում կա հայելի և սանր։" },
      { id: "md11", spanish: "En la cocina hay una cuchara, un tenedor y un cuchillo.", armenian: "Խոհանոցում կա գդալ, պատառաքաղ և դանակ։" },
      { id: "md12", spanish: "Cuando salgo, llevo un abrigo, una chaqueta, un pantalón y un sombrero.", armenian: "Երբ դուրս եմ գալիս, հագնում եմ վերարկու, բաճկոն, տաբատ և գլխարկ։" },
      { id: "md13", spanish: "Me gusta mi día.", armenian: "Ինձ դուր է գալիս իմ օրը։" }
    ],
    questions: [
      {
        id: "mdq1",
        questionEs: "¿Qué tengo?",
        questionAm: "Ի՞նչ ունեմ ես։",
        answerEs: "Tengo un teléfono. (Y también tengo un ordenador).",
        answerAm: "Ես ունեմ հեռախոս։ (Եվ ես նաև ունեմ համակարգիչ)։"
      },
      {
        id: "mdq2",
        questionEs: "¿Qué hay en mi mochila?",
        questionAm: "Ի՞նչ կա իմ պայուսակում (մոչիլայում)։",
        answerEs: "Hay un cuaderno, un lápiz y un bolígrafo.",
        answerAm: "Կա տետր, մատիտ և գրիչ։"
      },
      {
        id: "mdq3",
        questionEs: "¿Dónde está la llave?",
        questionAm: "Որտե՞ղ է բանալին։",
        answerEs: "La llave está en la mesa.",
        answerAm: "Բանալին սեղանի վրա է։"
      },
      {
        id: "mdq4",
        questionEs: "¿Qué veo en la película?",
        questionAm: "Ի՞նչ եմ տեսնում ֆիլմում։",
        answerEs: "Veo una montaña, un río y un cielo azul.",
        answerAm: "Ես տեսնում եմ սար, գետ և կապույտ երկինք։"
      },
      {
        id: "mdq5",
        questionEs: "¿Qué hay en la cocina?",
        questionAm: "Ի՞նչ կա խոհանոցում։",
        answerEs: "Hay una cuchara, un tenedor y un cuchillo.",
        answerAm: "Կա գդալ, պատառաքաղ և դանակ։"
      },
      {
        id: "mdq6",
        questionEs: "¿Qué llevo cuando salgo?",
        questionAm: "Ի՞նչ եմ հագնում/տանում, երբ դուրս եմ գալիս։",
        answerEs: "Llevo un abrigo, una chaqueta, un pantalón y un sombrero.",
        answerAm: "Հագնում եմ վերարկու, բաճկոն, տաբատ և գլխարկ։"
      }
    ],
    quiz: [
      {
        id: "mdqz1",
        question: "La llave está en ___.",
        options: [
          { key: "A", textEs: "la mochila", textAm: "պայուսակում" },
          { key: "B", textEs: "la mesa", textAm: "սեղանի վրա" },
          { key: "C", textEs: "el baño", textAm: "լոգարանում" }
        ],
        correctAnswer: "B",
        explanationEs: "En el texto se menciona: 'La llave está en la mesa.'",
        explanationAm: "Տեքստում նշված է. «Բանալին սեղանի վրա է»։"
      },
      {
        id: "mdqz2",
        question: "¿Qué hay en mi mochila?",
        options: [
          { key: "A", textEs: "un ordenador y un teléfono", textAm: "համակարգիչ և հեռախոս" },
          { key: "B", textEs: "un cuaderno, un lápiz y un bolígrafo", textAm: "տետր, մատիտ և գրիչ" },
          { key: "C", textEs: "un espejo y un peine", textAm: "հայելի և սանր" }
        ],
        correctAnswer: "B",
        explanationEs: "En mi mochila hay un cuaderno, un lápiz y un bolígrafo.",
        explanationAm: "Իմ պայուսակում կա տետր, մատիտ և գրիչ։"
      },
      {
        id: "mdqz3",
        question: "¿Cuándo escribo en mi cuaderno?",
        options: [
          { key: "A", textEs: "Por la mañana", textAm: "Առավոտյան" },
          { key: "B", textEs: "Por la tarde", textAm: "Կեսօրից հետո" },
          { key: "C", textEs: "Por la noche", textAm: "Գիշերը" }
        ],
        correctAnswer: "A",
        explanationEs: "El texto dice: 'Por la mañana escribo en mi cuaderno.'",
        explanationAm: "Տեքստում ասվում է. «Առավոտյան ես գրում եմ իմ տետրում»։"
      },
      {
        id: "mdqz4",
        question: "¿En dónde hay una cuchara, un tenedor y un cuchillo?",
        options: [
          { key: "A", textEs: "En el baño", textAm: "Լոգարանում" },
          { key: "B", textEs: "En la mochila", textAm: "Պայուսակում" },
          { key: "C", textEs: "En la cocina", textAm: "Խոհանոցում" }
        ],
        correctAnswer: "C",
        explanationEs: "El texto dice: 'En la cocina hay una cuchara, un tenedor y un cuchillo.'",
        explanationAm: "Տեքստում ասվում է. «Խոհանոցում կա գդալ, պատառաքաղ և դանակ»։"
      },
      {
        id: "mdqz5",
        question: "¿Qué veo en la película?",
        options: [
          { key: "A", textEs: "un ordenador y un teléfono", textAm: "համակարգիչ և հեռախոս" },
          { key: "B", textEs: "una montaña, un río y un cielo azul", textAm: "սար, գետ և կապույտ երկինք" },
          { key: "C", textEs: "un abrigo y una chaqueta", textAm: "վերարկու և բաճկոն" }
        ],
        correctAnswer: "B",
        explanationEs: "El texto dice: 'En la película hay una montaña, un río y un cielo azul.'",
        explanationAm: "Տեքստում ասվում է. «Ֆիլմում կա սար, գետ և կապույտ երկինք»։"
      }
    ]
  },
  {
    id: "los-colores",
    titleEs: "Los colores",
    titleAm: "Գույները",
    iconName: "Palette",
    descriptionEs: "Aprende los nombres de los colores en español con oraciones descriptivas sencillas.",
    descriptionAm: "Սովորեք գույների անունները իսպաներենով պարզ նկարագրական նախադասություններով։",
    sentences: [
      { id: "lc1", spanish: "Me gustan mucho los colores.", armenian: "Ես շատ եմ սիրում գույները։" },
      { id: "lc2", spanish: "Mi teléfono es negro.", armenian: "Իմ հեռախոսը սև է։" },
      { id: "lc3", spanish: "Mi ordenador es gris.", armenian: "Իմ համակարգիչը մոխրագույն է։" },
      { id: "lc4", spanish: "Mi cuaderno es azul.", armenian: "Իմ տետրը կապույտ է։" },
      { id: "lc5", spanish: "Mi lápiz es rojo.", armenian: "Իմ մատիտը կարմիր է։" },
      { id: "lc6", spanish: "Mi bolígrafo es verde.", armenian: "Իմ գրիչը կանաչ է։" },
      { id: "lc7", spanish: "La llave es amarilla.", armenian: "Բանալին դեղին է։" },
      { id: "lc8", spanish: "El cielo es azul.", armenian: "Երկինքը կապույտ է։" },
      { id: "lc9", spanish: "La estrella es amarilla.", armenian: "Աստղը դեղին է։" },
      { id: "lc10", spanish: "La montaña es verde.", armenian: "Սարը կանաչ է։" },
      { id: "lc11", spanish: "El río es azul.", armenian: "Գետը կապույտ է։" },
      { id: "lc12", spanish: "El espejo es plateado.", armenian: "Հայելին արծաթագույն է։" },
      { id: "lc13", spanish: "El peine es marrón.", armenian: "Սանրը շագանակագույն է։" },
      { id: "lc14", spanish: "La cuchara es plateada.", armenian: "Գդալը արծաթագույն է։" },
      { id: "lc15", spanish: "El tenedor es gris.", armenian: "Պատառաքաղը մոխրագույն է։" },
      { id: "lc16", spanish: "El cuchillo es negro.", armenian: "Դանակը սև է։" },
      { id: "lc17", spanish: "Mi abrigo es negro.", armenian: "Իմ վերարկուն սև է։" },
      { id: "lc18", spanish: "Mi chaqueta es roja.", armenian: "Իմ բաճկոնը կարմիր է։" },
      { id: "lc19", spanish: "Mi pantalón es azul.", armenian: "Իմ տաբատը կապույտ է։" },
      { id: "lc20", spanish: "Mi sombrero es blanco.", armenian: "Իմ գլխարկը սպիտակ է։" },
      { id: "lc21", spanish: "Los colores hacen el día más bonito.", armenian: "Գույները օրը դարձնում են ավելի գեղեցիկ։" }
    ],
    questions: [
      {
        id: "lcq1",
        questionEs: "¿De qué color es el teléfono?",
        questionAm: "Ի՞նչ գույն է հեռախոսը։",
        answerEs: "El teléfono es negro.",
        answerAm: "Հեռախոսը սև է։"
      },
      {
        id: "lcq2",
        questionEs: "¿De qué color es el cuaderno?",
        questionAm: "Ի՞նչ գույն է տետրը։",
        answerEs: "El cuaderno es azul.",
        answerAm: "Տետրը կապույտ է։"
      },
      {
        id: "lcq3",
        questionEs: "¿De qué color es la llave?",
        questionAm: "Ի՞նչ գույն է բանալին։",
        answerEs: "La llave es amarilla.",
        answerAm: "Բանալին դեղին է։"
      },
      {
        id: "lcq4",
        questionEs: "¿De qué color es el cielo?",
        questionAm: "Ի՞նչ գույն է երկինքը։",
        answerEs: "El cielo es azul.",
        answerAm: "Երկինքը կապույտ է։"
      },
      {
        id: "lcq5",
        questionEs: "¿De qué color es la montaña?",
        questionAm: "Ի՞նչ գույն է սարը։",
        answerEs: "La montaña es verde.",
        answerAm: "Սարը կանաչ է։"
      },
      {
        id: "lcq6",
        questionEs: "¿De qué color es la chaqueta?",
        questionAm: "Ի՞նչ գույն է բաճկոնը։",
        answerEs: "La chaqueta es roja.",
        answerAm: "Բաճկոնը կարմիր է։"
      },
      {
        id: "lcq7",
        questionEs: "¿De qué color es el sombrero?",
        questionAm: "Ի՞նչ գույն է գլխարկը։",
        answerEs: "El sombrero es blanco.",
        answerAm: "Գլխարկը սպիտակ է։"
      }
    ],
    quiz: [
      {
        id: "lcqz1",
        question: "Mi teléfono es ___.",
        options: [
          { key: "A", textEs: "negro", textAm: "սև (արական)" },
          { key: "B", textEs: "negra", textAm: "սև (իգական)" },
          { key: "C", textEs: "negros", textAm: "սև (հոգնակի)" }
        ],
        correctAnswer: "A",
        explanationEs: "Teléfono es un sustantivo masculino singular, por lo tanto el adjetivo debe ser masculino singular: 'negro'.",
        explanationAm: "Teléfono-ն արական սեռի եզակի գոյական է, ուստի ածականը պետք է լինի արական սեռի եզակի՝ «negro»։"
      },
      {
        id: "lcqz2",
        question: "La llave es ___.",
        options: [
          { key: "A", textEs: "amarillo", textAm: "դեղին (արական)" },
          { key: "B", textEs: "amarilla", textAm: "դեղին (իգական)" },
          { key: "C", textEs: "amarillos", textAm: "դեղին (հոգնակի)" }
        ],
        correctAnswer: "B",
        explanationEs: "Llave es un sustantivo femenino singular ('la llave'), por lo que requiere el adjetivo femenino 'amarilla'.",
        explanationAm: "Llave-ն իգական սեռի եզակի գոյական է («la llave»), ուստի պահանջում է իգական ածական՝ «amarilla»։"
      },
      {
        id: "lcqz3",
        question: "El cuaderno es ___.",
        options: [
          { key: "A", textEs: "azul", textAm: "կապույտ" },
          { key: "B", textEs: "azula", textAm: "չկա նման ձև" },
          { key: "C", textEs: "azulo", textAm: "չկա նման ձև" }
        ],
        correctAnswer: "A",
        explanationEs: "El adjetivo 'azul' termina en consonante y es el mismo para masculino y femenino. No existen las formas 'azula' o 'azulo'.",
        explanationAm: "«Azul» ածականը վերջանում է բաղաձայնով և նույնն է թե՛ արական, թե՛ իգական սեռի համար։ «Azula» կամ «azulo» ձևեր գոյություն չունեն։"
      },
      {
        id: "lcqz4",
        question: "La chaqueta es ___.",
        options: [
          { key: "A", textEs: "rojo", textAm: "կարմիր (արական)" },
          { key: "B", textEs: "roja", textAm: "կարմիր (իգական)" },
          { key: "C", textEs: "rojos", textAm: "կարմիր (հոգնակի)" }
        ],
        correctAnswer: "B",
        explanationEs: "Chaqueta es femenino singular ('la chaqueta'), por lo que concuerda con 'roja'.",
        explanationAm: "Chaqueta-ն իգական սեռի եզակի գոյական է («la chaqueta»), ուստի համապատասխանում է «roja» ձևին։"
      },
      {
        id: "lcqz5",
        question: "El sombrero es ___.",
        options: [
          { key: "A", textEs: "blanco", textAm: "սպիտակ (արական)" },
          { key: "B", textEs: "blanca", textAm: "սպիտակ (իգական)" },
          { key: "C", textEs: "blancos", textAm: "սպիտակ (հոգնակի)" }
        ],
        correctAnswer: "A",
        explanationEs: "Sombrero es un sustantivo masculino singular, por lo tanto concuerda con el adjetivo 'blanco'.",
        explanationAm: "Sombrero-ն արական սեռի եզակի գոյական է, ուստի համապատասխանում է «blanco» ածականին։"
      }
    ]
  }
];
