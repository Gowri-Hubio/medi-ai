import React, { useState } from 'react';
import { MOCK_LEARNING } from '../constants';
import { LearningEntry } from '../types';

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const Learning: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [data, setData] = useState<LearningEntry | null>(null);

  const handleSelect = (letter: string) => {
    setSelectedLetter(letter);
    const entry = MOCK_LEARNING.find(item => item.letter === letter);
    setData(entry || null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-10 text-center">A-Z Medical Dictionary</h2>

      <div className="glass-panel p-8 rounded-3xl mb-12">
        <div className="grid grid-cols-6 md:grid-cols-9 lg:grid-cols-13 gap-3">
          {alphabet.map(letter => (
            <button
              key={letter}
              onClick={() => handleSelect(letter)}
              className={`aspect-square flex items-center justify-center rounded-xl font-bold text-lg transition-all transform hover:scale-110 ${
                selectedLetter === letter 
                  ? 'bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg scale-110' 
                  : 'bg-white/5 text-purple-200 hover:bg-white/20'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {selectedLetter && (
        <div className="animate-fade-in-up">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center">{selectedLetter}</span>
            Medicines
          </h3>
          
          {data ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.medicines.map((med, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border-l-4 border-indigo-500">
                  <h4 className="text-xl font-bold text-pink-200 mb-2">{med.name}</h4>
                  <p className="text-gray-300">{med.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 glass-panel rounded-2xl text-gray-400">
              No entries found for {selectedLetter} in the demo database.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Learning;
