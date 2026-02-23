import { useState } from 'react';
import { Bracket } from './components/Bracket';
import { WorldCupView } from './components/WorldCupView';
import { SubmissionsList } from './components/SubmissionsList';
import './index.css';

type View = 'ncaa' | 'worldcup' | 'submissions';

function App() {
  const [view, setView] = useState<View>('ncaa');

  return (
    <div className="min-h-screen bg-neutral-900 font-sans text-neutral-100">
      <header className="bg-black text-white shadow-lg border-b border-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Splunk Sports Logo"
              className="h-12 w-auto"
            />
            <h1 className="text-3xl font-black italic tracking-tighter uppercase text-white">Splunk Sports</h1>
          </div>
          <nav className="flex space-x-4">
            <button
              onClick={() => setView('ncaa')}
              className={`px-4 py-2 rounded text-xs font-black uppercase tracking-widest transition-all ${view === 'ncaa' ? 'bg-pink-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
            >
              NCAA
            </button>
            <button
              onClick={() => setView('worldcup')}
              className={`px-4 py-2 rounded text-xs font-black uppercase tracking-widest transition-all ${view === 'worldcup' ? 'bg-pink-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
            >
              World Cup
            </button>
            <button
              onClick={() => setView('submissions')}
              className={`px-4 py-2 rounded text-xs font-black uppercase tracking-widest transition-all ${view === 'submissions' ? 'bg-pink-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
            >
              Submissions
            </button>
          </nav>
        </div>
      </header>

      <main>
        {view === 'ncaa' && (
          <div className="py-8">
            <div className="max-w-[95vw] mx-auto">
              <Bracket />
            </div>
          </div>
        )}
        {view === 'worldcup' && (
          <div className="py-8">
            <div className="max-w-[95vw] mx-auto">
              <WorldCupView />
            </div>
          </div>
        )}
        {view === 'submissions' && (
          <div className="py-8">
            <SubmissionsList />
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white py-6 mt-12 text-center text-sm">
        <p>&copy; 2026 Splunk Sports — NCAA &amp; World Cup. For entertainment purposes only.</p>
      </footer>
    </div>
  );
}

export default App;
