import React, { useState } from 'react';
import { AppView, AnalysisResult } from './types';
import Hero from './components/Hero';
import Scanner from './components/Scanner';
import Dashboard from './components/Dashboard';
import { Fingerprint } from 'lucide-react';

function App() {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const startScan = () => setView(AppView.SCAN);
  
  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setView(AppView.DASHBOARD);
  };

  const resetApp = () => {
    setAnalysisResult(null);
    setView(AppView.HOME);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-teal-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={resetApp}
          >
            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-1.5 rounded-lg">
                <Fingerprint className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">FootprintZero</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <button onClick={resetApp} className="hover:text-white transition-colors">Home</button>
            <button className="hover:text-white transition-colors">Privacy Guide</button>
            <button className="hover:text-white transition-colors">About</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 min-h-screen flex flex-col">
        {view === AppView.HOME && <Hero onStart={startScan} />}
        
        {view === AppView.SCAN && (
          <Scanner onAnalysisComplete={handleAnalysisComplete} />
        )}

        {view === AppView.DASHBOARD && analysisResult && (
          <Dashboard result={analysisResult} onReset={resetApp} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} FootprintZero. AI-Powered Privacy Assistant.</p>
          <p className="mt-2 text-xs">
            Disclaimer: This tool provides recommendations based on AI analysis. 
            It does not interact directly with third-party services to delete data.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
