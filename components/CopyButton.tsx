import React, { useState, useCallback } from 'react';

interface CopyButtonProps {
  textToCopy: string;
  label?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ textToCopy, label = "Copy" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  }, [textToCopy]);

  return (
    <button
      onClick={handleCopy}
      className={`text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded transition-colors ${
        copied 
          ? "bg-green-100 text-green-700" 
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
    >
      {copied ? "Copied!" : label}
    </button>
  );
};