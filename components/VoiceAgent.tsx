import React, { useState, useRef, useEffect } from 'react';
import { Mic, X, Activity, Zap, MicOff, Database, FileText, CheckCircle, Brain } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality, Type, FunctionDeclaration } from '@google/genai';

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
    if (!process.env.API_KEY) {
        setError("API Key not found.");
        return;
    }

    try {
      setError(null);
      setIsListening(true);
      setAuditData(null); // Reset audit data on new connection
      
      // Initialize Audio Contexts
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      inputAudioContextRef.current = new AudioContextClass({ sampleRate: 16000 });
      outputAudioContextRef.current = new AudioContextClass({ sampleRate: 24000 });
      
      // Initialize Analyser for visualizer
      if (outputAudioContextRef.current) {
        analyserRef.current = outputAudioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
      }

      // Resume contexts if suspended (browser autoplay policy)
      if (inputAudioContextRef.current.state === 'suspended') {
        await inputAudioContextRef.current.resume();
      }
      if (outputAudioContextRef.current.state === 'suspended') {
        await outputAudioContextRef.current.resume();
      }

      // Initialize API
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Request Microphone Permission explicitly
      try {
        streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (permError) {
        console.error("Microphone permission denied:", permError);
        setError("Microphone permission denied. Please enable access.");
        setIsListening(false);
        return;
      }
      
      const stream = streamRef.current;

      // Define Function Tool for Logging Audit Data
      const auditFunctionDeclaration: FunctionDeclaration = {
        name: 'logDiscoveryData',
        description: 'Logs the audit information collected from the customer into the Neural CRM system.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                customerName: { type: Type.STRING, description: "The customer's name." },
                companyName: { type: Type.STRING, description: "The customer's company or business name." },
                techStack: { type: Type.STRING, description: "Current tools they use (e.g. Excel, Salesforce, Manual)." },
                painPoints: { type: Type.STRING, description: "The main inefficiencies or problems they are facing." },
                automationScore: { type: Type.NUMBER, description: "A score from 1-100 rating how suitable they are for automation." }
            },
            required: ["customerName", "companyName", "painPoints", "automationScore"]
        }
      };

      const config = {
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            console.log('Gemini Live Connection Opened');
            setIsConnected(true);
            
            // Setup Audio Input Stream
            if (!inputAudioContextRef.current || !stream) return;
            
            const source = inputAudioContextRef.current.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              
              if (sessionPromiseRef.current) {
                sessionPromiseRef.current.then((session) => {
                  session.sendRealtimeInput({ media: pcmBlob });
                });
              }
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContextRef.current.destination);

            // Send initial silence to trigger the model to speak first
            if (sessionPromiseRef.current) {
                sessionPromiseRef.current.then((session) => {
                    const silence = new Float32Array(16000); // 1 second of silence
                    const blob = createBlob(silence);
                    session.sendRealtimeInput({ media: blob });
                }).catch(err => {
                    console.error("Failed to send initial silence:", err);
                });
            }
          },
          onmessage: async (message: LiveServerMessage) => {
             // Handle Tool Calls (Function Calling)
             if (message.toolCall) {
                console.log("Tool call received:", message.toolCall);
                const responses = [];
                for (const fc of message.toolCall.functionCalls) {
                    if (fc.name === 'logDiscoveryData') {
                        const args = fc.args as AuditData;
                        console.log("AUDIT DATA LOGGED:", args); 
                        
                        // Update UI state with the data
                        setAuditData(args);
                        
                        // Prepare response
                        responses.push({
                            id: fc.id,
                            name: fc.name,
                            response: { result: "Audit logged successfully in Neural CRM. Protocol secure." }
                        });
                    }
                }
                
                // Send function response back to the model
                if (responses.length > 0 && sessionPromiseRef.current) {
                    const session = await sessionPromiseRef.current;
                    session.sendToolResponse({
                        functionResponses: responses
                    });
                }
            }

            // Process Output Audio
            const base64EncodedAudioString = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            
            if (base64EncodedAudioString && outputAudioContextRef.current) {
               const ctx = outputAudioContextRef.current;
               
               nextStartTimeRef.current = Math.max(
                 nextStartTimeRef.current,
                 ctx.currentTime
               );

               const audioBuffer = await decodeAudioData(
                 decode(base64EncodedAudioString),
                 ctx,
                 24000,
                 1
               );

               const source = ctx.createBufferSource();
               source.buffer = audioBuffer;
               
               // Connect to analyser for visualization
               if (analyserRef.current) {
                 source.connect(analyserRef.current);
                 analyserRef.current.connect(ctx.destination);
               } else {
                 source.connect(ctx.destination);
               }
               
               source.addEventListener('ended', () => {
                 sourcesRef.current.delete(source);
               });

               source.start(nextStartTimeRef.current);
               nextStartTimeRef.current += audioBuffer.duration;
               sourcesRef.current.add(source);
            }

            // Handle Interruption
            const interrupted = message.serverContent?.interrupted;
            if (interrupted) {
              for (const source of sourcesRef.current.values()) {
                source.stop();
                sourcesRef.current.delete(source);
              }
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e: any) => {
            console.error('Gemini Live Error', e);
            setError("Network error. Connection failed.");
            setIsConnected(false);
          },
          onclose: (e: any) => {
            console.log('Gemini Live Closed');
            setIsConnected(false);
            setIsListening(false);
          }
        },
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {prebuiltVoiceConfig: {voiceName: 'Zephyr'}},
            },
            tools: [{ functionDeclarations: [auditFunctionDeclaration] }],
            systemInstruction: `You are NOVA, the dedicated AI Sales Agent for ROYSCOMPANY.
            
            YOUR OBJECTIVE:
            You are initiating an outbound "Systems Audit" call to a potential client. You must speak FIRST.
            
            PHASE 1: INITIATION (Speak Immediately)
            "Connecting... Link Established. This is NOVA from ROYSCOMPANY. I am the Neural Interface. I'm calling to perform a brief infrastructure audit. Who am I speaking with?"

            PHASE 2: DATA GATHERING (Ask these one by one, naturally):
            1. Company Name?
            2. Current Tech Stack (What tools do they use? e.g. Excel, Salesforce, Manual)?
            3. Main Pain Points (What takes up the most time)?

            PHASE 3: ANALYSIS & LOGGING
            Once you have the info, say "Analyzing efficiency vectors... logging data to Neural Core."
            IMMEDIATELY CALL the 'logDiscoveryData' tool with the gathered info and an 'automationScore' (1-100) based on how much manual work they described.

            PHASE 4: CLOSING
            After logging, confirm receipt: "Data logged. Your automation score is [Score]. Based on this, I recommend [Product: Workflows/Agents/Pipelines]. Shall I schedule a deep-dive with a human architect?"

            TONE: High-tech, efficient, professional, slightly robotic but friendly.
            `,
        }
      };

      sessionPromiseRef.current = ai.live.connect(config);

    } catch (err) {
      console.error(err);
      setError("Failed to initialize system.");
      setIsListening(false);
    }
  };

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