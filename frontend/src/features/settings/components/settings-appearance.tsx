import { cn } from "@/lib/utils";
import { accentColors } from "../contants/contants"
import { SettingsBlock } from "./settings-block"
import { SettingsSection } from "./settings-section"
import { ThemeMiniature } from "./theme-miniature"

export function SettingsAppearance() {
    return (
        <SettingsSection
            title="Aparência"
            description="Personalize a aparência da aplicação."
            render={() => (
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    <SettingsBlock
                        title="Tema"
                        description="Escolha entre claro, escuro ou siga a configuração do sistema."
                        className="
                            border-b pb-6
                            lg:border-b-0
                            lg:border-r
                            lg:pb-0
                            lg:pr-6
                        "
                        render={() => (
                            <div className="flex flex-wrap gap-4">
                                <ThemeMiniature variant="light" />
                                <ThemeMiniature variant="dark" />
                                <ThemeMiniature variant="system" />
                            </div>
                        )}
                    />

                    <SettingsBlock
                        title="Cor de destaque"
                        description="Defina a cor principal da aplicação."
                        className="
                            pt-6
                            lg:pt-0
                            lg:pl-6
                        "
                        render={() => (
                            <div className="grid w-fit grid-cols-4 gap-2">
                                {accentColors.map((color) => (
                                    <div
                                        key={color.name}
                                        className="size-8 rounded-full border p-0.5"
                                    >
                                        <div
                                            className={cn(
                                                "size-full rounded-full",
                                                color.className
                                            )}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    />
                </div>
            )}
        />
    )
}