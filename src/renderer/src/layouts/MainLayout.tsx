import React from 'react'
import { Settings, Cpu, Command, Box } from 'lucide-react'
import { PAGES, PageId } from '../pages/config'

interface MainLayoutProps {
    children: React.ReactNode
    activeTab: PageId
    setActiveTab: (tab: PageId) => void
}

export const MainLayout = ({ children, activeTab, setActiveTab }: MainLayoutProps) => {
    // Menüde sadece Settings hariç olanları göster
    const navTabs = (Object.keys(PAGES) as PageId[]).filter(id => id !== 'Settings');

    return (
        <div className="flex flex-col h-screen bg-[#121212] text-zinc-400 font-sans selection:bg-red-500/30">
            <header className="h-14 border-b border-zinc-800/60 px-6 flex items-center justify-between bg-[#161616] shrink-0 shadow-sm">

                {/* Logo */}
                <div onClick={() => setActiveTab('Component')} className="flex items-center space-x-3 group cursor-pointer">
                    <div className="p-1.5 bg-zinc-800 rounded-lg group-hover:bg-red-500/10 transition-all duration-300">
                        <Cpu size={18} className="text-red-500" />
                    </div>
                    <span className="text-sm font-black tracking-tight text-zinc-100 italic">0murF dev</span>
                </div>

                {/* Dinamik Tablar */}
                <nav className="flex space-x-1 bg-zinc-800/40 p-1 rounded-xl border border-zinc-700/30">
                    {navTabs.map((id) => (
                        <button
                            key={id}
                            onClick={() => setActiveTab(id)}
                            className={`px-4 py-1.5 text-[11px] font-bold tracking-wide rounded-lg transition-all duration-200 ${activeTab === id ? 'bg-zinc-700 text-white shadow-md' : 'hover:text-zinc-200'
                                }`}
                        >
                            {id}
                        </button>
                    ))}
                </nav>

                {/* Settings */}
                <button
                    onClick={() => setActiveTab('Settings')}
                    className={`p-2 rounded-lg transition-all ${activeTab === 'Settings' ? 'bg-red-500 text-white shadow-lg' : 'bg-zinc-800/50 hover:bg-zinc-700'
                        }`}
                >
                    <Settings size={18} />
                </button>
            </header>

            <main className="flex-1 overflow-y-auto bg-[#121212] relative p-8">
                {children}
            </main>

            <footer className="h-7 px-4 border-t border-zinc-800/80 flex items-center justify-between bg-[#161616] shrink-0 text-[10px]">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                        <span className="text-zinc-400 font-bold tracking-widest uppercase">System Online</span>
                    </div>
                </div>
                <div className="font-mono text-zinc-600 tracking-tighter uppercase">{activeTab} MODE</div>
            </footer>
        </div>
    )
}