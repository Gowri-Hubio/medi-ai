import React, { useState } from 'react';
import { BACKEND_FILES } from './constants';

const BackendGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'server' | 'schema'>('server');

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Backend Source Code</h2>
        <p className="text-purple-300">
          This is a client-side demo. The code below is the requested Node.js/MySQL implementation.
        </p>
      </div>

      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveTab('server')}
          className={`px-6 py-2 rounded-xl transition ${activeTab === 'server' ? 'bg-pink-600 text-white' : 'glass-panel text-gray-300 hover:text-white'}`}
        >
          server.js (Node+Express)
        </button>
        <button
          onClick={() => setActiveTab('schema')}
          className={`px-6 py-2 rounded-xl transition ${activeTab === 'schema' ? 'bg-pink-600 text-white' : 'glass-panel text-gray-300 hover:text-white'}`}
        >
          schema.sql (MySQL)
        </button>
      </div>

      <div className="glass-panel p-6 rounded-2xl overflow-hidden relative">
        <div className="absolute top-4 right-4 flex gap-2">
           <div className="w-3 h-3 rounded-full bg-red-500"></div>
           <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
           <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <pre className="text-sm text-green-300 font-mono overflow-x-auto p-4 pt-8">
          <code>
            {activeTab === 'server' ? BACKEND_FILES.server : BACKEND_FILES.schema}
          </code>
        </pre>
      </div>
    </div>
  );
};

export default BackendGuide;
