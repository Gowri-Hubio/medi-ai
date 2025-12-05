import React, { useEffect, useState } from 'react';
import { getHistory, deleteHistoryItem } from '../services/db';
import { HistoryItem } from '../types';

const History: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleDelete = (id: string) => {
    deleteHistoryItem(id);
    setHistory(getHistory());
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Analysis History</h2>
      
      <div className="space-y-4">
        {history.length === 0 ? (
          <div className="glass-panel p-10 rounded-3xl text-center text-gray-400 italic">
            <p className="text-xl">No history found.</p>
            <p className="mt-2 text-sm">Your recent analysis results will appear here.</p>
          </div>
        ) : (
          history.map(item => (
            <div key={item.id} className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center group gap-4 transition hover:bg-white/5">
              <div className="flex-1">
                <p className="text-lg text-white font-medium mb-1">"{item.symptoms}"</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm bg-purple-500/20 text-purple-200 px-2 py-0.5 rounded">Prediction</span>
                  <p className="text-sm text-pink-300 font-bold">{item.condition}</p>
                </div>
                <p className="text-xs text-gray-400 mt-2">{new Date(item.timestamp).toLocaleString()}</p>
              </div>
              <button 
                onClick={() => handleDelete(item.id)}
                className="p-3 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                title="Delete"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;