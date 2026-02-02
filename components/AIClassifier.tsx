
import React, { useState, useRef } from 'react';
import { Camera, RefreshCw, Upload, CheckCircle2, ShieldAlert, Recycle, Sprout, FileSearch } from 'lucide-react';
import { classifyWaste } from '../services/geminiService';
import { ClassificationResult, WasteCategory } from '../types';

const AIClassifier: React.FC = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
        setError(null);
      }
    } catch (err) {
      setError("Unable to access camera. Please check permissions.");
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stopCamera();
        setResult(null);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const handleClassify = async () => {
    if (!capturedImage) return;
    setIsLoading(true);
    setError(null);
    try {
      const classification = await classifyWaste(capturedImage);
      setResult(classification);
    } catch (err) {
      setError("Classification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setCapturedImage(null);
    setResult(null);
    setError(null);
    setIsCameraActive(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getCategoryIcon = (category: WasteCategory) => {
    switch (category) {
      case WasteCategory.ORGANIC: return <Sprout className="text-emerald-500" />;
      case WasteCategory.RECYCLABLE: return <Recycle className="text-blue-500" />;
      case WasteCategory.HAZARDOUS: return <ShieldAlert className="text-rose-500" />;
      default: return <CheckCircle2 className="text-slate-500" />;
    }
  };

  const getCategoryColor = (category: WasteCategory) => {
    switch (category) {
      case WasteCategory.ORGANIC: return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case WasteCategory.RECYCLABLE: return 'bg-blue-50 text-blue-700 border-blue-200';
      case WasteCategory.HAZARDOUS: return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 px-2 sm:px-0">
      <header className="text-center mb-4 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">AI Waste Segregation</h2>
        <p className="text-slate-500 mt-2 text-sm sm:text-base">Identity and categorize waste using live camera or image files.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Interaction Pane */}
        <div className="lg:col-span-5 space-y-4">
          <div className="aspect-video lg:aspect-square bg-slate-900 rounded-3xl overflow-hidden relative shadow-inner border border-slate-200 flex items-center justify-center">
            {isCameraActive ? (
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            ) : capturedImage ? (
              <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4 border border-slate-700">
                  <Camera size={32} className="opacity-50" />
                </div>
                <p className="text-sm font-semibold text-slate-300">No Image Selected</p>
                <p className="text-xs text-slate-500 mt-1">Start camera or upload a file to begin</p>
              </div>
            )}
            
            {isLoading && (
              <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md flex flex-col items-center justify-center text-white z-10">
                <div className="relative">
                  <RefreshCw size={48} className="animate-spin text-emerald-400" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                  </div>
                </div>
                <p className="font-bold mt-6 tracking-wide text-lg">AI ANALYZING...</p>
                <p className="text-xs text-slate-400 mt-1">Classifying material & advice</p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {!isCameraActive && !capturedImage && (
              <>
                <button 
                  onClick={startCamera}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 text-sm"
                >
                  <Camera size={18} /> Open Camera
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 bg-white border-2 border-slate-200 hover:border-emerald-500 hover:text-emerald-600 text-slate-600 font-bold py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Upload size={18} /> Upload Image
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                  accept="image/*" 
                />
              </>
            )}
            {isCameraActive && (
              <button 
                onClick={captureImage}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2"
              >
                Capture Photo
              </button>
            )}
            {capturedImage && !isLoading && !result && (
              <button 
                onClick={handleClassify}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
              >
                <FileSearch size={18} /> Analyze Waste
              </button>
            )}
            {(capturedImage || result) && !isLoading && (
              <button 
                onClick={reset}
                className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-2xl transition-all"
              >
                Reset
              </button>
            )}
          </div>
          {error && <p className="text-rose-500 text-xs font-bold text-center bg-rose-50 py-2 rounded-lg border border-rose-100">{error}</p>}
        </div>

        {/* Results Pane */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden min-h-full flex flex-col">
            {!result ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-2 border border-slate-100 shadow-inner">
                  <CheckCircle2 size={40} className="text-slate-200" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Analysis Pending</h3>
                <p className="text-slate-500 max-w-xs text-sm">Once you capture or upload an image, our AI will provide classification and disposal guidance here.</p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                {/* Header with image context */}
                <div className="flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-8 bg-slate-50 border-b border-slate-100">
                   <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-4 border-white shadow-lg shrink-0">
                      <img src={capturedImage!} alt="Classified item" className="w-full h-full object-cover" />
                   </div>
                   <div className="text-center sm:text-left">
                      <div className={`inline-flex px-3 py-1 rounded-full text-[10px] font-black tracking-widest border mb-3 uppercase ${getCategoryColor(result.category)}`}>
                        {result.category}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">{result.material}</h3>
                      <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">{(result.confidence * 100).toFixed(1)}% AI Confidence</p>
                      </div>
                   </div>
                </div>

                <div className="p-6 sm:p-8 space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                      <p className="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-widest">Category</p>
                      <div className="flex items-center gap-3">
                         <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                           {getCategoryIcon(result.category)}
                         </div>
                         <span className="font-bold text-slate-800">{result.category}</span>
                      </div>
                    </div>
                    <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                      <p className="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-widest">Environmental Priority</p>
                      <div className="flex items-center gap-3">
                         <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                           <ShieldAlert size={20} />
                         </div>
                         <span className="font-bold text-slate-800">High Impact</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-100/50">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-1.5 bg-emerald-600 rounded-lg text-white">
                        <CheckCircle2 size={16} />
                      </div>
                      <h4 className="font-black text-emerald-900 uppercase tracking-wider text-xs">How to Dispose</h4>
                    </div>
                    <p className="text-emerald-800 text-sm leading-relaxed font-medium">
                      {result.advice}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/30 border border-blue-100/50">
                    <div className="bg-blue-600 p-3 rounded-xl text-white shrink-0">
                      <Recycle size={20} />
                    </div>
                    <div>
                      <h5 className="text-xs font-black text-blue-900 uppercase tracking-widest">Sustainability Fact</h5>
                      <p className="text-xs text-blue-700 mt-1">Correct classification prevents groundwater contamination and reduces landfill growth by 30%.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default AIClassifier;
