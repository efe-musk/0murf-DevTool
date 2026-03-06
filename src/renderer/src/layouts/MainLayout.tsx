import React from 'react'

export const MainLayout = ({ children, activeTab, setActiveTab }: any) => {
    const tabs = ['Component', 'Api Code', 'Controller']

    return (
        <div className="flex flex-col h-screen bg-[#121212] text-white">
            {/* Sabit Header */}
            <header className="p-6 flex flex-col items-center border-b border-zinc-800">
                <h1 className="text-3xl font-black text-red-600 tracking-tighter">0murF devTool</h1>
                <div className="flex mt-4 space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-2 px-4 transition-all ${activeTab === tab
                                ? 'border-b-2 border-red-600 text-red-500 font-bold'
                                : 'text-zinc-500 hover:text-zinc-300'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </header>

            {/* Değişen İçerik Alanı */}
            <main className="flex-1 overflow-auto p-8">
                {children}
            </main>
        </div>
    )
}