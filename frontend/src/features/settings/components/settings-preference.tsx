'use client'

import { useState } from "react"
import { SettingsSection } from "./settings-section"
import { SettingsBlock } from "./settings-block"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { languages } from "../contants/contants"

export function SettingsPreferences() {
    const [language, setLanguage] = useState<string>("pt-BR")

    return (
        <SettingsSection
            title="Preferências"
            description="Personalize suas preferências de utilização."
            render={() => (
                <SettingsBlock
                    title="Idioma"
                    description="Escolha o idioma utilizado na aplicação."
                    render={() => (
                        <Select
                            value={language}
                            onValueChange={(value) => {
                                if (value !== null) {
                                    setLanguage(value)
                                }
                            }}
                        >
                            <SelectTrigger className="w-fit">
                                <SelectValue placeholder="Selecione um idioma" />
                            </SelectTrigger>

                            <SelectContent className="w-fit">
                                <SelectGroup>
                                    {languages.map((option) => (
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
            )}
        />
    )
}
