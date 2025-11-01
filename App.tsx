
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Scores, AssessmentData } from './types';
import { VIRTUES, INITIAL_SCORES, INSPIRATIONAL_QUOTES } from './constants';
import { Header } from './components/Header';
import { Assessment } from './components/Assessment';
import { Results } from './components/Results';

type View = 'welcome' | 'assessment' | 'results';

const App: React.FC = () => {
  const [view, setView] = useState<View>('welcome');
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);
  const [lastAssessment, setLastAssessment] = useState<AssessmentData | null>(null);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    try {
      const savedData = localStorage.getItem('spiritualGrowth');
      if (savedData) {
        const parsedData: AssessmentData = JSON.parse(savedData);
        setLastAssessment(parsedData);
        setScores(parsedData.scores);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      localStorage.removeItem('spiritualGrowth');
    }
    
    setQuote(INSPIRATIONAL_QUOTES[Math.floor(Math.random() * INSPIRATIONAL_QUOTES.length)]);
  }, []);

  const handleStart = () => {
    setScores(lastAssessment?.scores || INITIAL_SCORES);
    setView('assessment');
  };

  const handleSubmit = (newScores: Scores) => {
    const assessmentData: AssessmentData = {
      scores: newScores,
      date: new Date().toISOString(),
    };
    try {
      localStorage.setItem('spiritualGrowth', JSON.stringify(assessmentData));
      setLastAssessment(assessmentData);
      setScores(newScores);
      setView('results');
    } catch (error) {
      console.error("Failed to save data to localStorage", error);
      // Maybe show an error to the user
    }
  };

  const handleReset = useCallback(() => {
    if (window.confirm('¿Estás seguro de que quieres reiniciar tu evaluación? Se borrarán tus datos guardados.')) {
      try {
        localStorage.removeItem('spiritualGrowth');
        setScores(INITIAL_SCORES);
        setLastAssessment(null);
        setView('welcome');
      } catch (error) {
        console.error("Failed to reset data in localStorage", error);
      }
    }
  }, []);

  const sortedVirtues = useMemo(() => {
    return VIRTUES.map(virtue => ({
      ...virtue,
      score: scores[virtue.id],
    })).sort((a, b) => b.score - a.score);
  }, [scores]);

  const strengths = useMemo(() => sortedVirtues.slice(0, 3), [sortedVirtues]);
  const areasToImprove = useMemo(() => sortedVirtues.slice(-3).reverse(), [sortedVirtues]);

  const renderContent = () => {
    switch (view) {
      case 'assessment':
        return <Assessment initialScores={scores} onSubmit={handleSubmit} />;
      case 'results':
        return (
          <Results
            scores={scores}
            strengths={strengths}
            areasToImprove={areasToImprove}
            onRetake={handleStart}
          />
        );
      case 'welcome':
      default:
        return (
          <div className="text-center p-8">
            <h1 className="text-4xl md:text-5xl font-bold font-display text-[#2F4F4F] mb-4">¿Cómo está tu jardín espiritual?</h1>
            <p className="text-lg text-[#2F4F4F] mb-6 max-w-2xl mx-auto">
              "Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley." - <strong>Gálatas 5:22-23</strong>
            </p>
            <div className="bg-white/70 backdrop-blur-sm p-4 rounded-lg shadow-md max-w-lg mx-auto mb-8 border border-gray-200">
               <p className="text-lg italic text-[#8A2BE2]">"{quote}"</p>
            </div>
            <button
              onClick={handleStart}
              className="bg-[#2E8B57] hover:bg-[#256d44] text-white font-bold py-3 px-8 rounded-full text-xl transition-transform transform hover:scale-105 shadow-lg"
            >
              {lastAssessment ? 'Continuar Evaluación' : 'Comenzar Evaluación'}
            </button>
             {lastAssessment && (
                 <p className="text-sm text-gray-500 mt-4">
                     Última evaluación: {new Date(lastAssessment.date).toLocaleDateString()}
                 </p>
             )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F8FF] to-[#e0f0ff]">
      <Header onReset={handleReset} />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Ministerio Bet-El. Un lugar para todos.</p>
      </footer>
    </div>
  );
};

export default App;
