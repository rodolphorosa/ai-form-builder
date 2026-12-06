import { Option, ProviderType } from "@/features/forms/types/form"

export const accentColors = [
    { name: "slate", className: "bg-slate-500" },
    { name: "orange", className: "bg-orange-600" },
    { name: "green", className: "bg-green-600" },
    { name: "teal", className: "bg-teal-600" },
    { name: "cyan", className: "bg-cyan-600" },
    { name: "blue", className: "bg-blue-600" },
    { name: "violet", className: "bg-violet-600" },
    { name: "rose", className: "bg-rose-600" },
]

export const providers: Option<ProviderType>[] = [
    { value: "gemini", label: "Gemini" },
    { value: "ollama", label: "Ollama" },
    { value: "openai", label: "OpenAI" },
]

export const models: Record<ProviderType, Option<string>[]> = {
    gemini: [
        { value: "gemini-2.5-flash", label: "gemini-2.5-flash" }
    ],
    ollama: [
        { value: "llama3.2", label: "llama3.2" }
    ],
    openai: [
        { value: "gpt-4.1-nano", label: "gpt-4.1-nano" },
        { value: "gpt-5-mini", label: "gpt-5-mini" },
        { value: "gpt-5-nano", label: "gpt-5-nano" },
        { value: "gpt-5.6-luna", label: "gpt-5.6-luna" }
    ]
}

export const languages: Option<string>[] = [
    { value: "pt-BR", label: "Português (Brasil)" },
    { value: "en", label: "English" },
    { value: "es", label: "Español" },
    { value: "fr", label: "Français" },
    { value: "de", label: "Deutsch" },
]