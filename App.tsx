import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  Award, 
  Sparkles, 
  Volume2, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  Languages, 
  ArrowRight, 
  ThumbsUp, 
  BookMarked,
  Layers,
  Check,
  Eye,
  EyeOff,
  Sun,
  Palette,
  Lightbulb,
  Sparkle,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { chapters, vocabList, Chapter, Sentence, VocabWord } from './data';

export default function App() {
  // Navigation & Chapter State
  const [activeChapterId, setActiveChapterId] = useState<string>("mi-dia");
  const [activeTab, setActiveTab] = useState<"read" | "qna" | "quiz" | "vocabulary">("read");

  // Chapter-specific States
  const [showAllTranslations, setShowAllTranslations] = useState<boolean>(false);
  const [revealedSentences, setRevealedSentences] = useState<Record<string, boolean>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});
  const [answeredQuestionsTrack, setAnsweredQuestionsTrack] = useState<Record<string, boolean>>({}); // "I know this" tracking

  // Quiz States
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({}); // { questionId: selectedKey }
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({}); // { questionId: submitted }
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizDone, setQuizDone] = useState<boolean>(false);

  // Vocabulary Tab States
  const [vocabSearch, setVocabSearch] = useState<string>("");
  const [vocabFilter, setVocabFilter] = useState<string>("all");
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  // Audio Playback Speed
  const [slowAudio, setSlowAudio] = useState<boolean>(false);

  // Interactive Word Lookup Card State
  const [selectedWord, setSelectedWord] = useState<VocabWord | null>(null);

  // Sidebar interactive mini quiz state
  const [sidebarQuizAnswer, setSidebarQuizAnswer] = useState<string | null>(null);

  // Font Size Control state: 'normal' | 'large' | 'xlarge'
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');

  // Dynamic font size classes mapping
  const spanishTextClasses = {
    normal: "text-base sm:text-lg",
    large: "text-lg sm:text-xl md:text-2xl",
    xlarge: "text-xl sm:text-2xl md:text-3xl"
  };

  const armenianTextClasses = {
    normal: "text-sm sm:text-base",
    large: "text-base sm:text-lg md:text-xl",
    xlarge: "text-lg sm:text-xl md:text-2xl"
  };

  const qnaQuestionClasses = {
    normal: "text-base sm:text-lg",
    large: "text-lg sm:text-xl md:text-2xl",
    xlarge: "text-xl sm:text-2xl md:text-3xl"
  };

  const qnaAnswerClasses = {
    normal: "text-sm sm:text-base",
    large: "text-base sm:text-lg md:text-xl",
    xlarge: "text-lg sm:text-xl md:text-2xl"
  };

  const quizQuestionClasses = {
    normal: "text-base sm:text-lg text-indigo-950",
    large: "text-lg sm:text-xl md:text-2xl text-indigo-950",
    xlarge: "text-xl sm:text-2xl md:text-3xl text-indigo-950"
  };

  const quizOptionTextClasses = {
    normal: "text-xs sm:text-sm",
    large: "text-sm sm:text-base",
    xlarge: "text-base sm:text-lg"
  };

  const vocabSpanishTextClasses = {
    normal: "text-sm sm:text-base",
    large: "text-base sm:text-lg",
    xlarge: "text-lg sm:text-xl"
  };

  const vocabArmenianTextClasses = {
    normal: "text-xs sm:text-sm",
    large: "text-sm sm:text-base",
    xlarge: "text-base sm:text-lg"
  };

  // Active chapter object
  const activeChapter = chapters.find(c => c.id === activeChapterId) || chapters[0];

  // Reset states when changing chapters
  useEffect(() => {
    setRevealedSentences({});
    setRevealedQuestions({});
    setQuizAnswers({});
    setQuizSubmitted({});
    setQuizScore(0);
    setQuizDone(false);
    setShowAllTranslations(false);
    setSelectedWord(null);
    setSidebarQuizAnswer(null);
  }, [activeChapterId]);

  // Audio Pronunciation Engine (Web Speech API)
  const speakSpanish = (text: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation(); // prevent collapsing the parent card
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      // Remove blanks/placeholders for speaking
      const cleanText = text.replace(/___/g, "...");
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'es-ES';
      utterance.rate = slowAudio ? 0.65 : 0.9;
      
      const voices = window.speechSynthesis.getVoices();
      // Try to find a standard European Spanish voice
      const esVoice = voices.find(v => v.lang.startsWith('es-ES') || v.lang.startsWith('es'));
      if (esVoice) {
        utterance.voice = esVoice;
      }
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Su navegador no soporta síntesis de voz.");
    }
  };

  // Safe SpeechSynthesis voice loader
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  // Sentence-level click toggles
  const toggleSentence = (id: string, spanishText: string) => {
    setRevealedSentences(prev => {
      const isNowOpen = !prev[id];
      if (isNowOpen) {
        speakSpanish(spanishText);
      }
      return { ...prev, [id]: isNowOpen };
    });
  };

  // Helper to split a sentence into tokens and match words to vocabulary list
  const renderInteractiveSentence = (sentence: Sentence, isRevealed: boolean) => {
    // Split on whitespace but keep punctuation separately attached
    const words = sentence.spanish.split(/(\s+)/);
    
    return words.map((part, index) => {
      // If it's pure spacing, render as is
      if (/^\s+$/.test(part)) {
        return <span key={index}>{part}</span>;
      }

      // Clean punctuation for matching
      const cleaned = part.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()¿?¡!]/g, "").trim();
      
      // Match with vocab word (matches either direct spanish, or contains singular part)
      const matchedVocab = vocabList.find(v => {
        const baseSpanish = v.spanish.toLowerCase().replace(/^(el|la|los|las)\s+/, "");
        return baseSpanish === cleaned || v.spanish.toLowerCase() === cleaned;
      });

      if (matchedVocab && cleaned.length > 2) {
        return (
          <span
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedWord(matchedVocab);
              speakSpanish(matchedVocab.spanish);
            }}
            className={`cursor-pointer border-b-2 border-dotted transition-colors font-semibold px-0.5 rounded ${
              isRevealed
                ? "border-yellow-300 text-yellow-100 hover:text-white hover:bg-indigo-700"
                : "border-indigo-400 text-indigo-950 hover:border-indigo-600 hover:bg-indigo-50/50 group-hover:text-white group-hover:border-yellow-200"
            }`}
            title="Կտտացրեք թարգմանության համար / Clic para traducir"
          >
            {part}
          </span>
        );
      }

      return <span key={index}>{part}</span>;
    });
  };

  // Handle Quiz selection
  const handleQuizSelect = (qId: string, optionKey: string) => {
    if (quizSubmitted[qId]) return; // already submitted
    setQuizAnswers(prev => ({ ...prev, [qId]: optionKey }));
  };

  // Submit individual Quiz answer
  const submitQuizAnswer = (qId: string, correctKey: string) => {
    if (quizSubmitted[qId]) return;
    setQuizSubmitted(prev => ({ ...prev, [qId]: true }));
    
    const isCorrect = quizAnswers[qId] === correctKey;
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
  };

  // Reset entire Quiz
  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted({});
    setQuizScore(0);
    setQuizDone(false);
  };

  // Score Calculations
  const readProgressCount = Object.keys(revealedSentences).length;
  const readProgressPercent = Math.min(100, Math.round((readProgressCount / activeChapter.sentences.length) * 100));

  const knownQnaCount = Object.keys(answeredQuestionsTrack).length;
  const qnaProgressPercent = Math.min(100, Math.round((knownQnaCount / activeChapter.questions.length) * 100));

  // Filter Vocabulary list
  const filteredVocab = vocabList.filter(item => {
    const matchesSearch = item.spanish.toLowerCase().includes(vocabSearch.toLowerCase()) || 
                          item.armenian.toLowerCase().includes(vocabSearch.toLowerCase());
    const matchesFilter = vocabFilter === "all" ? true : item.category === vocabFilter;
    return matchesSearch && matchesFilter;
  });

  // Sidebar mini-quiz source (uses the first question from the active chapter's quiz)
  const sidebarQuiz = activeChapter.quiz[0];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col antialiased">
      
      {/* VIBRANT PALETTE HEADER */}
      <header className="h-16 bg-indigo-600 flex items-center px-4 sm:px-8 text-white justify-between shadow-md shrink-0 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-indigo-900 font-extrabold text-xl shadow-xs">
            E
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm sm:text-lg md:text-xl font-black tracking-tight flex items-center gap-2">
              Aprende Español & Հայերեն
            </h1>
            <span className="text-[10px] text-yellow-300 font-medium font-sans block -mt-1 opacity-90">
              Ինտերակտիվ Ընթերցարան
            </span>
          </div>
        </div>

        {/* Dynamic header toggles & Font Size Control */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Font Size Selector */}
          <div className="flex items-center bg-indigo-700/60 hover:bg-indigo-700/80 p-0.5 rounded-xl border border-indigo-500/30 gap-0.5 mr-1 sm:mr-3 shrink-0">
            <button
              onClick={() => setFontSize('normal')}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                fontSize === 'normal' 
                  ? "bg-yellow-400 text-indigo-950 shadow-xs" 
                  : "text-indigo-100 hover:text-white hover:bg-white/10"
              }`}
              title="Նորմալ տառաչափ / Tamaño normal"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                fontSize === 'large' 
                  ? "bg-yellow-400 text-indigo-950 shadow-xs" 
                  : "text-indigo-100 hover:text-white hover:bg-white/10"
              }`}
              title="Մեծ տառաչափ / Tamaño grande"
            >
              A+
            </button>
            <button
              onClick={() => setFontSize('xlarge')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                fontSize === 'xlarge' 
                  ? "bg-yellow-400 text-indigo-950 shadow-xs" 
                  : "text-indigo-100 hover:text-white hover:bg-white/10"
              }`}
              title="Շատ մեծ տառաչափ / Tamaño extra grande"
            >
              A++
            </button>
          </div>

          <button
            onClick={() => setActiveChapterId("mi-dia")}
            className={`px-3 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all active:scale-95 ${
              activeChapterId === "mi-dia"
                ? "bg-white/30 text-white shadow-inner bg-white/40"
                : "bg-white/10 hover:bg-white/20 text-indigo-100"
            }`}
          >
            Mi Día
          </button>
          <button
            onClick={() => setActiveChapterId("los-colores")}
            className={`px-3 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all active:scale-95 ${
              activeChapterId === "los-colores"
                ? "bg-white/30 text-white shadow-inner bg-white/40"
                : "bg-white/10 hover:bg-white/20 text-indigo-100"
            }`}
          >
            Los Colores
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-6">
        
        {/* LEFT WORKSPACE: Outer wrapper modeled after 'Vibrant Palette' rounded-3xl container */}
        <section id="workspace" className="flex-1 min-w-0 flex flex-col space-y-6 order-2 lg:order-1">
          
          {/* Tabs Navigation */}
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap sm:flex-nowrap gap-1">
            <button
              id="tab-btn-read"
              onClick={() => setActiveTab("read")}
              className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center space-x-2 ${
                activeTab === "read"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Ընթերցանություն / Lectura</span>
            </button>
            <button
              id="tab-btn-qna"
              onClick={() => setActiveTab("qna")}
              className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center space-x-2 ${
                activeTab === "qna"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Հարցեր / Preguntas</span>
            </button>
            <button
              id="tab-btn-quiz"
              onClick={() => setActiveTab("quiz")}
              className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center space-x-2 ${
                activeTab === "quiz"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
              }`}
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>Մինի Թեստ / Quiz</span>
            </button>
            <button
              id="tab-btn-vocabulary"
              onClick={() => setActiveTab("vocabulary")}
              className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center space-x-2 ${
                activeTab === "vocabulary"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
              }`}
            >
              <BookMarked className="w-4 h-4 shrink-0" />
              <span>Բառարան / Tarjetas</span>
            </button>
          </div>

          {/* Core Content Box with 4px border and rounded-3xl from 'Vibrant Palette' */}
          <div className="bg-white rounded-3xl shadow-lg border-4 border-indigo-50 flex flex-col overflow-hidden min-h-[480px]">
            <AnimatePresence mode="wait">
              
              {/* READ TAB */}
              {activeTab === "read" && (
                <motion.div
                  key="read-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full"
                >
                  {/* Header inside container */}
                  <div className="p-6 bg-indigo-50 border-b border-indigo-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black text-indigo-900 uppercase font-display">
                        {activeChapter.titleEs} — {activeChapter.titleAm}
                      </h2>
                      <p className="text-xs text-indigo-500 font-bold tracking-wide mt-1 uppercase font-sans">
                        {activeChapter.id === 'mi-dia' ? 'Առօրյա գործողություններ / Rutina diaria' : 'Գույներ և նկարագրություններ / Colores'}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      {/* Speed assist info */}
                      <button
                        onClick={() => setSlowAudio(prev => !prev)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          slowAudio 
                            ? "bg-indigo-600 text-white border-indigo-700" 
                            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                        }`}
                        title="Միացնել դանդաղ արտասանությունը"
                      >
                        {slowAudio ? "🐢 Դանդաղ" : "⚡ Նորմալ"}
                      </button>

                      <button
                        onClick={() => setShowAllTranslations(prev => !prev)}
                        className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                          showAllTranslations 
                            ? "bg-indigo-100 border-indigo-200 text-indigo-700" 
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {showAllTranslations ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>Թարգմանություն</span>
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-1 overflow-y-auto">
                    
                    <div className="flex items-start bg-amber-50 border border-amber-200 rounded-2xl p-4 space-x-3">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-950 leading-relaxed font-sans">
                        <strong>Ինտերակտիվ ուսուցում:</strong> Կտտացրեք նախադասություններին՝ դրանց իսպաներեն արտասանությունը լսելու և թարգմանությունը բացելու համար։ 
                        Կետագծերով ընդգծված բառերի վրա կտտացնելով՝ կբացվի բառային թարգմանությունը։
                      </p>
                    </div>

                    {/* Sentence Items modeled exactly after the Vibrant Palette clickable box */}
                    <div className="space-y-3.5">
                      {activeChapter.sentences.map((sentence, idx) => {
                        const isRevealed = showAllTranslations || revealedSentences[sentence.id];
                        return (
                          <div
                            key={sentence.id}
                            id={`sentence-card-${sentence.id}`}
                            onClick={() => toggleSentence(sentence.id, sentence.spanish)}
                            className={`group p-5 rounded-2xl cursor-pointer transition-all border-2 flex flex-col justify-between ${
                              isRevealed 
                                ? "bg-indigo-600 text-white border-indigo-400 shadow-md" 
                                : "bg-slate-50 hover:bg-indigo-600 hover:text-white border-transparent hover:border-indigo-400 text-slate-900"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start space-x-3.5">
                                <span className={`text-xs font-bold rounded-lg w-6 h-6 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                  isRevealed 
                                    ? "bg-indigo-700 text-white" 
                                    : "bg-slate-200 text-slate-500 group-hover:bg-indigo-700 group-hover:text-indigo-100"
                                }`}>
                                  {idx + 1}
                                </span>
                                <div className={`${spanishTextClasses[fontSize]} font-black tracking-wide leading-relaxed font-display`}>
                                  {renderInteractiveSentence(sentence, isRevealed)}
                                </div>
                              </div>

                              <button
                                onClick={(e) => speakSpanish(sentence.spanish, e)}
                                className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                                  isRevealed 
                                    ? "text-indigo-200 hover:text-white hover:bg-indigo-700" 
                                    : "text-slate-400 hover:text-indigo-600 group-hover:text-indigo-200 hover:bg-slate-200/50 group-hover:hover:bg-indigo-700"
                                }`}
                                title="Լսել արտասանությունը"
                              >
                                <Volume2 className="w-4.5 h-4.5" />
                              </button>
                            </div>

                            {/* Armenian translation underneath inside active state */}
                            <AnimatePresence initial={false}>
                              {isRevealed && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                  animate={{ height: "auto", opacity: 1, marginTop: 10 }}
                                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                  transition={{ duration: 0.15 }}
                                  className="overflow-hidden border-t border-indigo-500 pt-3"
                                >
                                  <p className={`${armenianTextClasses[fontSize]} text-yellow-300 font-extrabold font-sans tracking-wide leading-relaxed`}>
                                    {sentence.armenian}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Word lookup sheet inside bottom of reading pane */}
                  <AnimatePresence>
                    {selectedWord && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="p-5 bg-yellow-50 border-t-4 border-yellow-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-inner"
                      >
                        <div className="flex items-center space-x-3.5">
                          <div className="p-2.5 bg-yellow-400 rounded-xl text-indigo-950 font-black">
                            {selectedWord.gender ? selectedWord.gender.toUpperCase() : "A"}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="text-lg font-black text-indigo-950 font-display">
                                {selectedWord.spanish}
                              </h4>
                              <span className="text-[10px] bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded-full uppercase">
                                {selectedWord.category}
                              </span>
                            </div>
                            <p className="text-sm font-semibold text-slate-600">
                              Հայերեն՝ <strong className="text-indigo-900 font-extrabold text-base">{selectedWord.armenian}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                          <button
                            onClick={() => speakSpanish(selectedWord.spanish)}
                            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            Արտասանել
                          </button>
                          <button
                            onClick={() => setSelectedWord(null)}
                            className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-bold transition-all"
                          >
                            Փակել
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* QUESTIONS & ANSWERS TAB */}
              {activeTab === "qna" && (
                <motion.div
                  key="qna-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full"
                >
                  <div className="p-6 bg-indigo-50 border-b border-indigo-100">
                    <h2 className="text-xl sm:text-2xl font-black text-indigo-900 uppercase font-display">
                      Հարցեր և Պատասխաններ / Preguntas
                    </h2>
                    <p className="text-xs text-indigo-500 font-bold tracking-wide mt-1 uppercase font-sans">
                      Ստուգեք ձեր ընկալումը իսպաներենով
                    </p>
                  </div>

                  <div className="p-6 space-y-5 overflow-y-auto">
                    
                    {/* Progress indicator */}
                    <div className="bg-slate-50 rounded-2xl p-4.5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-sm">
                          ✓
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-bold block font-sans">Յուրացված հարցեր՝</span>
                          <span className="text-sm font-extrabold text-slate-800">{knownQnaCount} / {activeChapter.questions.length}</span>
                        </div>
                      </div>
                      
                      <div className="flex-1 max-w-xs">
                        <div className="w-full bg-slate-200 rounded-full h-2.5">
                          <div 
                            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" 
                            style={{ width: `${qnaProgressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Questions cards list with Vibrant Palette styling */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeChapter.questions.map((q, idx) => {
                        const isRevealed = revealedQuestions[q.id];
                        const isKnown = answeredQuestionsTrack[q.id];

                        return (
                          <div
                            key={q.id}
                            id={`qna-card-${q.id}`}
                            className={`p-5 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-4 ${
                              isRevealed 
                                ? "bg-indigo-50 border-indigo-200 shadow-xs" 
                                : "bg-white border-slate-200 hover:border-indigo-200 hover:bg-slate-50/50"
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest font-sans">
                                  ՀԱՐՑ / PREGUNTA {idx + 1}
                                </span>
                                <button
                                  onClick={() => speakSpanish(q.questionEs)}
                                  className="p-1 text-slate-400 hover:text-indigo-600 rounded"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <h3 className={`${qnaQuestionClasses[fontSize]} text-slate-900 leading-snug font-display`}>
                                {q.questionEs}
                              </h3>
                              <p className={`${armenianTextClasses[fontSize]} text-slate-500 font-medium font-sans`}>
                                {q.questionAm}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-slate-200/50">
                              {isRevealed ? (
                                <div className="space-y-3">
                                  <div className="bg-white p-3.5 rounded-xl border border-indigo-100 shadow-xs">
                                    <span className="text-[9px] font-bold text-indigo-500 uppercase block mb-1">Պատասխան / Respuesta:</span>
                                    <p className={`${qnaAnswerClasses[fontSize]} text-slate-900 font-display`}>{q.answerEs}</p>
                                    <p className={`${armenianTextClasses[fontSize]} text-indigo-800 font-sans mt-1`}>{q.answerAm}</p>
                                  </div>

                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => setAnsweredQuestionsTrack(prev => ({ ...prev, [q.id]: true }))}
                                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-1 border ${
                                        isKnown 
                                          ? "bg-emerald-600 text-white border-emerald-700" 
                                          : "bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700"
                                      }`}
                                    >
                                      <Check className="w-3.5 h-3.5" />
                                      <span>Գիտեի / Lo sé</span>
                                    </button>
                                    <button
                                      onClick={() => setAnsweredQuestionsTrack(prev => {
                                        const copy = { ...prev };
                                        delete copy[q.id];
                                        return copy;
                                      })}
                                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                                        !isKnown 
                                          ? "bg-amber-100 text-amber-800 border-amber-200" 
                                          : "bg-white text-slate-500 border-slate-200"
                                      }`}
                                    >
                                      Կրկնել
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setRevealedQuestions(prev => ({ ...prev, [q.id]: true }))}
                                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all text-center uppercase"
                                >
                                  Ցուցադրել Պատասխանը
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* DETAILED QUIZ TAB */}
              {activeTab === "quiz" && (
                <motion.div
                  key="quiz-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full"
                >
                  <div className="p-6 bg-indigo-50 border-b border-indigo-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black text-indigo-900 uppercase font-display">
                        Լրացրու նախադասությունը / Examen
                      </h2>
                      <p className="text-xs text-indigo-500 font-bold tracking-wide mt-1 uppercase font-sans">
                        Ընտրեք ճիշտ քերականական ձևերը
                      </p>
                    </div>

                    <button
                      onClick={resetQuiz}
                      className="px-4 py-2 bg-white hover:bg-slate-50 text-indigo-600 border border-indigo-100 rounded-full text-xs font-bold transition-all flex items-center space-x-1 shadow-xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Վերսկսել</span>
                    </button>
                  </div>

                  <div className="p-6 space-y-6 overflow-y-auto">
                    {activeChapter.quiz.map((q, idx) => {
                      const selectedAnswer = quizAnswers[q.id];
                      const isSubmitted = quizSubmitted[q.id];
                      const isCorrect = selectedAnswer === q.correctAnswer;

                      return (
                        <div
                          key={q.id}
                          className={`p-5 rounded-2xl border-2 transition-all ${
                            isSubmitted
                              ? isCorrect
                                ? "bg-emerald-50 border-emerald-200"
                                : "bg-rose-50 border-rose-200"
                              : "bg-slate-50 border-transparent"
                          }`}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full uppercase">
                              Հարց {idx + 1}
                            </span>
                            
                            {isSubmitted && (
                              <span className={`text-xs font-bold px-2 py-1 rounded ${
                                isCorrect ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                              }`}>
                                {isCorrect ? "✓ Ճիշտ է" : "✗ Սխալ է"}
                              </span>
                            )}
                          </div>

                          <h3 className={`${quizQuestionClasses[fontSize]} font-display flex items-center gap-2 mb-4`}>
                            {q.question}
                            <button onClick={() => speakSpanish(q.question)} className="p-1 text-slate-400">
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </h3>

                          {/* Options */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {q.options.map(opt => {
                              const isSelected = selectedAnswer === opt.key;
                              const isOptCorrect = opt.key === q.correctAnswer;

                              let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400";
                              if (isSelected) {
                                btnStyle = "bg-indigo-600 text-white border-indigo-700";
                              }
                              if (isSubmitted) {
                                if (isOptCorrect) {
                                  btnStyle = "bg-emerald-600 text-white border-emerald-700";
                                } else if (isSelected) {
                                  btnStyle = "bg-rose-600 text-white border-rose-700";
                                } else {
                                  btnStyle = "bg-slate-100 text-slate-400 border-slate-200 opacity-60";
                                }
                              }

                              return (
                                <button
                                  key={opt.key}
                                  onClick={() => handleQuizSelect(q.id, opt.key)}
                                  disabled={isSubmitted}
                                  className={`p-3 rounded-xl border-2 text-left transition-all ${btnStyle}`}
                                >
                                  <div className={`${quizOptionTextClasses[fontSize]} flex items-center gap-2`}>
                                    <span className="w-5 h-5 rounded bg-slate-200/50 flex items-center justify-center text-xs text-inherit shrink-0">
                                      {opt.key}
                                    </span>
                                    {opt.textEs}
                                  </div>
                                  {opt.textAm && (
                                    <span className={`${armenianTextClasses[fontSize]} text-inherit opacity-85 mt-0.5 block ml-7 font-sans`}>
                                      {opt.textAm}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* Submit state check */}
                          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                            {!isSubmitted ? (
                              <button
                                onClick={() => submitQuizAnswer(q.id, q.correctAnswer)}
                                disabled={!selectedAnswer}
                                className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                                  selectedAnswer 
                                    ? "bg-indigo-600 text-white hover:bg-indigo-700" 
                                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                                }`}
                              >
                                <span>Ստուգել պատասխանը</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            ) : (
                              <div className="text-xs text-slate-600 flex items-start gap-1 w-full bg-white/50 p-2.5 rounded-lg">
                                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                                <p className="font-sans">
                                  <strong>Բացատրություն՝</strong> {q.explanationEs} ({q.explanationAm})
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    <div className="p-6 bg-indigo-50/50 border border-indigo-100 rounded-2xl text-center space-y-2">
                      <h4 className="text-lg font-black text-indigo-950 font-display">
                        Հարցաշարի Արդյունք՝ {quizScore} / {activeChapter.quiz.length}
                      </h4>
                      <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                        Շարունակեք կրկնել նոր բառերը՝ իսպաներենի քերականությունը և սեռերի համապատասխանությունը ավելի լավ հասկանալու համար։
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* VOCABULARY FLASHCARDS TAB */}
              {activeTab === "vocabulary" && (
                <motion.div
                  key="vocab-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full"
                >
                  <div className="p-6 bg-indigo-50 border-b border-indigo-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black text-indigo-900 uppercase font-display">
                        Բառապաշար և Քարտեր / Vocabulario
                      </h2>
                      <p className="text-xs text-indigo-500 font-bold tracking-wide mt-1 uppercase font-sans">
                        Ինտերակտիվ երկկողմանի քարտեր
                      </p>
                    </div>

                    <div className="bg-white px-3 py-1.5 rounded-xl text-xs text-slate-600 font-bold border border-slate-200">
                      Բառերի քանակը՝ {filteredVocab.length}
                    </div>
                  </div>

                  <div className="p-6 space-y-5 overflow-y-auto">
                    
                    {/* Search and Filters row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Որոնել բառ..."
                          value={vocabSearch}
                          onChange={(e) => setVocabSearch(e.target.value)}
                          className="w-full bg-white border border-slate-200 pl-9 pr-3 py-2 rounded-xl text-xs font-semibold outline-hidden focus:border-indigo-500"
                        />
                      </div>

                      <div className="md:col-span-2 flex flex-wrap gap-1.5 items-center">
                        {[
                          { key: "all", label: "Բոլորը" },
                          { key: "objects", label: "Իրեր" },
                          { key: "colors", label: "Գույներ" },
                          { key: "nature", label: "Բնություն" },
                          { key: "clothing", label: "Հագուստ" }
                        ].map(cat => (
                          <button
                            key={cat.key}
                            onClick={() => setVocabFilter(cat.key)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                              vocabFilter === cat.key 
                                ? "bg-indigo-600 text-white border-indigo-700 shadow-xs" 
                                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {filteredVocab.map(word => {
                        const isFlipped = flippedCards[word.spanish];
                        return (
                          <div
                            key={word.spanish}
                            onClick={() => setFlippedCards(prev => ({ ...prev, [word.spanish]: !prev[word.spanish] }))}
                            className="h-32 perspective-1000 cursor-pointer group"
                          >
                            <div className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
                              isFlipped ? "rotate-y-180" : ""
                            }`}>
                              
                              {/* Front */}
                              <div className="absolute w-full h-full backface-hidden bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-indigo-400 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
                                <div className="flex justify-between items-center">
                                  <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded uppercase font-bold">
                                    {word.category}
                                  </span>
                                  <button
                                    onClick={(e) => speakSpanish(word.spanish, e)}
                                    className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div>
                                  <h3 className={`${vocabSpanishTextClasses[fontSize]} font-extrabold text-slate-900 font-display flex items-center gap-1`}>
                                    {word.spanish}
                                    {word.gender && (
                                      <span className="text-[9px] text-slate-400 uppercase font-bold">({word.gender})</span>
                                    )}
                                  </h3>
                                  <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Կտտացրեք թարգմանելու</p>
                                </div>
                              </div>

                              {/* Back (Armenian) */}
                              <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-indigo-600 text-white rounded-2xl p-4 flex flex-col justify-between shadow-xs">
                                <span className="text-[8px] bg-indigo-700 text-indigo-100 px-1.5 py-0.5 rounded uppercase font-bold w-fit">
                                  ՀԱՅԵՐԵՆ
                                </span>

                                <div className="space-y-0.5">
                                  <h4 className={`${vocabArmenianTextClasses[fontSize]} font-black font-sans leading-tight`}>
                                    {word.armenian}
                                  </h4>
                                  <p className="text-[9px] text-indigo-200 truncate">{word.spanish}</p>
                                </div>
                              </div>

                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {filteredVocab.length === 0 && (
                      <div className="py-12 text-center text-slate-400">
                        <p className="font-semibold text-sm">Բառեր չեն գտնվել</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </section>

        {/* RIGHT COLUMN: Interactive Widgets exactly styled as the Vibrant Palette's Side Column */}
        <section id="sidebar-widgets" className="w-full lg:w-80 shrink-0 flex flex-col gap-6 order-1 lg:order-2">
          
          {/* VIBRANT MINI QUIZ CARD (Orange theme, rounded-3xl, shadow-lg, text-white) */}
          <div className="bg-orange-400 rounded-3xl p-6 text-white shadow-lg flex flex-col justify-between min-h-[300px]">
            <div>
              <h3 className="text-lg font-black mb-3 flex items-center gap-2 font-display">
                <span className="bg-white/20 p-1.5 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-white" />
                </span> 
                Ինտերակտիվ Փորձ
              </h3>
              
              <div className="space-y-4">
                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <span className="text-[9px] font-bold text-yellow-200 uppercase tracking-widest block mb-1">
                    ԼՐԱՑՐՈՒ ԲԱՑ ԹՈՂՆՎԱԾԸ
                  </span>
                  <p className="text-sm font-extrabold font-display flex items-center gap-1.5">
                    {sidebarQuiz.question}
                    <button
                      onClick={() => speakSpanish(sidebarQuiz.question)}
                      className="p-1 text-white/70 hover:text-white"
                      title="Արտասանել"
                    >
                      <Volume2 className="w-3.5 h-3.5 inline" />
                    </button>
                  </p>
                </div>

                <div className="space-y-2 text-xs font-medium">
                  {sidebarQuiz.options.map((opt) => {
                    const isSelected = sidebarQuizAnswer === opt.key;
                    const isCorrect = opt.key === sidebarQuiz.correctAnswer;
                    
                    let optStyle = "bg-white/20 hover:bg-white/30 text-white";
                    if (sidebarQuizAnswer) {
                      if (isCorrect) {
                        optStyle = "bg-emerald-500 border-2 border-emerald-300 text-white font-extrabold";
                      } else if (isSelected) {
                        optStyle = "bg-rose-500 border-2 border-rose-300 text-white font-extrabold";
                      } else {
                        optStyle = "bg-white/5 text-white/50 pointer-events-none";
                      }
                    }

                    return (
                      <button
                        key={opt.key}
                        onClick={() => setSidebarQuizAnswer(opt.key)}
                        disabled={sidebarQuizAnswer !== null}
                        className={`w-full px-4 py-2.5 rounded-xl transition-all font-semibold flex items-center justify-between text-left ${optStyle}`}
                      >
                        <span className="flex items-center gap-2">
                          <strong className="bg-black/10 px-1.5 py-0.5 rounded text-[10px]">{opt.key}</strong>
                          {opt.textEs}
                        </span>
                        {sidebarQuizAnswer && isCorrect && <Check className="w-3.5 h-3.5" />}
                        {sidebarQuizAnswer && isSelected && !isCorrect && <XCircle className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Explanation when clicked */}
            {sidebarQuizAnswer && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 pt-3 border-t border-white/20 text-[11px] leading-relaxed text-yellow-100"
              >
                <strong className="block">Բացատրություն՝</strong>
                {sidebarQuiz.explanationAm}
              </motion.div>
            )}
          </div>

          {/* VIBRANT LIME SCORE/STREAK CARD (Lime theme, rounded-3xl, shadow-lg, text-indigo-900) */}
          <div className="bg-lime-400 rounded-3xl p-6 text-indigo-950 shadow-lg flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 bg-indigo-900 text-lime-300 rounded-full flex items-center justify-center font-black text-xl mb-3 shadow-sm">
              ★
            </div>
            <div className="text-4xl font-black tracking-tight mb-1">
              +{vocabList.length}
            </div>
            <div className="font-extrabold text-xs uppercase tracking-wider text-indigo-900/85">
              Բառարանային բառեր այսօր
            </div>
            <p className="text-[10px] text-indigo-950/70 mt-1 leading-snug font-sans max-w-xs">
              Սովորեք նոր բառեր, լսեք արտասանությունը և կատարեք թեստերը ամենօրյա առաջընթացի համար։
            </p>
          </div>

          {/* ADDITIONAL CHAPTER STATS OR QUICK NOTES */}
          <div className="bg-white rounded-3xl p-5 border-4 border-indigo-50 shadow-md">
            <h4 className="text-xs font-extrabold text-indigo-900 uppercase tracking-wider mb-3.5 font-display">
              ԱՌԱՋԸՆԹԱՑ / PROGRESO
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Կարդացված՝</span>
                <span className="font-extrabold text-indigo-900">{readProgressCount} / {activeChapter.sentences.length} նախադ.</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${readProgressPercent}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-xs pt-1.5">
                <span className="text-slate-500 font-semibold">Ստուգված հարցեր՝</span>
                <span className="font-extrabold text-indigo-900">{knownQnaCount} / {activeChapter.questions.length} հարց</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-orange-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${qnaProgressPercent}%` }}
                />
              </div>
            </div>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-400 space-y-2">
        <p className="font-display font-medium text-indigo-900/80">
          Aprende Español & Հայերեն — Spanish-Armenian interactive workspace © 2026
        </p>
        <p className="font-sans px-4 max-w-lg mx-auto leading-relaxed">
          Կայքն օգտագործում է ինտերակտիվ մեթոդներ՝ օգնելու ձեզ արագ տիրապետել իսպաներենի բառապաշարին և քերականությանը։
        </p>
      </footer>
    </div>
  );
}
