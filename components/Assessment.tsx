
import React, { useState } from 'react';
import type { Scores } from '../types';
import { VIRTUES } from '../constants';

interface AssessmentProps {
  initialScores: Scores;
  onSubmit: (scores: Scores) => void;
}

const VirtueSlider: React.FC<{ virtue: typeof VIRTUES[0], value: number, onChange: (value: number) => void }> = ({ virtue, value, onChange }) => {
    const {name, question, description, icon: Icon} = virtue;
    const bgColor = value < 4 ? 'bg-red-200' : value < 7 ? 'bg-yellow-200' : 'bg-green-200';
    const progressColor = value < 4 ? 'bg-red-500' : value < 7 ? 'bg-yellow-500' : 'bg-green-500';

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-[#2E8B57] transition-shadow hover:shadow-2xl">
            <div className="flex items-start space-x-4">
                <div className="bg-[#2E8B57]/10 p-3 rounded-full">
                  <Icon className="w-8 h-8 text-[#2E8B57]" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold font-display text-[#2F4F4F]">{name}</h3>
                    <p className="text-gray-600 italic mt-1">"{question}"</p>
                    <p className="text-sm text-gray-500 mt-2">{description}</p>
                </div>
            </div>
            <div className="mt-6 flex items-center space-x-4">
                <span className="text-lg font-bold text-[#2E8B57] w-4 text-center">{value}</span>
                <div className="w-full h-4 rounded-full relative">
                    <div className={`h-full rounded-full ${bgColor}`}></div>
                    <div className={`h-full rounded-full absolute top-0 ${progressColor}`} style={{ width: `${(value - 1) / 9 * 100}%`}}></div>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={value}
                        onChange={(e) => onChange(parseInt(e.target.value, 10))}
                        className="absolute w-full h-full top-0 appearance-none bg-transparent cursor-pointer"
                    />
                </div>
            </div>
        </div>
    );
};


export const Assessment: React.FC<AssessmentProps> = ({ initialScores, onSubmit }) => {
  const [scores, setScores] = useState<Scores>(initialScores);

  const handleScoreChange = (virtueId: keyof Scores, value: number) => {
    setScores(prevScores => ({
      ...prevScores,
      [virtueId]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(scores);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-[#2F4F4F] mb-2">Autoevaluación del Fruto</h2>
      <p className="text-center text-gray-600 mb-8">Evalúa del 1 al 10 qué tan bien crees que cada virtud se manifiesta en tu vida.</p>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIRTUES.map(virtue => (
            <VirtueSlider 
                key={virtue.id}
                virtue={virtue}
                value={scores[virtue.id]}
                onChange={(value) => handleScoreChange(virtue.id, value)}
            />
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            type="submit"
            className="bg-[#FFD700] hover:bg-[#e6c200] text-[#2F4F4F] font-bold py-4 px-12 rounded-full text-xl transition-transform transform hover:scale-105 shadow-lg"
          >
            Ver Mis Resultados
          </button>
        </div>
      </form>
    </div>
  );
};
