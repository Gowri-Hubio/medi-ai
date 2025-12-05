import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MOCK_HOSPITALS } from '../constants';
import { Hospital } from '../types';

const Specialists: React.FC = () => {
  const location = useLocation();
  const [city, setCity] = useState('');
  const [searchedCity, setSearchedCity] = useState('');
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [recommendedHospitals, setRecommendedHospitals] = useState<Hospital[]>([]);
  
  // Passed from Results page
  const condition = location.state?.condition as string;
  const recommendedSpecialist = location.state?.recommendedSpecialist as string;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) return;
    
    // Exact or partial match for city
    const filteredHosps = MOCK_HOSPITALS.filter(h => h.city.toLowerCase().includes(city.toLowerCase()));
    setHospitals(filteredHosps);
    setSearchedCity(city);

    // Filter recommended based on SPECIALIST type if available, otherwise condition keywords
    if (recommendedSpecialist || condition) {
      const searchTerms = recommendedSpecialist 
        ? [recommendedSpecialist.toLowerCase()] 
        : condition.toLowerCase().split(' ');
      
      const recs = filteredHosps.filter(h => {
        // Check if hospital specialties include the recommended specialist or general
        return h.specialties.some(s => 
          searchTerms.some(term => s.toLowerCase().includes(term) || term.includes(s.toLowerCase()))
        ) || h.specialties.includes('Multi-specialty');
      });
      setRecommendedHospitals(recs);
    } else {
      setRecommendedHospitals([]);
    }
  };

  useEffect(() => {
    // Optional: Auto-fill city if we had geo-location
  }, [condition]);

  return (
    <div className="max-w-6xl mx-auto min-h-[60vh]">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Find Medical Care</h2>
      
      <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-12 relative">
        <div className="flex gap-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter City (e.g. Tiruppur, Dindigul)"
            className="w-full glass-panel px-6 py-4 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <button type="submit" className="bg-pink-600 hover:bg-pink-500 text-white px-8 rounded-xl font-bold transition">
            Search
          </button>
        </div>
      </form>

      {searchedCity && (
        <div className="space-y-12 animate-fade-in-up">
          
          {/* Recommendations Section */}
          {recommendedHospitals.length > 0 && (
            <section className="mb-8">
              <h3 className="text-2xl font-semibold text-green-300 mb-6 pl-2 border-l-4 border-green-500">
                Hospitals with {recommendedSpecialist || "Specialists"} in {searchedCity}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedHospitals.map(hosp => (
                  <div key={hosp.id} className="glass-panel p-6 rounded-2xl border border-green-500/30 bg-green-500/5 hover:scale-[1.02] transition">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-white leading-tight">{hosp.name}</h4>
                      <span className={`text-[10px] px-2 py-1 rounded border ${hosp.type === 'Government' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'bg-purple-500/20 text-purple-300 border-purple-500/30'}`}>
                        {hosp.type}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-300 mb-4 mt-3">
                      <p className="flex items-start gap-2"><span>📍</span> {hosp.address}</p>
                      <p className="flex items-center gap-2"><span>🕒</span> {hosp.timings}</p>
                      <p className="flex items-center gap-2"><span>📞</span> <a href={`tel:${hosp.contact}`} className="hover:text-white transition">{hosp.contact}</a></p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                       <div className="flex flex-wrap gap-2 mb-4">
                         {hosp.specialties.slice(0, 3).map((spec, i) => (
                           <span key={i} className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded">
                             {spec}
                           </span>
                         ))}
                         {hosp.specialties.length > 3 && <span className="text-xs text-gray-500">+{hosp.specialties.length - 3}</span>}
                       </div>
                       
                       <a 
                         href={hosp.mapLink} 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="block w-full text-center bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg text-sm font-semibold transition"
                       >
                         View on Google Maps 🗺️
                       </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* All Hospitals Section */}
          <section>
            <h3 className="text-2xl font-semibold text-purple-200 mb-6 pl-2 border-l-4 border-purple-500">
              All Hospitals in {searchedCity}
            </h3>
            {hospitals.length === 0 ? (
              <p className="text-gray-400 glass-panel p-8 rounded-xl text-center">No hospitals found for this city in our demo database.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hospitals.map(hosp => (
                  <div key={hosp.id} className="glass-panel p-6 rounded-2xl border-l-4 border-pink-500 hover:bg-white/5 transition">
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-white">{hosp.name}</h4>
                        <span className="text-xs text-gray-400">{hosp.type}</span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-300 mb-4">
                      <p>📍 {hosp.address}</p>
                      <p>📞 {hosp.contact}</p>
                    </div>
                    <a 
                         href={hosp.mapLink} 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="text-pink-300 text-sm hover:underline hover:text-white"
                       >
                         Open Map ↗
                    </a>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default Specialists;