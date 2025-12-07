import React, { useState } from 'react';
import { Button } from './components/Button';
import { OutputSection } from './components/OutputSection';
import { generateLeadData } from './services/geminiService';
import { GeneratedContent, OutputType } from './types';

function App() {
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
  const [outputType, setOutputType] = useState<OutputType>(OutputType.BUSINESS_LEADS);
  
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!industry.trim() || !location.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await generateLeadData({
        industry,
        location,
        outputType
      });
      setData(result);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setIndustry('');
    setLocation('');
    setData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">LeadSpark AI</h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Powered by Gemini 2.0 Flash
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Intro / Hero */}
        {!data && !loading && (
          <div className="text-center mb-12 max-w-2xl mx-auto animate-fade-in-up">
            <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4 tracking-tight">
              Find Your Next <span className="text-blue-600">Customer</span>
            </h2>
            <p className="text-lg text-gray-600">
              Generate qualified lead personas, outreach scripts, and offer strategies in seconds.
            </p>
          </div>
        )}

        {/* Input Form */}
        <div className={`bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 mx-auto transition-all duration-500 ${data ? 'max-w-5xl mb-10' : 'max-w-2xl'}`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="industry" className="block text-sm font-semibold text-gray-700">Target Industry</label>
                <input
                  id="industry"
                  type="text"
                  placeholder="e.g. Real Estate, Plumbers, SaaS"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="location" className="block text-sm font-semibold text-gray-700">Location</label>
                <input
                  id="location"
                  type="text"
                  placeholder="e.g. Austin, TX or United Kingdom"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="type" className="block text-sm font-semibold text-gray-700">Primary Goal</label>
              <div className="relative">
                <select
                  id="type"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
                  value={outputType}
                  onChange={(e) => setOutputType(e.target.value as OutputType)}
                  disabled={loading}
                >
                  {Object.values(OutputType).map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center space-x-4">
              <Button type="submit" isLoading={loading} className="w-full">
                Generate Leads & Strategy
              </Button>
              {data && (
                <Button type="button" variant="outline" onClick={handleClear} className="w-auto">
                  Reset
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        {/* Output Section */}
        {data && !loading && (
          <OutputSection data={data} />
        )}

      </main>
    </div>
  );
}

export default App;