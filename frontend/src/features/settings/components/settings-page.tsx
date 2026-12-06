import { useTranslations } from "next-intl"

import { AppContentWrapper } from "@/features/common/app-content-wrapper"
import { SettingsAccount } from "./settings-account"
import { SettingsAppearance } from "./settings-appearance"
import { SettingsPreferences } from "./settings-preference"
import { SettingsAI } from "./settings-ai"

export function SettingsPage() {
    const i18nSidebar = useTranslations("Sidebar")

    return (
        <AppContentWrapper>
            <div className="
                mx-auto
                flex w-full max-w-6xl
                flex-col gap-8
                overflow-y-auto
                p-4 sm:p-6 lg:p-8
            ">
                <div className="flex flex-col gap-2 border-b pb-4">
                    <span className="text-xl font-semibold">
                        {i18nSidebar("settings")}
                    </span>

                    <span className="font-medium text-muted-foreground">
                        Gerencie suas preferências e configurações de conta.
                    </span>
                </div>

                <SettingsAccount />
                <SettingsAppearance />
                <SettingsAI />
                <SettingsPreferences />
            </div>
        </AppContentWrapper>
    )
}
