import React, { useState, useRef } from 'react'
import { Sparkles, Layout, Monitor, Smartphone, Layers, FolderInput, X, FileCode, Palette } from 'lucide-react'

const platforms = ['Flutter', 'Compose', 'React Native', 'SwiftUI']
const componentTypes = [
    { id: 'card', label: 'Card', icon: <Layers size={18} /> },
    { id: 'modal', label: 'Modal / Dialog', icon: <Monitor size={18} /> },
    { id: 'button', label: 'Custom Button', icon: <Smartphone size={18} /> },
    { id: 'list', label: 'List Item', icon: <Layout size={18} /> },
    { id: 'form', label: 'Form Group', icon: <Layers size={18} /> },
]

export const ComponentPage = () => {
    const [platform, setPlatform] = useState('Flutter')
    const [selectedType, setSelectedType] = useState('card')
    const [prompt, setPrompt] = useState('')
    const [injectedContext, setInjectedContext] = useState<any>(null)
    const [isDragging, setIsDragging] = useState(false)

    // --- YENİ: Renk Durumları ---
    const [primaryColor, setPrimaryColor] = useState('#ef4444') // Varsayılan Kırmızı
    const [secondaryColor, setSecondaryColor] = useState('#18181b') // Varsayılan Koyu

    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleContextSelection = (files: FileList | null) => {
        if (files && files.length > 0) {
            setInjectedContext({
                name: files[0].name,
                path: (files[0] as any).path || 'Yerel Dosya/Klasör'
            })
        }
    }

    return (
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-10 animate-in fade-in duration-500 pb-20 pt-6">

            {/* 1. Context Injector (Sadeleştirilmiş) */}
            <section className="w-full max-w-2xl">
                {!injectedContext ? (
                    <div
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleContextSelection(e.dataTransfer.files); }}
                        onClick={() => fileInputRef.current?.click()}
                        className={`cursor-pointer border-2 border-dashed rounded-2xl p-6 transition-all ${isDragging ? 'border-red-500 bg-red-500/5' : 'border-zinc-800 bg-zinc-900/20 hover:border-zinc-700'
                            }`}
                    >
                        <input type="file" ref={fileInputRef} onChange={(e) => handleContextSelection(e.target.files)} className="hidden" />
                        <div className="flex items-center justify-center space-x-3 text-zinc-500">
                            <FolderInput size={20} />
                            <span className="text-sm font-medium">Proje klasörünü sürükle veya tıkla</span>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-between bg-zinc-800/40 border border-zinc-700/50 rounded-2xl p-4 px-6">
                        <div className="flex items-center space-x-4">
                            <FileCode size={20} className="text-red-500" />
                            <div>
                                <p className="text-zinc-200 font-bold text-xs">{injectedContext.name}</p>
                                <p className="text-zinc-600 text-[10px]">{injectedContext.path}</p>
                            </div>
                        </div>
                        <button onClick={() => setInjectedContext(null)} className="text-zinc-500 hover:text-white"><X size={16} /></button>
                    </div>
                )}
            </section>

            {/* 2. Platform & Renk Seçimi Grubu */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-start">

                {/* Platform Seçimi */}
                <section className="space-y-4">
                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <Smartphone size={14} /> 1. Hedef Platform
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                        {platforms.map((p) => (
                            <button
                                key={p}
                                onClick={() => setPlatform(p)}
                                className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-all ${platform === p ? 'bg-zinc-100 border-zinc-100 text-black' : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-700'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </section>

                {/* --- YENİ: Renk Seçici (Color Picker) Section --- */}
                <section className="space-y-4">
                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <Palette size={14} /> 2. Tema Renkleri
                    </p>
                    <div className="flex gap-4">
                        {/* Primary Color */}
                        <div className="flex-1 bg-zinc-900/50 p-3 rounded-2xl border border-zinc-800 flex items-center justify-between group">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 uppercase">Primary</span>
                                <span className="text-xs font-mono text-zinc-300 uppercase">{primaryColor}</span>
                            </div>
                            <input
                                type="color"
                                value={primaryColor}
                                onChange={(e) => setPrimaryColor(e.target.value)}
                                className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none overflow-hidden [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-none"
                            />
                        </div>

                        {/* Secondary Color */}
                        <div className="flex-1 bg-zinc-900/50 p-3 rounded-2xl border border-zinc-800 flex items-center justify-between group">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 uppercase">Secondary</span>
                                <span className="text-xs font-mono text-zinc-300 uppercase">{secondaryColor}</span>
                            </div>
                            <input
                                type="color"
                                value={secondaryColor}
                                onChange={(e) => setSecondaryColor(e.target.value)}
                                className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none overflow-hidden [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-none"
                            />
                        </div>
                    </div>
                </section>
            </div>

            {/* 3. Bileşen Tipi */}
            <section className="w-full space-y-4">
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest text-center">3. Bileşen Tipi</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {componentTypes.map((type) => (
                        <button
                            key={type.id}
                            onClick={() => setSelectedType(type.id)}
                            className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${selectedType === type.id
                                ? 'bg-zinc-800 border-red-500 text-white'
                                : 'bg-zinc-900/30 border-zinc-800/50 text-zinc-600 hover:border-zinc-700'
                                }`}
                        >
                            <div className={`mb-2 ${selectedType === type.id ? 'text-red-500' : 'text-zinc-700'}`}>
                                {type.icon}
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-tight">{type.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* 4. Input & Generate */}
            <section className="w-full space-y-6">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-zinc-600/20 rounded-2xl blur opacity-25 group-focus-within:opacity-100 transition duration-500"></div>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="relative w-full h-40 bg-zinc-950/80 border border-zinc-800 rounded-2xl p-6 focus:border-red-500/50 outline-none font-mono text-sm text-zinc-300 placeholder:text-zinc-700 resize-none transition-all shadow-2xl"
                        placeholder={`${platform} için seçtiğin renklerle (${primaryColor}) uyumlu bir ${selectedType} detayı yaz...`}
                    />
                </div>

                <div className="flex flex-col items-center space-y-4">
                    <button
                        className="group relative bg-white hover:bg-zinc-200 text-black font-black py-4 px-16 rounded-2xl overflow-hidden transition-all active:scale-95 shadow-2xl"
                        onClick={() => console.log("AI Gönderiliyor...", {
                            platform,
                            selectedType,
                            prompt,
                            colors: { primary: primaryColor, secondary: secondaryColor },
                            context: injectedContext
                        })}
                    >
                        <span className="relative z-10 flex items-center gap-3 tracking-[0.2em] text-xs">
                            KODU OLUŞTUR <Sparkles size={16} className="group-hover:animate-pulse" />
                        </span>
                    </button>
                    <p className="text-[10px] text-zinc-500 font-medium italic">Seçilen renkler AI mimarisine enjekte edilecek.</p>
                </div>
            </section>
        </div>
    )
}

export default ComponentPage