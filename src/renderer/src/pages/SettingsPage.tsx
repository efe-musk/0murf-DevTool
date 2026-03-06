import React, { useState } from 'react'
import { Save, ShieldCheck, Palette, Cpu, Globe, Zap } from 'lucide-react'

export const SettingsPage = () => {
    const [apiKey, setApiKey] = useState('sk-********')
    const [autoAnalyze, setAutoAnalyze] = useState(true)

    return (
        <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Başlık Bölümü */}
            <header>
                <h2 className="text-2xl font-black text-white tracking-tight">Ayarlar</h2>
                <p className="text-zinc-500 text-sm">Uygulama davranışını ve AI yapılandırmasını özelleştir.</p>
            </header>

            <div className="space-y-8">

                {/* 1. AI Yapılandırması */}
                <section className="space-y-4">
                    <div className="flex items-center space-x-2 pb-2 border-b border-zinc-800/50">
                        <Zap size={16} className="text-red-500" />
                        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">AI & API Servisleri</h3>
                    </div>

                    <div className="grid gap-4">
                        <div className="flex flex-col space-y-2">
                            <label className="text-[11px] font-semibold text-zinc-500 uppercase ml-1">OpenAI API Key</label>
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                className="bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:border-red-600/50 outline-none transition-all font-mono"
                                placeholder="sk-..."
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-zinc-900/30 rounded-xl border border-zinc-800/50">
                            <div>
                                <p className="text-sm font-bold text-zinc-200">Otomatik Bağlam Analizi</p>
                                <p className="text-xs text-zinc-500">Dosya sürüklendiğinde projeyi otomatik tara.</p>
                            </div>
                            <button
                                onClick={() => setAutoAnalyze(!autoAnalyze)}
                                className={`w-12 h-6 rounded-full transition-colors relative ${autoAnalyze ? 'bg-red-600' : 'bg-zinc-800'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${autoAnalyze ? 'left-7' : 'left-1'}`}></div>
                            </button>
                        </div>
                    </div>
                </section>

                {/* 2. Tercihler */}
                <section className="space-y-4">
                    <div className="flex items-center space-x-2 pb-2 border-b border-zinc-800/50">
                        <Palette size={16} className="text-red-500" />
                        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Görünüm & Tercihler</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-zinc-900/30 rounded-xl border border-zinc-800/50 hover:border-zinc-700 transition-colors cursor-pointer group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-bold text-zinc-300">Varsayılan Dil</span>
                                <Globe size={14} className="text-zinc-600 group-hover:text-red-500 transition-colors" />
                            </div>
                            <select className="bg-transparent text-sm text-zinc-500 outline-none w-full cursor-pointer">
                                <option>Türkçe</option>
                                <option>English</option>
                            </select>
                        </div>

                        <div className="p-4 bg-zinc-900/30 rounded-xl border border-zinc-800/50 hover:border-zinc-700 transition-colors cursor-pointer group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-bold text-zinc-300">Kod Stili</span>
                                <Cpu size={14} className="text-zinc-600 group-hover:text-red-500 transition-colors" />
                            </div>
                            <select className="bg-transparent text-sm text-zinc-500 outline-none w-full cursor-pointer">
                                <option>Modern (Hooks/Functional)</option>
                                <option>Legacy (Class/Standard)</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* Kaydet Butonu */}
                <div className="pt-6 flex justify-end">
                    <button className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-red-900/20">
                        <Save size={18} />
                        <span>DEĞİŞİKLİKLERİ KAYDET</span>
                    </button>
                </div>

                {/* Alt Bilgi */}
                <div className="mt-10 p-4 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center space-x-4">
                    <div className="p-2 bg-green-500/10 rounded-full">
                        <ShieldCheck size={20} className="text-green-500" />
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-zinc-300 uppercase tracking-tight">Güvenlik Notu</p>
                        <p className="text-[10px] text-zinc-600">API anahtarlarınız yerel olarak şifrelenir ve asla sunucularımıza gönderilmez.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SettingsPage