import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VoiceInput from '../components/VoiceInput';

const Home: React.FC = () => {
  const [symptoms, setSymptoms] = useState('');
  const navigate = useNavigate();

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (symptoms.trim()) {
      navigate('/results', { state: { symptoms } });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      {/* Hero Visuals - 3D Spheres handled in Layout, but we add some text effects */}
      <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-200 via-pink-200 to-white mb-12 drop-shadow-lg">
        MediGuide AI
      </h1>

      <div className="w-full max-w-3xl relative z-20">
        <form onSubmit={handleAnalyze} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl">
            <input
              type="text"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g., I have a severe headache and nausea..."
              className="flex-grow bg-transparent text-white placeholder-purple-300/50 px-6 py-4 text-lg focus:outline-none rounded-xl"
            />
            <div className="flex items-center gap-2 pr-2">
              <VoiceInput onTranscript={setSymptoms} />
              <button 
                type="submit"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold py-3 px-8 rounded-xl transition-all shadow-lg transform hover:scale-105"
              >
                Analyze
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {[
          { title: "Symptom Analysis", icon: "🔍", desc: "AI-driven diagnosis based on your inputs." },
          { title: "Find Hospitals", icon: "🏥", desc: "Locate best doctors and hospitals nearby." },
          { title: "Medicine Info", icon: "💊", desc: "Detailed dosage and side-effect data." },
        ].map((item, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl hover:bg-white/5 transition-all cursor-default">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-purple-200 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;