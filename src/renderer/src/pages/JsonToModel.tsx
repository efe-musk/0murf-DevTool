import React, { useState } from 'react'
import { FileJson, Code2, Copy, Check, Trash2, ArrowRight, Type } from 'lucide-react'

const targetLanguages = [
    { id: 'dart', label: 'Dart' },
    { id: 'typescript', label: 'TS' },
    { id: 'kotlin', label: 'Kotlin' },
    { id: 'swift', label: 'Swift' },
    { id: 'python', label: 'Python' },
    { id: 'go', label: 'Go' },
    { id: 'java', label: 'Java' },
    { id: 'csharp', label: 'C#' },
]

export const JsonToModel = () => {
    const [jsonInput, setJsonInput] = useState('')
    const [modelName, setModelName] = useState('MyModel') // Yeni: Model Adı
    const [selectedLang, setSelectedLang] = useState('dart')
    const [outputModel, setOutputModel] = useState('')
    const [copied, setCopied] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const convertJsonToModel = () => {
        try {
            setError(null)
            if (!jsonInput.trim()) return;
            const obj = JSON.parse(jsonInput)
            const name = modelName.trim() || 'AutoModel'

            const generators: Record<string, (o: any) => string> = {
                dart: (o) => `class ${name} {\n${Object.keys(o).map(k => `  final dynamic ${k};`).join('\n')}\n\n  ${name}({${Object.keys(o).map(k => `this.${k}`).join(', ')}});\n}`,
                typescript: (o) => `export interface ${name} {\n${Object.keys(o).map(k => `  ${k}: ${typeof o[k]};`).join('\n')}\n}`,
                kotlin: (o) => `data class ${name}(\n${Object.keys(o).map(k => `  val ${k}: Any?`).join(',\n')}\n)`,
                swift: (o) => `struct ${name}: Codable {\n${Object.keys(o).map(k => `  let ${k}: Any?`).join('\n')}\n}`,
                python: (o) => `class ${name}:\n    def __init__(self, ${Object.keys(o).map(k => `${k}=None`).join(', ')}):\n${Object.keys(o).map(k => `        self.${k} = ${k}`).join('\n')}`,
                go: (o) => `type ${name} struct {\n${Object.keys(o).map(k => `  ${k.charAt(0).toUpperCase() + k.slice(1)} interface{} \`json:"${k}"\``).join('\n')}\n}`,
                java: (o) => `public class ${name} {\n${Object.keys(o).map(k => `    private Object ${k};`).join('\n')}\n}`,
                csharp: (o) => `public class ${name}\n{\n${Object.keys(o).map(k => `    public object ${k} { get; set; }`).join('\n')}\n}`
            }

            setOutputModel(generators[selectedLang]?.(obj) || "// Dil bulunamadı");
        } catch (e) {
            setError("Geçersiz JSON formatı!")
        }
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(outputModel)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="w-full flex flex-col space-y-4 animate-in fade-in zoom-in duration-300">

            {/* --- Toolbar --- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-[#161616] p-3 rounded-2xl border border-zinc-800/50 shadow-xl items-center">

                {/* Sol: Model Name Input */}
                <div className="lg:col-span-3 flex items-center gap-3 bg-zinc-900/50 px-3 py-1.5 rounded-xl border border-zinc-800 focus-within:border-red-500/50 transition-all">
                    <Type size={14} className="text-zinc-500" />
                    <input
                        type="text"
                        value={modelName}
                        onChange={(e) => setModelName(e.target.value)}
                        placeholder="Model Name..."
                        className="bg-transparent border-none outline-none text-[11px] font-bold text-zinc-200 placeholder:text-zinc-700 w-full"
                    />
                </div>

                {/* Orta: Diller (Yatay Scroll Destekli) */}
                <div className="lg:col-span-7 flex bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 overflow-x-auto scrollbar-hide">
                    {targetLanguages.map((lang) => (
                        <button
                            key={lang.id}
                            onClick={() => setSelectedLang(lang.id)}
                            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tighter transition-all shrink-0 ${selectedLang === lang.id ? 'bg-zinc-100 text-black shadow-md' : 'text-zinc-500 hover:text-zinc-300'
                                }`}
                        >
                            {lang.label}
                        </button>
                    ))}
                </div>

                {/* Sağ: Aksiyonlar */}
                <div className="lg:col-span-2 flex items-center justify-end gap-2">
                    <button onClick={() => { setJsonInput(''); setOutputModel(''); }} className="p-2 text-zinc-600 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                    </button>
                    <button
                        onClick={convertJsonToModel}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded-xl text-[10px] font-black tracking-widest transition-all active:scale-95"
                    >
                        RUN <ArrowRight size={14} />
                    </button>
                </div>
            </div>

            {/* --- Editor Area --- */}
            <div className="flex flex-row gap-4 h-[calc(100vh-220px)] min-h-[450px]">

                {/* Source JSON */}
                <div className="flex-1 relative flex flex-col group min-w-0">
                    <div className="absolute top-3 left-4 text-[9px] font-black text-zinc-700 uppercase tracking-[0.2em] z-10 pointer-events-none flex items-center gap-2">
                        <FileJson size={10} /> Raw JSON
                    </div>
                    <textarea
                        value={jsonInput}
                        onChange={(e) => setJsonInput(e.target.value)}
                        className={`w-full h-full bg-[#0d0d0d]/80 border-2 rounded-[2rem] p-8 pt-12 outline-none font-mono text-[11px] text-zinc-400 resize-none transition-all scrollbar-hide ${error ? 'border-red-900/50' : 'border-zinc-800/40 focus:border-zinc-700/50'
                            }`}
                        placeholder='Paste your JSON structure here...'
                    />
                    {error && <div className="absolute bottom-6 left-6 text-[10px] text-red-500 font-bold bg-red-500/10 px-3 py-1 rounded-lg border border-red-500/20">{error}</div>}
                </div>

                {/* Generated Code */}
                <div className="flex-1 relative flex flex-col group min-w-0">
                    <div className="absolute top-3 left-4 text-[9px] font-black text-zinc-700 uppercase tracking-[0.2em] z-10 pointer-events-none flex items-center gap-2">
                        <Code2 size={10} /> Output Model
                    </div>
                    <div className="w-full h-full bg-[#0d0d0d]/80 border-2 border-zinc-800/40 rounded-[2rem] p-8 pt-12 font-mono text-[11px] text-green-500/80 overflow-auto relative scrollbar-hide">
                        <pre className="whitespace-pre-wrap leading-relaxed">{outputModel || "// Waiting for conversion..."}</pre>

                        {outputModel && (
                            <button
                                onClick={copyToClipboard}
                                className="absolute top-4 right-6 p-2 bg-zinc-800/50 border border-zinc-700/50 rounded-xl hover:bg-zinc-700 transition-all text-zinc-400 backdrop-blur-md"
                            >
                                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JsonToModel