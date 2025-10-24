
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { generateFramework } from './services/geminiService';
import type { FrameworkResponse } from './types';

const App: React.FC = () => {
  const [useCase, setUseCase] = useState<string>('');
  const [framework, setFramework] = useState<FrameworkResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!useCase.trim()) {
      setError('Please describe a banking use case.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setFramework(null);

    try {
      const result = await generateFramework(useCase);
      setFramework(result);
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating the framework. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [useCase]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <InputPanel
              useCase={useCase}
              setUseCase={setUseCase}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />
          </div>
          <div className="lg:col-span-8">
            <OutputPanel
              framework={framework}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} AI Governance Framework Generator. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
