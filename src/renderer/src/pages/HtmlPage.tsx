import React, { useState, useRef } from 'react'
import {
    Sparkles,
    Globe,
    Code2,
    FileCode,
    X,
    FolderInput,
    Palette,
    Layers,
    LayoutTemplate,
    MonitorCheck,
    Smartphone,
    MousePointer2,
    ShieldCheckIcon
} from 'lucide-react'

// Web Teknolojileri ve Framework Seçenekleri
const techStacks = [
    { id: 'react-tw', label: 'React + Tailwind', icon: <Code2 size={14} /> },
    { id: 'next-tw', label: 'Next.js + TW', icon: <Layers size={14} /> },
    { id: 'pure-html', label: 'Pure HTML/CSS', icon: <FileCode size={14} /> },
    { id: 'vue-tw', label: 'Vue + Tailwind', icon: <Globe size={14} /> },
]

// Sayfa / Bölüm Tipleri
const pageTypes = [
    { id: 'hero', label: 'Hero Section', icon: <LayoutTemplate size={16} /> },
    { id: 'landing', label: 'Landing Page', icon: <MonitorCheck size={16} /> },
    { id: 'dashboard', label: 'Dashboard UI', icon: <Layers size={16} /> },
    { id: 'auth', label: 'Auth / Login', icon: <ShieldCheckIcon size={16} /> },
    { id: 'pricing', label: 'Pricing Table', icon: <MousePointer2 size={16} /> },
]

export const HtmlPage = () => {
    const [stack, setStack] = useState('react-tw')
    const [selectedType, setSelectedType] = useState('hero')
    const [prompt, setPrompt] = useState('')
    const [primaryColor, setPrimaryColor] = useState('#3b82f6') // Default Blue
    const [secondaryColor, setSecondaryColor] = useState('#1e1b4b') // Default Indigo
    const [injectedContext, setInjectedContext] = useState<any>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in zoom-in duration-500 pb-16">

            {/* --- TOP PANEL: Stack & Colors --- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-[#161616] p-4 rounded-[2rem] border border-zinc-800/50 shadow-2xl">

                {/* Tech Stack Selection */}
                <div className="lg:col-span-7 flex items-center gap-4">
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] shrink-0 ml-2">Stack:</span>
                    <div className="flex bg-black/40 p-1 rounded-[1.5rem] border border-zinc-800 w-full overflow-x-auto scrollbar-hide">
                        {techStacks.map((s) => (
                            <button
                                key={s.id}
                                onClick={() => setStack(s.id)}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-[10px] font-bold transition-all whitespace-nowrap ${stack === s.id ? 'bg-zinc-100 text-black shadow-lg' : 'text-zinc-500 hover:text-zinc-300'
                                    }`}
                            >
                                {s.icon} {s.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Color Palette */}
                <div className="lg:col-span-5 flex items-center gap-3 justify-end border-l border-zinc-800/50 pl-6">
                    <div className="flex items-center gap-4 bg-black/20 px-4 py-2 rounded-2xl border border-zinc-800">
                        <div className="flex flex-col">
                            <span className="text-[8px] font-black text-zinc-600 uppercase">Primary</span>
                            <div className="flex items-center gap-2">
                                <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-4 h-4 rounded-sm bg-transparent border-none cursor-pointer" />
                                <span className="text-[10px] font-mono text-zinc-400 uppercase">{primaryColor}</span>
                            </div>
                        </div>
                        <div className="w-[1px] h-8 bg-zinc-800" />
                        <div className="flex flex-col">
                            <span className="text-[8px] font-black text-zinc-600 uppercase">Secondary</span>
                            <div className="flex items-center gap-2">
                                <input type="color" value={secondaryColor} onChange={(e) => setSecondaryColor(e.target.value)} className="w-4 h-4 rounded-sm bg-transparent border-none cursor-pointer" />
                                <span className="text-[10px] font-mono text-zinc-400 uppercase">{secondaryColor}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MIDDLE PANEL: Page Types (Large Buttons) --- */}
            <div className="flex bg-zinc-900/20 p-1.5 rounded-[2.2rem] border border-zinc-800/50 overflow-x-auto scrollbar-hide gap-2">
                {pageTypes.map((type) => (
                    <button
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`flex items-center gap-3 px-8 py-4 rounded-[1.8rem] transition-all shrink-0 border-2 ${selectedType === type.id
                            ? 'bg-zinc-100 border-zinc-100 text-black shadow-xl scale-[1.02]'
                            : 'bg-transparent border-transparent text-zinc-500 hover:bg-zinc-800/40 hover:text-zinc-300'
                            }`}
                    >
                        <span className={selectedType === type.id ? 'text-blue-600' : 'text-zinc-600'}>{type.icon}</span>
                        <span className="text-[11px] font-black uppercase tracking-widest">{type.label}</span>
                    </button>
                ))}
            </div>

            {/* --- BOTTOM PANEL: Prompt & Context --- */}
            <div className="space-y-4">
                {/* Compact Context Injector */}
                <div
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center justify-center gap-3 py-4 border-2 border-dashed border-zinc-800/60 rounded-[2rem] hover:bg-zinc-900/30 cursor-pointer transition-all group"
                >
                    <input type="file" ref={fileInputRef} onChange={(e) => setInjectedContext({ name: e.target.files?.[0].name })} className="hidden" />
                    {injectedContext ? (
                        <div className="flex items-center gap-3 text-blue-500 font-bold text-xs animate-pulse">
                            <FileCode size={16} /> {injectedContext.name} <X size={14} onClick={(e) => { e.stopPropagation(); setInjectedContext(null); }} className="text-zinc-600 hover:text-red-500" />
                        </div>
                    ) : (
                        <>
                            <FolderInput size={18} className="text-zinc-700 group-hover:text-blue-500 transition-colors" />
                            <span className="text-[11px] text-zinc-600 font-black uppercase tracking-widest group-hover:text-zinc-400">Proje Bağlamını Enjekte Et</span>
                        </>
                    )}
                </div>

                {/* Prompt Area */}
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-100 transition duration-1000"></div>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="relative w-full h-56 bg-[#0d0d0d]/80 border-2 border-zinc-800/40 rounded-[2.5rem] p-10 pt-16 outline-none font-mono text-[13px] text-zinc-300 placeholder:text-zinc-800 resize-none transition-all"
                        placeholder={`${stack} kullanarak, ${primaryColor} ağırlıklı, modern ve minimalist bir ${selectedType} tasarla...`}
                    />

                    <button
                        className="absolute bottom-6 right-8 group bg-white hover:bg-blue-600 hover:text-white text-black font-black py-4 px-12 rounded-2xl transition-all active:scale-95 shadow-2xl flex items-center gap-3"
                        onClick={() => console.log("AI Web Build Starting...", { stack, selectedType, prompt, colors: { primaryColor, secondaryColor }, context: injectedContext })}
                    >
                        <span className="text-[11px] tracking-[0.3em]">SAYFAYI OLUŞTUR</span>
                        <Sparkles size={18} className="group-hover:animate-spin" />
                    </button>

                    <div className="absolute top-6 left-10 flex items-center gap-2 text-[9px] font-black text-zinc-700 uppercase tracking-[0.4em] pointer-events-none">
                        <Palette size={12} /> Design Specs Active
                    </div>
                </div>
            </div>
        </div>
    )
}

// Yardımcı İkon (ShieldCheck eklendi)
const ShieldCheck = ({ size, className }: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></svg>
)

export default HtmlPage