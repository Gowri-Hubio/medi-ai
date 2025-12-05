import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Simple Modal Component for Legal Text
const InfoModal: React.FC<{ title: string; content: React.ReactNode; onClose: () => void }> = ({ title, content, onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
    <div className="bg-[#1a103c] border border-white/20 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
      <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <h3 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-2">{title}</h3>
      <div className="text-gray-300 space-y-3 leading-relaxed max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        {content}
      </div>
    </div>
  </div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path ? 'text-white font-bold border-b-2 border-white' : 'text-purple-200 hover:text-white transition';
  const isAuthPage = ['/login', '/signup'].includes(location.pathname);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    navigate('/login');
  };

  const modalContent = {
    about: (
      <>
        <p><strong>MediGuide</strong> is an AI-powered health platform that helps users analyze symptoms, find specialists, and access medicine information.</p>
        <p>Our mission is to provide accurate, educational, and easy-to-use health guidance while connecting users to qualified doctors.</p>
      </>
    ),
    privacy: (
      <>
        <ul className="list-disc pl-5 space-y-2">
          <li>We collect symptom inputs and feedback to improve services.</li>
          <li>User data is stored securely and not shared without consent.</li>
          <li>You can  delete your data anytime via the History page.</li>
        </ul>
      </>
    ),
    terms: (
      <>
        <ul className="list-disc pl-5 space-y-2">
          <li>Content provided on this platform is for <strong>educational purposes only</strong>.</li>
          <li>Users must consult healthcare professionals for actual diagnosis or treatment.</li>
          <li>MediGuide is not liable for decisions made based on the information provided here.</li>
          <li>Misuse of the platform for harmful purposes is strictly prohibited.</li>
        </ul>
      </>
    )
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-gradient-to-br from-[#1a103c] via-[#2d1b69] to-[#4a2b89] text-white">
      {/* 3D Spheres Background */}
      <div className="fixed top-[-100px] left-[-100px] w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] opacity-40 animate-pulse pointer-events-none"></div>
      <div className="fixed top-[20%] right-[-100px] w-[500px] h-[500px] bg-pink-500 rounded-full mix-blend-screen filter blur-[100px] opacity-30 pointer-events-none"></div>
      <div className="fixed bottom-[-100px] left-[20%] w-[400px] h-[400px] bg-indigo-500 rounded-full mix-blend-screen filter blur-[90px] opacity-40 animate-bounce pointer-events-none" style={{ animationDuration: '6s' }}></div>

      {/* Navbar */}
      <nav className="relative z-50 glass-panel border-b border-white/10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to={isAuthenticated ? "/" : "/signup"} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-400 to-pink-400 shadow-lg flex items-center justify-center">
                <span className="text-xl font-bold">M</span>
              </div>
              <span className="text-2xl font-bold tracking-wide">MediGuide</span>
            </Link>
            
            <div className="flex items-center gap-6">
              {/* Only show Navigation Links if Authenticated */}
              {isAuthenticated && (
                <div className="hidden md:flex items-baseline space-x-6">
                  <Link to="/" className={`px-3 py-2 text-sm ${isActive('/')}`}>Home</Link>
                  <Link to="/specialists" className={`px-3 py-2 text-sm ${isActive('/specialists')}`}>Hospitals</Link>
                  <Link to="/learning" className={`px-3 py-2 text-sm ${isActive('/learning')}`}>A-Z Learning</Link>
                  <Link to="/history" className={`px-3 py-2 text-sm ${isActive('/history')}`}>History</Link>
                  <Link to="/feedback" className={`px-3 py-2 text-sm ${isActive('/feedback')}`}>Feedback</Link>
                </div>
              )}

              {/* Profile / Login Section */}
              <div className="relative">
                {isAuthenticated && user ? (
                  <div className="relative">
                    <button 
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      className="flex items-center gap-2 focus:outline-none"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 border-2 border-white/30 flex items-center justify-center text-white font-bold shadow-lg hover:scale-105 transition">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    </button>

                    {showProfileMenu && (
                      <div className="absolute right-0 mt-2 w-48 glass-panel bg-[#2d1b69] rounded-xl shadow-xl py-2 animate-fade-in-up border border-white/20">
                         <div className="px-4 py-2 border-b border-white/10 mb-2">
                           <p className="text-sm font-bold text-white">{user.name}</p>
                           <p className="text-xs text-purple-300 truncate">{user.email}</p>
                         </div>
                         <Link to="/profile" className="block px-4 py-2 text-sm text-gray-200 hover:bg-white/10 hover:text-white" onClick={() => setShowProfileMenu(false)}>
                           My Profile
                         </Link>
                         <button 
                           onClick={handleLogout}
                           className="block w-full text-left px-4 py-2 text-sm text-red-300 hover:bg-red-500/20 hover:text-red-200"
                         >
                           Logout
                         </button>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer - Hidden on Auth Pages */}
      {!isAuthPage && (
        <footer className="relative z-10 glass-panel border-t border-white/10 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-1">
                 <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-400 to-pink-400 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">M</span>
                    </div>
                    <span className="text-xl font-bold tracking-wide">MediGuide</span>
                 </div>
                 <p className="text-purple-300 text-sm leading-relaxed">
                   AI-powered medical assistant providing instant symptom analysis.
                 </p>
              </div>
              
              <div>
                <h4 className="font-bold text-white mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-purple-200">
                  <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                  <li><Link to="/specialists" className="hover:text-white transition">Find Hospitals</Link></li>
                  <li><Link to="/learning" className="hover:text-white transition">Medical Dictionary</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-purple-200 cursor-pointer">
                  <li><span onClick={() => setActiveModal('privacy')} className="hover:text-white transition">Privacy Policy</span></li>
                  <li><span onClick={() => setActiveModal('terms')} className="hover:text-white transition">Terms & Conditions</span></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-4">Contact</h4>
                <ul className="space-y-2 text-sm text-purple-200">
                  <li><a href="mailto:support@mediguide.ai" className="hover:text-white transition">support@mediguide.ai</a></li>
                  <li><span onClick={() => setActiveModal('about')} className="hover:text-white transition cursor-pointer">About Us</span></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/10 mt-8 pt-6 text-center text-xs text-purple-400">
              &copy; {new Date().getFullYear()} MediGuide AI. All rights reserved. This is a demo application.
            </div>
          </div>
        </footer>
      )}

      {/* Modals */}
      {activeModal === 'about' && <InfoModal title="About Us" content={modalContent.about} onClose={() => setActiveModal(null)} />}
      {activeModal === 'privacy' && <InfoModal title="Privacy Policy" content={modalContent.privacy} onClose={() => setActiveModal(null)} />}
      {activeModal === 'terms' && <InfoModal title="Terms & Conditions" content={modalContent.terms} onClose={() => setActiveModal(null)} />}

    </div>
  );
};

export default Layout;