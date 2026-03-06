import React, { useState } from 'react'
import { Sparkles, Layout, Monitor, Smartphone, Layers } from 'lucide-react'

// Seçenekleri yönetmek kolay olsun diye dizilerimizi tanımlayalım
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

    return (
        <div className="max-w-5xl mx-auto flex flex-col items-center space-y-10 animate-in fade-in duration-500">

            {/* 1. Platform Seçimi Section */}
            <section className="w-full text-center">
                <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest mb-4">1. Hedef Platform</p>
                <div className="flex flex-wrap justify-center gap-3">
                    {platforms.map((p) => (
                        <button
                            key={p}
                            onClick={() => setPlatform(p)}
                            className={`px-8 py-3 rounded-xl font-bold transition-all duration-200 border-2 ${platform === p
                                ? 'bg-red-600 border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.3)] scale-105'
                                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                                }`}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </section>

            {/* 2. Bileşen Tipi Section (Grid Yapısı) */}
            <section className="w-full text-center">
                <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest mb-4">2. Bileşen Tipi</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 w-full">
                    {componentTypes.map((type) => (
                        <button
                            key={type.id}
                            onClick={() => setSelectedType(type.id)}
                            className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${selectedType === type.id
                                ? 'bg-zinc-800 border-red-600 text-white shadow-inner'
                                : 'bg-transparent border-zinc-800 text-zinc-500 hover:bg-zinc-900'
                                }`}
                        >
                            <div className={`mb-2 ${selectedType === type.id ? 'text-red-500' : 'text-zinc-600'}`}>
                                {type.icon}
                            </div>
                            <span className="text-sm font-medium">{type.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* 3. Input Alanı */}
            <section className="w-full relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-900 to-zinc-800 rounded-2xl blur opacity-20 group-focus-within:opacity-50 transition duration-500"></div>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="relative w-full h-48 bg-black border border-zinc-800 rounded-xl p-6 focus:border-red-600 outline-none font-mono text-zinc-300 placeholder:text-zinc-700 resize-none transition-all"
                    placeholder={`${platform} için nasıl bir ${selectedType} istiyorsun? (Örn: Modern, gradyan geçişli, gölgeli...)`}
                />
            </section>

            {/* 4. Alt Bilgi ve Buton */}
            <div className="flex flex-col items-center space-y-4">
                <div className="flex items-center space-x-2 text-zinc-500 text-sm italic">
                    <Sparkles size={14} className="text-red-500" />
                    <span>AI, {platform} standartlarına uygun {selectedType} kodu üretecek.</span>
                </div>

                <button
                    className="group relative bg-red-600 hover:bg-red-700 text-white font-black py-5 px-16 rounded-2xl overflow-hidden transition-all active:scale-95 shadow-[0_10px_40px_rgba(220,38,38,0.2)]"
                    onClick={() => console.log("Üretiliyor...", { platform, selectedType, prompt })}
                >
                    <span className="relative z-10 flex items-center gap-3 tracking-widest">
                        KODU ÜRET <Sparkles size={20} className="group-hover:animate-pulse" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
            </div>

        </div>
    )
}

export default ComponentPage