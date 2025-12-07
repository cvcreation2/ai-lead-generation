import React from 'react';
import { GeneratedContent, LeadProfile } from '../types';
import { CopyButton } from './CopyButton';

interface OutputSectionProps {
  data: GeneratedContent;
}

const SectionCard: React.FC<{ title: string; children: React.ReactNode; copyContent?: string }> = ({ 
  title, 
  children, 
  copyContent 
}) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
    <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
      <h3 className="font-semibold text-gray-800">{title}</h3>
      {copyContent && <CopyButton textToCopy={copyContent} />}
    </div>
    <div className="p-6 text-gray-700 leading-relaxed whitespace-pre-line">
      {children}
    </div>
  </div>
);

const LeadTable: React.FC<{ leads: LeadProfile[] }> = ({ leads }) => {
  const formatTableForCopy = () => {
    return leads.map(l => `${l.businessName} (${l.businessType}) - Needs: ${l.needs}`).join('\n');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">Qualified Leads ({leads.length})</h3>
        <CopyButton textToCopy={formatTableForCopy()} label="Copy All" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-xs uppercase font-medium text-gray-500">
            <tr>
              <th className="px-6 py-3">Business</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Pain Points</th>
              <th className="px-6 py-3">Immediate Need</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map((lead, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900">{lead.businessName}</td>
                <td className="px-6 py-4">{lead.businessType}</td>
                <td className="px-6 py-4 italic text-gray-500">{lead.painPoints}</td>
                <td className="px-6 py-4 text-blue-600">{lead.needs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const OutputSection: React.FC<OutputSectionProps> = ({ data }) => {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-fade-in">
      
      {/* Leads Table */}
      {data.leads && data.leads.length > 0 && (
        <LeadTable leads={data.leads} />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email Script */}
        <SectionCard title="Cold Email Script" copyContent={data.emailScript}>
          {data.emailScript}
        </SectionCard>

        {/* Cold Call Script */}
        <SectionCard title="Cold Call Script" copyContent={data.coldCallScript}>
          {data.coldCallScript}
        </SectionCard>
      </div>

      {/* Offer Strategy */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-bold text-blue-900 text-lg">Recommended Offer Strategy</h3>
          <CopyButton textToCopy={data.offerRecommendation} />
        </div>
        <p className="text-blue-800 leading-relaxed whitespace-pre-line">{data.offerRecommendation}</p>
      </div>

      {/* Headlines */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-800 mb-4">High-Conversion Headlines</h3>
        <div className="space-y-3">
          {data.headlines.map((headline, index) => (
            <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-blue-100 text-blue-600 font-bold rounded-full text-xs mr-3">
                {index + 1}
              </span>
              <span className="text-gray-700 font-medium flex-grow">{headline}</span>
              <CopyButton textToCopy={headline} label="Copy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};