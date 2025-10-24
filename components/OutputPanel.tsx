
import React from 'react';
import { FrameworkDisplay } from './FrameworkDisplay';
import type { FrameworkResponse } from '../types';

interface OutputPanelProps {
  framework: FrameworkResponse | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center">
    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
    <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Architecting Your Framework...</h3>
    <p className="text-gray-500 dark:text-gray-400 mt-2">Gemini is analyzing your request. This may take a moment for complex queries.</p>
  </div>
);

const InitialState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8">
     <svg className="w-20 h-20 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
    <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-300">Framework Will Appear Here</h3>
    <p className="text-gray-500 dark:text-gray-400 mt-2">Enter a use case on the left and click "Generate Framework" to begin.</p>
  </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center h-full text-center bg-red-50 dark:bg-red-900/20 p-8 rounded-lg">
    <svg className="w-16 h-16 text-red-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    <h3 className="text-xl font-semibold text-red-700 dark:text-red-300">An Error Occurred</h3>
    <p className="text-red-600 dark:text-red-400 mt-2">{message}</p>
  </div>
);


export const OutputPanel: React.FC<OutputPanelProps> = ({ framework, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return <LoadingState />;
    }
    if (error) {
      return <ErrorState message={error} />;
    }
    if (framework) {
      return <FrameworkDisplay framework={framework} />;
    }
    return <InitialState />;
  };

  return (
    <div className="p-2 md:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg h-full min-h-[600px] flex flex-col">
      {renderContent()}
    </div>
  );
};
