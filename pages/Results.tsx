import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { analyzeSymptoms, translateToTamil } from '../services/gemini';
import { saveHistory } from '../services/db';
import { AnalysisResult } from '../types';
import SpeechOutput from '../components/SpeechOutput';

const Results: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const symptoms = location.state?.symptoms;
  
  const [englishResult, setEnglishResult] = useState<AnalysisResult | null>(null);
  const [tamilResult, setTamilResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [translating, setTranslating] = useState(false);
  const [error, setError] = useState('');
  const [isTamil, setIsTamil] = useState(false);

  useEffect(() => {
    if (!symptoms) {
      navigate('/');
      return;
    }

    const fetchData = async () => {
      try {
        const data = await analyzeSymptoms(symptoms);
        setEnglishResult(data);
        saveHistory(symptoms, data.condition);
      } catch (err) {
        setError('Failed to analyze symptoms. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symptoms, navigate]);

  const toggleLanguage = async () => {
    const targetState = !isTamil;
    
    if (targetState === true && !tamilResult && englishResult) {
      setTranslating(true);
      try {
        const translated = await translateToTamil(englishResult);
        setTamilResult(translated);
        setIsTamil(true);
      } catch (e) {
        console.error("Translation failed", e);
      } finally {
        setTranslating(false);
      }
    } else {
      setIsTamil(targetState);
    }
  };

  const displayResult = isTamil ? (tamilResult || englishResult) : englishResult;

  const getFullSpeechText = (res: AnalysisResult) => {
    if (isTamil) {
      return `கணிக்கப்பட்ட நிலை: ${res.condition}. 
      பரிந்துரைக்கப்பட்ட மருந்து: ${res.recommendedMedicine.name}. 
      அளவு: ${res.recommendedMedicine.dosage}. 
      பக்க விளைவுகள்: ${res.recommendedMedicine.sideEffects}. 
      முன்னெச்சரிக்கைகள்: ${res.recommendedMedicine.precautions}. 
      உற்பத்தியாளர்: ${res.recommendedMedicine.manufacturer}. 
      மாற்று மருந்துகள்: ${res.alternativeMedicines.map(m => m.name).join(', ')}.`;
    }
    return `Predicted Condition: ${res.condition}. 
    Recommended Medicine: ${res.recommendedMedicine.name}. 
    Dosage: ${res.recommendedMedicine.dosage}. 
    Side Effects: ${res.recommendedMedicine.sideEffects}. 
    Precautions: ${res.recommendedMedicine.precautions}. 
    Manufacturer: ${res.recommendedMedicine.manufacturer}. 
    Alternative Medicines: ${res.alternativeMedicines.map(m => m.name).join(', ')}.`;
  };

  // 3D Circle / Gyroscope Animation Component
  const Loader3D = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] relative overflow-hidden px-4">
      <div className="relative w-40 h-40 sm:w-48 sm:h-48 preserve-3d animate-spin-slow">
        {/* Outer Ring */}
        <div className="absolute w-full h-full border-[6px] border-purple-500 rounded-full border-t-transparent shadow-[0_0_20px_rgba(168,85,247,0.5)] animate-[spin_2s_linear_infinite]" style={{ transform: 'rotateX(60deg)' }}></div>
        {/* Middle Ring */}
        <div className="absolute w-full h-full border-[6px] border-pink-500 rounded-full border-b-transparent shadow-[0_0_20px_rgba(236,72,153,0.5)] animate-[spin_3s_linear_infinite_reverse]" style={{ transform: 'rotateY(60deg) scale(0.8)' }}></div>
        {/* Inner Ring */}
        <div className="absolute w-full h-full border-[6px] border-indigo-400 rounded-full border-l-transparent shadow-[0_0_20px_rgba(129,140,248,0.5)] animate-[spin_4s_linear_infinite]" style={{ transform: 'rotateZ(60deg) scale(0.6)' }}></div>
        
        {/* Inner Core */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-[0_0_40px_rgba(255,255,255,1)] animate-pulse"></div>
      </div>

      <h2 className="mt-16 text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200 tracking-wider animate-pulse text-center">
        Analyzing Symptoms...
      </h2>
      <p className="text-purple-300 mt-2 text-sm opacity-80 text-center">Consulting AI Medical Database</p>
    </div>
  );

  if (loading) return <Loader3D />;
  if (error) return <div className="text-center text-red-400 mt-20 text-xl px-4">{error}</div>;
  if (!displayResult) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
           <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">{isTamil ? 'மருத்துவ அறிக்கை' : 'Analysis Report'}</h2>
           <p className="text-purple-300 text-sm sm:text-base">Based on: "{symptoms}"</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
           <button 
             onClick={toggleLanguage}
             disabled={translating}
             className="glass-panel flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition flex items-center justify-center gap-2 whitespace-nowrap"
           >
             {translating ? (
               <span className="flex items-center gap-2"><svg className="w-3 h-3 animate-spin" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8z" className="opacity-25"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" className="opacity-75"/></svg> {isTamil ? 'மொழிபெயர்க்கிறது...' : 'Translating...'}</span>
             ) : (
               isTamil ? 'Switch to English' : 'Switch to Tamil'
             )}
           </button>
           
           <div className="flex-1 sm:flex-none flex justify-center">
             <SpeechOutput 
               text={getFullSpeechText(displayResult)} 
               lang={isTamil ? 'ta-IN' : 'en-US'}
             />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Main Result */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden group border border-white/20 shadow-[0_0_40px_rgba(139,92,246,0.15)]">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <svg className="w-24 h-24 sm:w-32 sm:h-32 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>
            </div>
            
            <div className="mb-6">
               <h3 className="text-xs font-bold text-pink-300 uppercase tracking-widest mb-1">
                 {isTamil ? 'கணிக்கப்பட்ட நிலை' : 'PREDICTED CONDITION'}
               </h3>
               <div className="text-3xl sm:text-4xl font-bold text-white drop-shadow-md break-words">
                 {displayResult.condition}
               </div>
            </div>

            <div className="bg-gradient-to-br from-white/10 to-transparent rounded-2xl p-5 sm:p-6 border border-white/10 mt-6">
               <h4 className="text-lg sm:text-xl font-bold text-pink-300 mb-4 flex items-center gap-3">
                 <span className="flex items-center justify-center w-8 h-8 rounded-full bg-pink-500/20 text-pink-300 text-lg">💊</span> 
                 {isTamil ? 'பரிந்துரைக்கப்பட்ட மருந்து' : 'Recommended Medicine'}
               </h4>
               <div className="space-y-4 text-purple-100">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] sm:text-xs text-purple-300 uppercase mb-1">{isTamil ? 'பெயர்' : 'Medicine Name'}</p>
                      <p className="text-lg font-semibold text-white">{displayResult.recommendedMedicine.name}</p>
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-xs text-purple-300 uppercase mb-1">{isTamil ? 'அளவு' : 'Dosage'}</p>
                      <p className="text-lg font-semibold text-white">{displayResult.recommendedMedicine.dosage}</p>
                    </div>
                    <div className="sm:col-span-2">
                       <p className="text-[10px] sm:text-xs text-purple-300 uppercase mb-1">{isTamil ? 'உற்பத்தியாளர்' : 'Manufacturer'}</p>
                       <p className="text-base text-white">{displayResult.recommendedMedicine.manufacturer}</p>
                    </div>
                 </div>
                 <div className="pt-3 border-t border-white/5 space-y-2 text-sm sm:text-base">
                   <p><strong className="text-purple-200">{isTamil ? 'பக்க விளைவுகள்:' : 'Side Effects:'}</strong> {displayResult.recommendedMedicine.sideEffects}</p>
                   <p><strong className="text-purple-200">{isTamil ? 'முன்னெச்சரிக்கைகள்:' : 'Precautions:'}</strong> {displayResult.recommendedMedicine.precautions}</p>
                 </div>
               </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-purple-300">⚡</span> {isTamil ? 'மாற்று மருந்துகள்' : 'Alternatives'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {displayResult.alternativeMedicines.map((alt, idx) => (
                <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-white/20 transition hover:bg-white/10">
                  <h5 className="font-bold text-indigo-300 mb-2 text-base sm:text-lg">{alt.name}</h5>
                   <div className="text-xs sm:text-sm text-gray-300 space-y-1">
                      <p><span className="text-purple-300 opacity-70">Dose:</span> {alt.dosage}</p>
                      <p><span className="text-purple-300 opacity-70">Effects:</span> {alt.sideEffects.substring(0, 40)}...</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-3xl bg-gradient-to-b from-red-500/10 to-transparent border-red-500/30">
             <h4 className="text-red-300 font-bold mb-3 flex items-center gap-2">
               ⚠️ {isTamil ? 'எச்சரிக்கைகள்' : 'Safety Cautions'}
             </h4>
             <p className="text-sm text-gray-200 leading-relaxed font-light">
               {displayResult.cautions}
             </p>
           </div>

           <div className="glass-panel p-6 rounded-3xl">
             <h4 className="text-blue-300 font-bold mb-3 text-xs sm:text-sm uppercase tracking-wide">{isTamil ? 'பொறுப்புத் துறப்பு' : 'Medical Disclaimer'}</h4>
             <p className="text-[10px] sm:text-[11px] text-gray-400 leading-relaxed text-justify">
               {displayResult.medicalDisclaimer}
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Results;