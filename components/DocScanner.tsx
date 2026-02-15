
import React, { useState, useRef } from 'react';
import { Camera, Upload, CheckCircle2, Loader2, FileText, X } from 'lucide-react';
import { analyzeReceipt } from '../services/geminiService';
import { ScannedDocument } from '../types';

const DocScanner: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ScannedDocument | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        setImage(reader.result as string);
        processImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (base64: string) => {
    setIsAnalyzing(true);
    try {
      const data = await analyzeReceipt(base64);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Error processing document. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="flex flex-col gap-6 pb-24">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Scan Documents</h2>
        <p className="text-slate-500 text-sm">AI-powered receipt & invoice extraction</p>
      </header>

      {!image && !isAnalyzing && (
        <div className="flex flex-col gap-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-3xl h-64 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-indigo-50 transition-colors"
          >
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-indigo-600">
              <Camera className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="font-bold text-slate-900">Take Photo or Upload</p>
              <p className="text-sm text-slate-500">JPG, PNG, PDF up to 10MB</p>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileUpload} 
            />
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Recently Processed</h4>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-indigo-500" />
                <span className="text-slate-700">Amazon Web Services</span>
              </div>
              <span className="font-bold text-slate-900">$2,450.00</span>
            </div>
          </div>
        </div>
      )}

      {isAnalyzing && (
        <div className="flex flex-col items-center justify-center gap-6 py-12">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-indigo-600" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="font-bold text-xl text-slate-900">Analyzing Document...</h3>
            <p className="text-slate-500 text-sm mt-1">Gemini is extracting tax & category data</p>
          </div>
        </div>
      )}

      {result && (
        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50">
          <div className="bg-indigo-600 p-6 text-white flex justify-between items-start">
            <div>
              <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1">Extracted Result</p>
              <h3 className="text-2xl font-bold">{result.vendor}</h3>
            </div>
            <button onClick={reset} className="bg-white/20 p-2 rounded-full backdrop-blur-md">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-xs text-slate-400 font-medium mb-1">DATE</p>
                <p className="font-bold text-slate-900">{result.date}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium mb-1">TOTAL AMOUNT</p>
                <p className="font-bold text-slate-900 text-xl">{result.currency} {result.total.toFixed(2)}</p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Line Items</h4>
              <div className="space-y-4">
                {result.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-slate-600">{item.description}</span>
                    <span className="font-semibold text-slate-900">{result.currency} {item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full bg-emerald-500 text-white font-bold py-4 rounded-2xl mt-8 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
              <CheckCircle2 className="w-5 h-5" />
              Approve and File Record
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocScanner;
