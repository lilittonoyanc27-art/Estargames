import React, { useState } from 'react';
import { 
  BookOpen, 
  Gamepad2, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Info,
  Trophy,
  RefreshCcw,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data ---

interface WordPair {
  word: string;
  serMeaning: string;
  estarMeaning: string;
}

const DICTIONARY: WordPair[] = [
  { word: 'Aburrido', serMeaning: 'Ձանձրալի', estarMeaning: 'Ձանձրացած' },
  { word: 'Bueno', serMeaning: 'Բարի', estarMeaning: 'Համեղ' },
  { word: 'Listo', serMeaning: 'Խելացի', estarMeaning: 'Պատրաստ' },
  { word: 'Rico', serMeaning: 'Հարուստ', estarMeaning: 'Համեղ' },
  { word: 'Libre', serMeaning: 'Ազատ (Անկախ)', estarMeaning: 'Ազատ (ժամանակ ունեցող)' },
  { word: 'Vivo', serMeaning: 'Աշխույժ', estarMeaning: 'Ողջ' },
  { word: 'Seguro', serMeaning: 'Անվտանգ', estarMeaning: 'Վստահ' },
  { word: 'Verde', serMeaning: 'Կանաչ', estarMeaning: 'Խակ' },
  { word: 'Orgulloso', serMeaning: 'Գոռոզ', estarMeaning: 'Հպարտ' },
];

interface QuizLevel {
  sentence: string;
  translation: string;
  correctVerb: 'ser' | 'estar';
  options: { text: string; verb: 'ser' | 'estar' }[];
  explanation: string;
}

const QUIZ_LEVELS: QuizLevel[] = [
  {
    sentence: "El profesor ___ muy aburrido.",
    translation: "Ուսուցիչը շատ ձանձրալի է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + aburrido = Ձանձրալի (բնավորություն):"
  },
  {
    sentence: "Yo ___ aburrido en la clase.",
    translation: "Ես ձանձրացած եմ դասին:",
    correctVerb: 'estar',
    options: [
      { text: 'soy', verb: 'ser' },
      { text: 'estoy', verb: 'estar' }
    ],
    explanation: "Estar + aburrido = Ձանձրացած (վիճակ):"
  },
  {
    sentence: "Mi abuelo ___ muy bueno.",
    translation: "Պապիկս շատ բարի է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + bueno = Բարի (էություն):"
  },
  {
    sentence: "La sopa ___ muy buena.",
    translation: "Ապուրը շատ համեղ է:",
    correctVerb: 'estar',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Estar + bueno = Համեղ (վիճակ/որակ):"
  },
  {
    sentence: "Ella ___ muy lista.",
    translation: "Նա շատ խելացի է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + listo = Խելացի (ինտելեկտ):"
  },
  {
    sentence: "¿___ listos para el examen?",
    translation: "Պատրա՞ստ եք քննությանը:",
    correctVerb: 'estar',
    options: [
      { text: 'Sois', verb: 'ser' },
      { text: 'Estáis', verb: 'estar' }
    ],
    explanation: "Estar + listo = Պատրաստ (վիճակ):"
  },
  {
    sentence: "Bill Gates ___ muy rico.",
    translation: "Բիլ Գեյթսը շատ հարուստ է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + rico = Հարուստ (կարգավիճակ):"
  },
  {
    sentence: "Este pastel ___ rico.",
    translation: "Այս տորթը համեղ է:",
    correctVerb: 'estar',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Estar + rico = Համեղ (համ):"
  },
  {
    sentence: "España ___ un país libre.",
    translation: "Իսպանիան ազատ (անկախ) երկիր է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + libre = Ազատ/Անկախ (բնույթ):"
  },
  {
    sentence: "Hoy no ___ libre, tengo trabajo.",
    translation: "Այսօր ազատ չեմ (ժամանակ չունեմ), աշխատանք ունեմ:",
    correctVerb: 'estar',
    options: [
      { text: 'soy', verb: 'ser' },
      { text: 'estoy', verb: 'estar' }
    ],
    explanation: "Estar + libre = Ազատ ժամանակ ունենալ:"
  },
  {
    sentence: "Él ___ muy vivo.",
    translation: "Նա շատ աշխույժ է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + vivo = Աշխույժ/Ճարպիկ:"
  },
  {
    sentence: "El pez todavía ___ vivo.",
    translation: "Ձուկը դեռ ողջ է:",
    correctVerb: 'estar',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Estar + vivo = Ողջ (կենդանի):"
  },
  {
    sentence: "Este barrio ___ seguro.",
    translation: "Այս թաղամասը անվտանգ է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + seguro = Անվտանգ (բնույթ):"
  },
  {
    sentence: "No ___ seguro de mi respuesta.",
    translation: "Վստահ չեմ իմ պատասխանի վրա:",
    correctVerb: 'estar',
    options: [
      { text: 'soy', verb: 'ser' },
      { text: 'estoy', verb: 'estar' }
    ],
    explanation: "Estar + seguro = Վստահ լինել:"
  },
  {
    sentence: "La manzana ___ verde.",
    translation: "Խնձորը կանաչ է (գույնը):",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + verde = Կանաչ գույն:"
  },
  {
    sentence: "La fruta ___ verde, no la comas.",
    translation: "Միրգը խակ է, մի՛ կեր:",
    correctVerb: 'estar',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Estar + verde = Խակ (չհասած):"
  },
  {
    sentence: "Él ___ muy orgulloso.",
    translation: "Նա շատ գոռոզ է:",
    correctVerb: 'ser',
    options: [
      { text: 'es', verb: 'ser' },
      { text: 'está', verb: 'estar' }
    ],
    explanation: "Ser + orgulloso = Գոռոզ (բնավորություն):"
  },
  {
    sentence: "___ orgulloso de ti.",
    translation: "Հպարտ եմ քեզնով:",
    correctVerb: 'estar',
    options: [
      { text: 'Soy', verb: 'ser' },
      { text: 'Estoy', verb: 'estar' }
    ],
    explanation: "Estar + orgulloso = Հպարտ լինել ինչ-որ մեկով:"
  }
];

// --- Components ---

export default function SerEstarGame() {
  const [view, setView] = useState<'menu' | 'theory' | 'quiz' | 'result'>('menu');
  const [currentLevel, setCurrentLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const level = QUIZ_LEVELS[currentLevel];

  const handleOptionClick = (index: number) => {
    if (feedback) return;
    setSelectedOption(index);
    const isCorrect = level.options[index].verb === level.correctVerb;
    
    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      if (currentLevel < QUIZ_LEVELS.length - 1) {
        setCurrentLevel(c => c + 1);
        setSelectedOption(null);
        setFeedback(null);
      } else {
        setView('result');
      }
    }, 2000);
  };

  const resetGame = () => {
    setCurrentLevel(0);
    setScore(0);
    setSelectedOption(null);
    setFeedback(null);
    setView('menu');
  };

  return (
    <div className="min-h-screen bg-[#00529B] text-white font-sans selection:bg-yellow-400/30">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#FFD200 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-4 md:p-8 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FFD200] rounded-xl flex items-center justify-center shadow-lg transform -rotate-6">
              <Sparkles className="text-[#00529B] w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tighter uppercase italic">Ser vs Estar</h1>
              <p className="text-[10px] font-bold text-[#FFD200] uppercase tracking-[0.3em]">Meaning Changer</p>
            </div>
          </div>
          {view === 'quiz' && (
            <div className="bg-[#FFD200] text-[#00529B] px-4 py-1 rounded-full font-black text-sm shadow-md">
              {currentLevel + 1} / {QUIZ_LEVELS.length}
            </div>
          )}
        </header>

        <AnimatePresence mode="wait">
          {view === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
                  ՄԻԵՎՆՈՒՅՆ <br />
                  <span className="text-[#FFD200]">ԲԱՌԸ</span>
                </h2>
                <p className="text-xl font-medium opacity-80 max-w-lg mx-auto">
                  Իսպաներենում <span className="text-[#FFD200] font-bold">Ser</span> և <span className="text-[#FFD200] font-bold">Estar</span> բայերը կարող են ամբողջությամբ փոխել ածականի իմաստը:
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md">
                <button 
                  onClick={() => setView('theory')}
                  className="flex-1 bg-white text-[#00529B] p-6 rounded-3xl font-black text-xl shadow-[0_8px_0_#FFD200] hover:translate-y-1 hover:shadow-[0_4px_0_#FFD200] transition-all flex items-center justify-center gap-3"
                >
                  <BookOpen />
                  ՏԵՍՈՒԹՅՈՒՆ
                </button>
                <button 
                  onClick={() => setView('quiz')}
                  className="flex-1 bg-[#FFD200] text-[#00529B] p-6 rounded-3xl font-black text-xl shadow-[0_8px_0_#ffffff] hover:translate-y-1 hover:shadow-[0_4px_0_#ffffff] transition-all flex items-center justify-center gap-3"
                >
                  <Gamepad2 />
                  ԽԱՂԱԼ
                </button>
              </div>
            </motion.div>
          )}

          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[40px] p-6 md:p-10 shadow-2xl text-[#00529B] border-4 border-[#FFD200]">
                <div className="flex items-center gap-4 mb-8">
                  <BookOpen className="w-8 h-8" />
                  <h2 className="text-3xl font-black uppercase italic">Բառարան (Diccionario)</h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b-4 border-[#FFD200]">
                        <th className="p-4 text-left font-black uppercase tracking-widest text-sm">Բառ (Word)</th>
                        <th className="p-4 text-left font-black uppercase tracking-widest text-sm text-blue-600">Ser-ով իմաստ (Essence)</th>
                        <th className="p-4 text-left font-black uppercase tracking-widest text-sm text-yellow-600">Estar-ով իմաստ (State)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DICTIONARY.map((item, i) => (
                        <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="p-4 font-black text-lg">{item.word}</td>
                          <td className="p-4 font-medium text-slate-600 italic">{item.serMeaning}</td>
                          <td className="p-4 font-medium text-slate-600 italic">{item.estarMeaning}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => setView('quiz')}
                  className="bg-[#FFD200] text-[#00529B] px-12 py-5 rounded-full font-black text-2xl shadow-xl hover:scale-105 transition-transform flex items-center gap-4"
                >
                  ԱՆՑՆԵԼ ԽԱՂԻՆ
                  <ArrowRight />
                </button>
              </div>
            </motion.div>
          )}

          {view === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex-1 flex flex-col gap-8"
            >
              {/* Question Card */}
              <div className="bg-white rounded-[50px] p-8 md:p-12 shadow-2xl text-[#00529B] border-8 border-[#FFD200] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Gamepad2 className="w-32 h-32" />
                </div>

                <div className="space-y-8 relative z-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-1 bg-[#FFD200] rounded-full" />
                      <span className="text-xs font-black uppercase tracking-widest opacity-50">Թարգմանություն</span>
                    </div>
                    <p className="text-2xl md:text-3xl font-bold italic text-slate-500">"{level.translation}"</p>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tighter uppercase">
                      {level.sentence.split('___').map((part, i) => (
                        <React.Fragment key={i}>
                          {part}
                          {i === 0 && (
                            <span className={`inline-block min-w-[140px] border-b-8 mx-2 text-center transition-colors ${
                              feedback === 'correct' ? 'text-green-500 border-green-500' : 
                              feedback === 'wrong' ? 'text-red-500 border-red-500' : 'text-[#FFD200] border-[#FFD200]'
                            }`}>
                              {selectedOption !== null ? level.options[selectedOption].text : '...'}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {level.options.map((option, i) => (
                      <button
                        key={i}
                        disabled={feedback !== null}
                        onClick={() => handleOptionClick(i)}
                        className={`group relative p-6 rounded-3xl font-black text-2xl transition-all border-4 text-center ${
                          selectedOption === i 
                            ? (feedback === 'correct' ? 'bg-green-500 border-green-400 text-white' : 'bg-red-500 border-red-400 text-white')
                            : 'bg-slate-50 border-slate-200 text-[#00529B] hover:border-[#FFD200] hover:bg-white'
                        }`}
                      >
                        {option.text}
                        <div className="absolute top-2 right-4 text-[10px] opacity-20 uppercase tracking-widest">
                          {option.verb}
                        </div>
                      </button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {feedback && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-6 rounded-3xl flex items-start gap-4 ${
                          feedback === 'correct' ? 'bg-green-50 text-green-700 border-2 border-green-100' : 'bg-red-50 text-red-700 border-2 border-red-100'
                        }`}
                      >
                        {feedback === 'correct' ? <CheckCircle2 className="shrink-0" /> : <XCircle className="shrink-0" />}
                        <p className="font-bold">{level.explanation}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="relative">
                <div className="w-48 h-48 bg-[#FFD200] rounded-[40px] flex items-center justify-center shadow-2xl rotate-6">
                  <Trophy className="w-24 h-24 text-[#00529B]" />
                </div>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-6 -right-6 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg"
                >
                  <Sparkles className="text-[#FFD200] w-8 h-8" />
                </motion.div>
              </div>

              <div className="space-y-4">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic">ԱՎԱՐՏ</h2>
                <p className="text-3xl font-bold opacity-80">
                  Քո արդյունքը՝ <span className="text-[#FFD200] text-5xl">{score}</span> / {QUIZ_LEVELS.length}
                </p>
                <p className="text-lg opacity-60 max-w-sm mx-auto">
                  Դու հիանալի հասկանում ես <span className="font-black">Ser</span> և <span className="font-black">Estar</span> բայերի տարբերությունը:
                </p>
              </div>

              <button 
                onClick={resetGame}
                className="bg-white text-[#00529B] px-12 py-6 rounded-full font-black text-2xl shadow-[0_10px_0_#FFD200] hover:translate-y-1 hover:shadow-[0_4px_0_#FFD200] transition-all flex items-center gap-4"
              >
                <RefreshCcw />
                ՓՈՐՁԵԼ ՆՈՐԻՑ
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-auto py-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
            <Info className="w-4 h-4 text-[#FFD200]" />
            <span className="text-[10px] font-black uppercase tracking-widest opacity-60">
              Իսպաներենի ուսուցում • Ser vs Estar
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
