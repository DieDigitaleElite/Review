/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  MessageSquare, 
  Copy, 
  Check, 
  Sparkles, 
  Star, 
  Languages, 
  Zap,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Initialize Gemini API
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

type Tone = 'professional' | 'warm' | 'short';

interface GeneratedResponse {
  tone: Tone;
  text: string;
}

export default function App() {
  const [reviewText, setReviewText] = useState('');
  const [responses, setResponses] = useState<GeneratedResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateResponses = async () => {
    if (!reviewText.trim()) return;

    setIsLoading(true);
    setError(null);
    setResponses([]);

    try {
      const prompt = `
        Du bist ein Experte für Kundenservice und lokales SEO. 
        Hier ist eine Kundenbewertung für ein lokales Geschäft:
        "${reviewText}"

        Erstelle drei verschiedene Antwortmöglichkeiten in deutscher Sprache:
        1. "professional": Sachlich, höflich, professionell.
        2. "warm": Herzlich, persönlich, dankbar.
        3. "short": Kurz, knackig, auf den Punkt.

        WICHTIG: 
        - Wenn die Bewertung negativ ist, sei deeskalierend und lösungsorientiert.
        - Wenn die Bewertung positiv ist, sei enthusiastisch.
        - Nutze Keywords, die für lokales SEO relevant sein könnten (z.B. "Restaurant", "Service", "Qualität").
        - Gib NUR ein JSON-Array zurück mit Objekten, die die Felder "tone" (professional, warm, short) und "text" (die Antwort) enthalten.
      `;

      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
        }
      });

      const result = JSON.parse(response.text || '[]');
      setResponses(result);
    } catch (err) {
      console.error(err);
      setError('Fehler bei der Generierung. Bitte versuche es erneut.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#1a1a1a] font-sans selection:bg-emerald-100">
      {/* Header / Navigation */}
      <nav className="border-b border-black/5 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <MessageSquare className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">ReviewReflex<span className="text-emerald-600">AI</span></span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
            <button className="bg-black text-white px-4 py-2 rounded-full hover:bg-emerald-700 transition-all">
              Kostenlos nutzen
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-20">
        {/* Hero Section */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-4 sm:mb-6"
          >
            <Sparkles className="w-3 h-3" />
            Micro-SaaS für lokale Helden
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-6xl font-extrabold tracking-tight mb-4 sm:mb-6 leading-[1.15] sm:leading-[1.1]"
          >
            Antworte auf Google-Bewertungen <br className="hidden sm:block" />
            <span className="text-emerald-600 font-black">in Sekunden.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
          >
            ReviewReflex nutzt KI, um perfekte, SEO-optimierte Antworten auf deine Kundenbewertungen zu schreiben. Steigere dein Ranking und gewinne Vertrauen.
          </motion.p>
        </div>

        {/* Tool Interface */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl shadow-emerald-900/5 border border-black/5 overflow-hidden mb-16 sm:mb-24"
        >
          <div className="p-5 sm:p-10">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <Star className="text-emerald-600 w-4 h-4 sm:w-5 sm:h-5 fill-emerald-600" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold">Bewertung einfügen</h2>
            </div>

            <div className="relative mb-5 sm:mb-6">
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Kopiere eine Google-Bewertung hier hinein..."
                className="w-full h-32 sm:h-40 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none resize-none text-base sm:text-lg"
              />
              <button
                onClick={generateResponses}
                disabled={isLoading || !reviewText.trim()}
                className="w-full sm:w-auto sm:absolute sm:bottom-4 sm:right-4 mt-3 sm:mt-0 bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-600/20"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Zap className="w-5 h-5 fill-white" />
                )}
                Antworten generieren
              </button>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl mb-6 text-sm font-medium">
                {error}
              </div>
            )}

            {/* Results */}
            <AnimatePresence>
              {responses.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10"
                >
                  {responses.map((resp, idx) => (
                    <div key={idx} className="flex flex-col h-full">
                      <div className="flex items-center justify-between mb-3 px-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                          {resp.tone === 'professional' ? '💼 Professionell' : 
                           resp.tone === 'warm' ? '❤️ Herzlich' : '⚡ Kurz'}
                        </span>
                      </div>
                      <div className="flex-1 p-6 rounded-2xl bg-emerald-50/50 border border-emerald-100 relative group">
                        <p className="text-gray-700 leading-relaxed mb-12 italic">
                          "{resp.text}"
                        </p>
                        <button
                          onClick={() => copyToClipboard(resp.text, idx)}
                          className="absolute bottom-4 right-4 p-3 bg-white rounded-xl border border-emerald-100 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm flex items-center gap-2 text-sm font-bold"
                        >
                          {copiedIndex === idx ? (
                            <>
                              <Check className="w-4 h-4" />
                              Kopiert!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Kopieren
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Features / Why Section */}
        <div id="features" className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 mb-16 sm:mb-24">
          <div className="space-y-3 sm:space-y-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center">
              <TrendingUp className="text-emerald-600 w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold">SEO-Boost</h3>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Google bevorzugt Unternehmen, die aktiv reagieren. Steige in den Suchergebnissen nach oben.
            </p>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center">
              <Clock className="text-emerald-600 w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold">Zeitersparnis</h3>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Verwandle Stunden mühsamer Schreibarbeit in Sekunden. Konzentriere dich auf dein Geschäft.
            </p>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center">
              <ShieldCheck className="text-emerald-600 w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold">Deeskalation</h3>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Unsere KI erkennt negative Stimmung und schlägt sofort professionelle Antworten vor.
            </p>
          </div>
        </div>

        {/* CTA Section (Replacing Pricing) */}
        <div className="bg-emerald-600 rounded-3xl sm:rounded-[3rem] p-8 sm:p-20 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white blur-[120px] rounded-full" />
             <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white blur-[120px] rounded-full" />
          </div>
          
          <h2 className="text-2xl sm:text-5xl font-bold mb-4 sm:mb-6 relative z-10">100% Kostenlos für lokale Helden</h2>
          <p className="text-emerald-50 mb-8 sm:mb-12 max-w-xl mx-auto relative z-10 text-base sm:text-lg">
            Wir unterstützen lokale Unternehmen dabei, online sichtbarer zu werden. Nutze ReviewReflex AI völlig kostenlos.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-full sm:w-auto bg-white text-emerald-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl shadow-black/10 relative z-10"
          >
            Jetzt starten
          </button>
        </div>
      </main>
    </div>
  );
}
