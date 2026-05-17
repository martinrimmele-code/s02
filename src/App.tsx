/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beaker, 
  Droplet, 
  Info, 
  Wine, 
  Calculator as CalcIcon,
  RefreshCcw,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [targetSO2, setTargetSO2] = useState<string>('30');
  const [currentSO2, setCurrentSO2] = useState<string>('15');
  const [volumen, setVolumen] = useState<string>('1000');
  const [unit, setUnit] = useState<'L' | 'hL'>('L');

  const calculation = useMemo(() => {
    const target = parseFloat(targetSO2) || 0;
    const current = parseFloat(currentSO2) || 0;
    const vol = parseFloat(volumen) || 0;
    
    // Convert hL to L for calculation
    const volInLiters = unit === 'hL' ? vol * 100 : vol;
    
    if (target <= current) return 0;
    
    // Formula: Gramos de Metabisulfito = (Deseado - Actual) * Volumen / 500
    // Factor 500 comes from: 1g/100L adds 10mg/L SO2 total, 
    // but Metabisulfite is ~50% SO2, so 1g/100L adds 5mg/L Free SO2 approx.
    return ((target - current) * volInLiters) / 500;
  }, [targetSO2, currentSO2, volumen, unit]);

  const reset = () => {
    setTargetSO2('30');
    setCurrentSO2('15');
    setVolumen('1000');
  };

  return (
    <div className="min-h-screen technical-grid flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-4xl flex items-center justify-between mb-8 pb-4 border-b border-[#d1d1cf]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#722f37] rounded-lg flex items-center justify-center text-white shadow-lg">
            <Wine size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#1a1a1a] uppercase">Enology Calc</h1>
            <p className="text-[10px] font-mono uppercase text-[#7a7a78] tracking-widest">Sulfite Correction Module v1.0</p>
          </div>
        </div>
        <button 
          onClick={reset}
          className="p-2 hover:bg-[#e6e6e2] rounded-full transition-colors text-[#7a7a78]"
          title="Reiniciar"
        >
          <RefreshCcw size={18} />
        </button>
      </header>

      <main className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-[#e6e6e2] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Beaker size={80} />
            </div>
            
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#7a7a78] mb-6 flex items-center gap-2">
              <Droplet size={14} className="text-[#722f37]" /> Parámetros de Análisis
            </h2>

            <div className="space-y-4">
              {/* Target SO2 */}
              <div className="group">
                <label className="block text-xs font-mono mb-1.5 text-[#5a5a58] uppercase">SO2 Libre Teórico (mg/L)</label>
                <input 
                  type="number"
                  value={targetSO2}
                  onChange={(e) => setTargetSO2(e.target.value)}
                  className="w-full bg-[#f8f8f6] border border-[#e6e6e2] rounded-lg px-4 py-3 font-mono text-lg focus:ring-2 focus:ring-[#722f37]/20 focus:border-[#722f37] outline-none transition-all"
                  placeholder="Ej: 30"
                />
              </div>

              {/* Lab SO2 */}
              <div className="group">
                <label className="block text-xs font-mono mb-1.5 text-[#5a5a58] uppercase">SO2 Libre Laboratorio (mg/L)</label>
                <input 
                  type="number"
                  value={currentSO2}
                  onChange={(e) => setCurrentSO2(e.target.value)}
                  className="w-full bg-[#f8f8f6] border border-[#e6e6e2] rounded-lg px-4 py-3 font-mono text-lg focus:ring-2 focus:ring-[#722f37]/20 focus:border-[#722f37] outline-none transition-all"
                  placeholder="Ej: 15"
                />
              </div>

              {/* Volume */}
              <div className="group">
                <label className="block text-xs font-mono mb-1.5 text-[#5a5a58] uppercase">Volumen a corregir</label>
                <div className="flex gap-2">
                  <input 
                    type="number"
                    value={volumen}
                    onChange={(e) => setVolumen(e.target.value)}
                    className="flex-1 bg-[#f8f8f6] border border-[#e6e6e2] rounded-lg px-4 py-3 font-mono text-lg focus:ring-2 focus:ring-[#722f37]/20 focus:border-[#722f37] outline-none transition-all"
                    placeholder="Ej: 1000"
                  />
                  <select 
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as 'L' | 'hL')}
                    className="bg-[#f8f8f6] border border-[#e6e6e2] rounded-lg px-3 font-mono text-sm focus:outline-none focus:border-[#722f37]"
                  >
                    <option value="L">L</option>
                    <option value="hL">hL</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* Formula Display */}
          <section className="bg-[#1a1a1a] p-6 rounded-2xl text-white shadow-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#722f37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h2 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7a7a78] mb-4 flex items-center gap-2">
              <Info size={12} /> Algoritmo de Cálculo
            </h2>
            <div className="font-mono text-sm md:text-base leading-relaxed p-4 bg-white/5 rounded-lg border border-white/10">
              <span className="text-[#a1a19e]">Dosis (g) = </span>
              <span className="text-white"> (SO₂ Deseado - SO₂ Actual) × Vol(L) </span>
              <span className="text-[#a1a19e]"> / 500 </span>
            </div>
            <p className="mt-4 text-[10px] text-[#7a7a78] leading-relaxed">
              * El factor 500 considera un rendimiento aproximado del 50% de SO₂ libre para el Metabisulfito de Potasio en condiciones estándar.
            </p>
          </section>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-8 bg-[#722f37] rounded-3xl p-8 text-white shadow-2xl flex flex-col items-center justify-center text-center h-[460px]"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
               <CalcIcon size={400} className="absolute -top-20 -left-20 rotate-12" />
            </div>

            <h3 className="text-sm font-mono uppercase tracking-widest opacity-70 mb-2">Metabisulfito Necesario</h3>
            
            <div className="relative mb-6">
              <motion.div 
                key={calculation}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-7xl font-bold flex items-baseline gap-2 translate-z-0"
              >
                {calculation.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                <span className="text-2xl font-light opacity-60">g</span>
              </motion.div>
            </div>

            <div className="w-full h-px bg-white/20 my-6" />

            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="bg-white/10 rounded-xl p-3 text-left">
                <span className="block text-[10px] uppercase opacity-70 mb-1">Incremento</span>
                <span className="font-mono text-lg">{(parseFloat(targetSO2) - parseFloat(currentSO2)) || 0} mg/L</span>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-left">
                <span className="block text-[10px] uppercase opacity-70 mb-1">Concentración</span>
                <span className="font-mono text-lg">50% <span className="text-[10px] opacity-60">SO₂</span></span>
              </div>
            </div>

            <AnimatePresence>
              {calculation > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-8 p-4 bg-black/20 rounded-2xl flex items-start gap-3 border border-white/10"
                >
                  <AlertTriangle size={20} className="text-[#ffd700] shrink-0 mt-0.5" />
                  <p className="text-[11px] text-left leading-relaxed opacity-90">
                    Añadir el producto diluido previamente en un poco de vino o agua y homogeneizar correctamente mediante un remontado.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      {/* Info Sections */}
      <footer className="w-full max-w-4xl mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="p-5 border border-[#d1d1cf] rounded-2xl bg-[#e6e6e2]/30">
          <h4 className="font-bold text-xs uppercase mb-3 flex items-center gap-2">
            <ArrowRight size={14} className="text-[#722f37]" /> Eficacia del SO₂
          </h4>
          <p className="text-xs text-[#5a5a58] leading-relaxed">
            Recuerde que el pH influye directamente en la fracción de <b>SO₂ Molecular</b> (la forma germicida). A menor pH, mayor es la eficacia del sulfito añadido.
          </p>
        </div>
        <div className="p-5 border border-[#d1d1cf] rounded-2xl bg-[#e6e6e2]/30">
          <h4 className="font-bold text-xs uppercase mb-3 flex items-center gap-2">
            <ArrowRight size={14} className="text-[#722f37]" /> Recomendación
          </h4>
          <p className="text-xs text-[#5a5a58] leading-relaxed">
            Realice un nuevo análisis 24-48 horas después de la adición para verificar que se ha alcanzado el nivel deseado de SO₂ libre.
          </p>
        </div>
      </footer>
    </div>
  );
}
