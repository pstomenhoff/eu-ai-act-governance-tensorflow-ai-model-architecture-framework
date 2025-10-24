
import React from 'react';
import { BrainIcon } from './icons/BrainIcon';

interface InputPanelProps {
  useCase: string;
  setUseCase: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const exampleUseCases = [
  "Real-time fraud detection for credit card transactions",
  "AI-driven credit scoring for loan applications",
  "Personalized wealth management advisory using generative AI",
  "Automated KYC (Know Your Customer) document verification"
];

export const InputPanel: React.FC<InputPanelProps> = ({ useCase, setUseCase, onGenerate, isLoading }) => {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg space-y-6 h-full flex flex-col">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Describe Your Use Case</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Provide a specific banking scenario (e.g., "real-time fraud detection for credit card transactions") to generate a tailored governance framework.
      </p>

      <div className="flex-grow">
        <textarea
          value={useCase}
          onChange={(e) => setUseCase(e.target.value)}
          placeholder="e.g., AI-driven credit scoring for loan applications..."
          className="w-full h-48 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
          disabled={isLoading}
        />
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Or try an example:</h4>
          <div className="flex flex-wrap gap-2">
            {exampleUseCases.map((example, index) => (
              <button
                key={index}
                onClick={() => setUseCase(example)}
                disabled={isLoading}
                className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-blue-50 dark:bg-gray-700/50 rounded-lg flex items-center space-x-4">
        <div className="flex-shrink-0">
          <BrainIcon className="w-8 h-8 text-blue-500" />
        </div>
        <div>
          <h3 className="font-semibold text-blue-800 dark:text-blue-300">Advanced Thinking Mode</h3>
          <p className="text-xs text-blue-600 dark:text-blue-400">
            Enabled by default for deep, complex query analysis using Gemini 2.5 Pro.
          </p>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full flex items-center justify-center py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate Framework'
        )}
      </button>
    </div>
  );
};
