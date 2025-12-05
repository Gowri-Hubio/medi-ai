import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-xl mx-auto mt-20">
      <div className="glass-panel p-12 rounded-3xl text-center relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl -ml-10 -mb-10"></div>

        <div className="relative z-10">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-pink-500 to-purple-600 border-4 border-white/20 flex items-center justify-center text-4xl text-white font-bold shadow-xl mb-6">
            {user.name.charAt(0).toUpperCase()}
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-2">{user.name}</h2>
          <p className="text-purple-300 mb-8">{user.email}</p>

          <div className="flex justify-center">
            <button 
              onClick={handleLogout}
              className="px-8 py-3 rounded-xl bg-red-500/80 hover:bg-red-600 text-white shadow-lg transition transform hover:scale-105"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;