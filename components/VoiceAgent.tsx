import React, { useState, useRef, useEffect } from 'react';
import { Mic, X, Activity, Zap, MicOff, Database, FileText, CheckCircle, Brain } from 'lucide-react';

interface Blob {
  data: string;
  mimeType: string;
}

interface AuditData {
  customerName?: string;
  companyName?: string;
  techStack?: string;
  painPoints?: string;
  automationScore?: number;
}

const VoiceAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [volume, setVolume] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [auditData, setAuditData] = useState<AuditData | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Audio Processing Helpers
  const createBlob = (data: Float32Array): Blob => {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
        // Clamp and scale to 16-bit PCM
        const s = Math.max(-1, Math.min(1, data[i]));
        int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    
    let binary = '';
    const bytes = new Uint8Array(int16.buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const b64 = btoa(binary);

    return {
      data: b64,
      mimeType: 'audio/pcm;rate=16000',
    };
  };

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const decodeAudioData = async (
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
  ): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const connectToGemini = async () => {
    setIsListening(false)
    setIsConnected(false)
    setError(
      'The live voice agent is not configured for browser use. Please request a human consultation while a secure server-side relay is implemented.'
    )
  }

  const disconnect = () => {
    if (sessionPromiseRef.current) {
      sessionPromiseRef.current.then(session => session.close()).catch(e => console.error(e));
    }
    
    // Stop all media tracks
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    
    // Close audio contexts
    inputAudioContextRef.current?.close();
    outputAudioContextRef.current?.close();
    
    setIsConnected(false);
    setIsListening(false);
    setIsOpen(false);
    setError(null);
    setAuditData(null); // Clear audit data on disconnect
  };

  // Visualizer Animation Loop
  useEffect(() => {
    if (!isConnected || !analyserRef.current) return;

    let animationFrameId: number;
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);

    const animate = () => {
      if (!analyserRef.current) return;
      analyserRef.current.getByteFrequencyData(dataArray);
      
      // Calculate average volume
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      setVolume(average);
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isConnected]);

  return (
    <>
      {/* Floating Trigger Button */}
      <button 
        onClick={() => {
          setIsOpen(true);
          connectToGemini();
        }}
        className={`fixed bottom-8 right-8 z-50 p-4 border border-quantum/50 rounded-full backdrop-blur-md transition-all duration-300 group hover:border-quantum hover:shadow-[0_0_30px_rgba(0,255,157,0.3)] ${isOpen ? 'scale-0' : 'scale-100'}`}
      >
        <div className="absolute inset-0 bg-black/80 rounded-full -z-10"></div>
        <Mic className="w-6 h-6 text-quantum animate-pulse" />
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
      </button>

      {/* Full Screen Interface */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center animate-in fade-in duration-300">
            {/* Close Button */}
            <button 
                onClick={disconnect}
                className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"
            >
                <X className="w-8 h-8" />
            </button>

            {/* Status Indicator */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-quantum animate-pulse' : 'bg-red-500'}`}></div>
                <span className="font-code text-xs tracking-[0.3em] text-gray-400">
                    {isConnected ? 'NEURAL LINK ACTIVE' : 'ESTABLISHING UPLINK...'}
                </span>
            </div>
            
            {/* Error Message */}
            {error && (
                <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-red-500/20 border border-red-500 text-red-500 px-4 py-2 rounded font-code text-xs">
                    {error}
                </div>
            )}

            <div className="flex flex-col md:flex-row items-center gap-12 w-full max-w-6xl px-8 justify-center">
                
                {/* LEFT: Central Visualizer (The Agent) */}
                <div className="flex flex-col items-center">
                    <div className="relative flex items-center justify-center w-64 h-64 mb-8">
                        {/* Core */}
                        <div className="w-32 h-32 rounded-full bg-black border border-quantum/20 flex items-center justify-center relative z-10 transition-all duration-300"
                            style={{ boxShadow: isListening ? '0 0 30px rgba(0, 255, 157, 0.2)' : 'none' }}
                        >
                            {isConnected ? (
                                <Activity className={`w-12 h-12 text-quantum transition-all duration-100 ${volume > 10 ? 'opacity-100' : 'opacity-50'}`} />
                            ) : (
                                <MicOff className="w-12 h-12 text-gray-600" />
                            )}
                        </div>
                        
                        {/* Reactive Rings */}
                        {isConnected && (
                            <>
                                <div 
                                    className="absolute inset-0 border border-quantum/30 rounded-full transition-all duration-75"
                                    style={{ transform: `scale(${1 + (volume / 100)})`, opacity: 0.5 }}
                                ></div>
                                <div 
                                    className="absolute inset-0 border border-neon/20 rounded-full transition-all duration-100 delay-75"
                                    style={{ transform: `scale(${1 + (volume / 80)})`, opacity: 0.3 }}
                                ></div>
                                <div 
                                    className="absolute inset-0 border border-psych/20 rounded-full transition-all duration-150 delay-100"
                                    style={{ transform: `scale(${1 + (volume / 60)})`, opacity: 0.2 }}
                                ></div>
                            </>
                        )}
                    </div>

                    <div className="text-center max-w-md">
                        <h3 className="font-orbitron text-2xl text-white mb-2">NOVA SALES AGENT</h3>
                        <p className="font-rajdhani text-gray-400">
                            {isConnected 
                                ? "Audit in progress... Speak naturally." 
                                : "Initializing secure audio channel..."}
                        </p>
                    </div>
                </div>

                {/* RIGHT: Live CRM Log (The Data) */}
                {isConnected && (
                    <div className={`w-full max-w-md bg-black/50 border border-white/10 rounded-lg p-6 backdrop-blur-md transition-all duration-500 ${auditData ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                        <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                            <Database className="w-4 h-4 text-quantum animate-pulse" />
                            <h4 className="font-code text-xs tracking-widest text-white">NEURAL CRM LOG</h4>
                        </div>
                        
                        {auditData ? (
                            <div className="space-y-6 font-rajdhani">
                                <div className="group">
                                    <label className="text-[10px] text-gray-500 font-code block mb-1">SUBJECT IDENTITY</label>
                                    <div className="text-xl text-white flex items-center gap-2">
                                        {auditData.customerName || 'Unknown'} 
                                        <CheckCircle className="w-4 h-4 text-quantum" />
                                    </div>
                                    <div className="text-sm text-gray-400">{auditData.companyName || 'Unknown Entity'}</div>
                                </div>
                                
                                <div className="group">
                                    <label className="text-[10px] text-gray-500 font-code block mb-1">TECH STACK</label>
                                    <div className="text-sm text-white bg-white/5 p-2 rounded border border-white/5">
                                        {auditData.techStack || 'Analyzing...'}
                                    </div>
                                </div>

                                <div className="group">
                                    <label className="text-[10px] text-gray-500 font-code block mb-1">DETECTED INEFFICIENCIES</label>
                                    <div className="text-sm text-neon flex items-start gap-2">
                                        <FileText className="w-4 h-4 mt-0.5 shrink-0" />
                                        {auditData.painPoints || 'Scanning for bottlenecks...'}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-white/10">
                                    <div className="flex justify-between items-end">
                                        <label className="text-[10px] text-gray-500 font-code block mb-1">AUTOMATION SCORE</label>
                                        <span className="text-3xl font-orbitron text-quantum">{auditData.automationScore || 0}%</span>
                                    </div>
                                    <div className="w-full h-1 bg-gray-800 mt-2 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-quantum transition-all duration-1000" 
                                            style={{ width: `${auditData.automationScore || 0}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="h-64 flex flex-col items-center justify-center text-gray-600 gap-4">
                                <Brain className="w-8 h-8 animate-pulse" />
                                <span className="font-code text-xs text-center">LISTENING FOR DATA POINTS...</span>
                            </div>
                        )}
                    </div>
                )}
            </div>

             <div className="absolute bottom-12 flex gap-4">
                 <div className="flex flex-col items-center">
                    <Zap className="w-4 h-4 text-gray-600 mb-1" />
                    <span className="font-code text-[10px] text-gray-600">LATENCY: 42ms</span>
                 </div>
             </div>
        </div>
      )}
    </>
  );
};

export default VoiceAgent;