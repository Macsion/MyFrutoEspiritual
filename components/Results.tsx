
import React, { useMemo, useState, useEffect } from 'react';
import type { Scores } from '../types';
import { VIRTUES } from '../constants';
import { LightBulbIcon, BookOpenIcon } from './Icons';
import { Teaching } from './Teaching';

interface ResultsProps {
  scores: Scores;
  strengths: (typeof VIRTUES[0] & { score: number })[];
  areasToImprove: (typeof VIRTUES[0] & { score: number })[];
  onRetake: () => void;
}

const ResultCard: React.FC<{ title: string; virtues: (typeof VIRTUES[0] & { score: number })[]; className?: string; }> = ({ title, virtues, className }) => (
  <div className={`bg-white rounded-xl shadow-lg p-6 ${className}`}>
    <h3 className="text-2xl font-bold font-display text-center mb-4">{title}</h3>
    <ul className="space-y-3">
      {virtues.map(({ id, name, icon: Icon, score }) => (
        <li key={id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-md">
          <Icon className="w-6 h-6 text-[#2E8B57]" />
          <span className="flex-grow font-semibold text-gray-700">{name}</span>
          <span className="font-bold text-lg text-[#2E8B57]">{score}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ActionPlan: React.FC<{ areas: (typeof VIRTUES[0] & { score: number })[]; }> = ({ areas }) => {
    const weeklyChallenge = useMemo(() => {
        const area = areas[Math.floor(Math.random() * areas.length)];
        const challengeTip = area.tips[Math.floor(Math.random() * area.tips.length)];
        return {
            name: area.name,
            challenge: challengeTip,
        };
    }, [areas]);
    
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8 border-l-4 border-[#8A2BE2]">
            <h3 className="text-2xl font-bold font-display text-[#8A2BE2] flex items-center space-x-2">
                <LightBulbIcon className="w-7 h-7" />
                <span>Plan de Acción Personalizado</span>
            </h3>
            <div className="mt-4">
                <h4 className="font-bold text-lg text-gray-800">Desafío Semanal: Cultivar {weeklyChallenge.name}</h4>
                <p className="bg-[#8A2BE2]/10 p-3 rounded-md mt-2 text-gray-700">{weeklyChallenge.challenge}</p>
            </div>
            <div className="mt-6">
                <h4 className="font-bold text-lg text-gray-800">Tips Prácticos para Crecer:</h4>
                <ul className="mt-2 space-y-4">
                    {areas.map(area => (
                        <li key={area.id}>
                            <p className="font-semibold text-gray-700">{area.name}:</p>
                            <ul className="list-disc list-inside ml-4 text-gray-600 space-y-1 mt-1">
                                {area.tips.map((tip, index) => <li key={index}>{tip}</li>)}
                            </ul>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const Resources: React.FC<{ areas: (typeof VIRTUES[0] & { score: number })[]; }> = ({ areas }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8 border-l-4 border-[#FFD700]">
        <h3 className="text-2xl font-bold font-display text-[#2F4F4F] flex items-center space-x-2">
            <BookOpenIcon className="w-7 h-7" />
            <span>Recursos Adicionales</span>
        </h3>
        <p className="mt-2 text-gray-600">Versículos clave para tus áreas de oportunidad:</p>
        <div className="mt-4 space-y-3">
            {areas.map(area => (
                <div key={area.id}>
                    <p className="font-semibold text-gray-800">{area.name}:</p>
                    <p className="text-sm text-gray-500">{area.verses.join('; ')}</p>
                </div>
            ))}
        </div>
         <div className="mt-6">
             <p className="font-semibold text-gray-800">Videos recomendados:</p>
             <a href="https://bibleproject.com/explore/video/fruit-of-the-spirit/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                 The Bible Project - El Fruto del Espíritu
             </a>
         </div>
    </div>
);


export const Results: React.FC<ResultsProps> = ({ scores, strengths, areasToImprove, onRetake }) => {
  const [recharts, setRecharts] = useState<any>(null);

  useEffect(() => {
    // Poll for the Recharts library on the window object.
    // This is necessary because it's loaded from a CDN and might not be
    // available when the component initially renders.
    if ((window as any).Recharts) {
      setRecharts((window as any).Recharts);
    } else {
      const intervalId = setInterval(() => {
        if ((window as any).Recharts) {
          setRecharts((window as any).Recharts);
          clearInterval(intervalId);
        }
      }, 100);
      return () => clearInterval(intervalId);
    }
  }, []);

  const { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, Legend, ResponsiveContainer } = recharts || {};

  const chartData = VIRTUES.map(virtue => ({
    subject: virtue.name,
    A: scores[virtue.id],
    fullMark: 10,
  }));

  const overallScore = useMemo(() => {
      const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
      return Math.round((total / (VIRTUES.length * 10)) * 100);
  }, [scores]);

  return (
    <div className="max-w-6xl mx-auto text-left">
      <h2 className="text-3xl text-center font-bold font-display text-[#2F4F4F] mb-4">Tu Jardín Espiritual</h2>
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 inline-block mx-auto table">
          <p className="text-lg text-gray-600 text-center">Porcentaje General de Crecimiento</p>
          <p className="text-6xl font-bold text-[#2E8B57] mt-2 text-center">{overallScore}%</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <ResultCard title="Tus Fortalezas" virtues={strengths} className="border-t-4 border-green-500" />
        
        <div className="bg-white rounded-xl shadow-lg p-6 order-first lg:order-none">
            <h3 className="text-2xl font-bold font-display text-center mb-4">Resumen Visual</h3>
            <div className="w-full h-80">
                {recharts ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                            <PolarGrid />
                            <PolarAngleAxis dataKey="subject" />
                            <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                            <Radar name="Puntuación" dataKey="A" stroke="#2E8B57" fill="#2E8B57" fillOpacity={0.6} />
                            <Tooltip />
                        </RadarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-gray-500">Cargando gráfico...</p>
                    </div>
                )}
            </div>
        </div>
        
        <ResultCard title="Áreas de Oportunidad" virtues={areasToImprove} className="border-t-4 border-yellow-500" />
      </div>

      <ActionPlan areas={areasToImprove} />
      <Resources areas={areasToImprove} />
      <Teaching />

      <div className="mt-12 text-center">
        <button
          onClick={onRetake}
          className="bg-[#2E8B57] hover:bg-[#256d44] text-white font-bold py-3 px-8 rounded-full text-xl transition-transform transform hover:scale-105 shadow-lg"
        >
          Evaluar de Nuevo
        </button>
      </div>
    </div>
  );
};
