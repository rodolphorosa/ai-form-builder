'use client'

import { ProviderType } from "@/features/forms/types/form"
import { useState } from "react"
import { models, providers } from "../contants/contants"
import { SettingsBlock } from "./settings-block"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsInput } from "./settings-input"
import { SettingsGroup } from "./settings-group"
import { SettingsSection } from "./settings-section"

export function SettingsAI() {
    const [provider, setProvider] = useState<ProviderType>("openai")
    const [model, setModel] = useState<string>(models.openai[2].value)

    function handleProviderChange(value: string | null) {
        if (value === null) return

        const newProvider = value as ProviderType

        setProvider(newProvider)
        setModel(models[newProvider][0].value)
    }

    function handleModelChange(value: string | null) {
        if (value !== null) {
            setModel(value)
        }
    }

    return (
        <SettingsSection
            title="Inteligência artificial"
            description="Configure o provedor e o modelo utilizados para recursos de IA."
            render={() => (
                <>
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <SettingsBlock
                            title="Provedor"
                            description="Escolha o provedor de IA."
                            className="
                                border-b pb-6
                                lg:border-b-0
                                lg:border-r
                                lg:pb-0
                                lg:pr-6
                            "
                            render={() => (
                                <Select
                                    value={provider}
                                    onValueChange={handleProviderChange}
                                >
                                    <SelectTrigger className="w-fit">
                                        <SelectValue placeholder="Selecione um provedor" />
                                    </SelectTrigger>

                                    <SelectContent className="w-fit">
                                        <SelectGroup>
                                            {providers.map((option) => (
                                                <SelectItem
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            )}
                        />

                        <SettingsBlock
                            title="Modelo"
                            description="Selecione o modelo a ser utilizado."
                            className="pt-6 lg:pt-0 lg:pl-6"
                            render={() => (
                                <Select
                                    value={model}
                                    onValueChange={handleModelChange}
                                >
                                    <SelectTrigger className="w-fit">
                                        <SelectValue placeholder="Selecione um modelo" />
                                    </SelectTrigger>

                                    <SelectContent className="w-fit">
                                        <SelectGroup>
                                            {models[provider].map((option) => (
                                                <SelectItem
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </div>

                    <SettingsGroup
                        title="Chaves de API"
                        description="Gerencie as credenciais utilizadas para acessar os serviços de IA."
                        render={() => (
                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                <SettingsInput
                                    id="openai-api-key"
                                    label="OpenAI API Key"
                                    type="password"
                                    placeholder="sk-..."
                                    autoComplete="off"
                                />

                                <SettingsInput
                                    id="gemini-api-key"
                                    label="Gemini API Key"
                                    type="password"
                                    placeholder="AIza..."
                                    autoComplete="off"
                                />
                            </div>
                        )}
                    />
                </>
            )}
        />
    )
}
