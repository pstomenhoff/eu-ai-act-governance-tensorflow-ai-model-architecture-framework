
import React from 'react';
import type { FrameworkResponse } from '../types';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { CubeIcon } from './icons/CubeIcon';

interface FrameworkDisplayProps {
  framework: FrameworkResponse;
}

export const FrameworkDisplay: React.FC<FrameworkDisplayProps> = ({ framework }) => {
  return (
    <div className="animate-fade-in space-y-8 p-4">
      <header className="pb-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">{framework.frameworkTitle}</h1>
        <p className="mt-2 text-md text-gray-600 dark:text-gray-400">For Use Case: <span className="font-semibold text-blue-600 dark:text-blue-400">{framework.useCase}</span></p>
        <div className={`mt-3 inline-block px-3 py-1 text-sm font-semibold rounded-full ${framework.euAiActRiskLevel.toLowerCase() === 'high-risk' ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'}`}>
          EU AI Act Risk Level: {framework.euAiActRiskLevel}
        </div>
      </header>

      <section>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
            <CubeIcon className="w-7 h-7 mr-3 text-blue-500" />
            Architecture Components
        </h2>
        <div className="space-y-6">
          {framework.architectureComponents.map((component, index) => (
            <div key={index} className="p-5 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">{component.componentName}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-3">{component.description}</p>
              
              <div className="mb-3">
                <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">TensorFlow Tools:</h4>
                <div className="flex flex-wrap gap-2">
                  {component.tensorflowTools.map((tool, toolIndex) => (
                    <span key={toolIndex} className="px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 rounded-full">{tool}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Governance Considerations:</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{component.governanceConsiderations}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
            <ShieldCheckIcon className="w-7 h-7 mr-3 text-green-500" />
            Governance Recommendations
        </h2>
        <ul className="space-y-4">
          {framework.governanceRecommendations.map((rec, index) => (
            <li key={index} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white">{rec.principle}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{rec.details}</p>
            </li>
          ))}
        </ul>
      </section>
      
      <section className="p-4 bg-blue-50 dark:bg-gray-700/50 rounded-lg">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">Summary</h2>
        <p className="text-sm text-gray-700 dark:text-gray-400">{framework.summary}</p>
      </section>
    </div>
  );
};
