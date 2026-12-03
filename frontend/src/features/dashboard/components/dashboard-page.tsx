import {AppContentWrapper} from "@/features/common/app-content-wrapper";
import {CreateBlankForm} from "@/features/forms/components/create-blank-form";
import {CreateFromImage} from "@/features/forms/components/create-from-image";
import {CreateFromJson} from "@/features/forms/components/create-from-json";
import { CreateWithAi } from "@/features/forms/components/create-with-ai";
import { Astroid } from "lucide-react";
import { useTranslations } from "next-intl";
import { RecentForms } from "./recent-forms";
import { RecentProjects } from "./recent-projects";
import { DashboardCardsWrapper } from "@/features/common/dashboard-cards-wrapper";

export function DashboardPage() {
    const i18nCommon = useTranslations("Common")
    const i18nWorkspace = useTranslations("Workspace")

    return (
        <AppContentWrapper>
            <div
                className="
                    flex 
                    flex-col 
                    p-8 
                    gap-8 
                    overflow-y-auto 
                    w-fit 
                    mx-auto
                "
            >
                <div 
                    className="flex flex-col gap-2"
                >
                    <span 
                        className="
                            text-2xl 
                            flex 
                            flex-row 
                            gap-2 
                            items-center
                        "
                    >
                        <Astroid 
                            className="text-indigo-600 fill-indigo-600/10" 
                        />
                        {i18nWorkspace("create today")}
                    </span>
                    <span className="text-lg">
                        {i18nWorkspace("use AI to create")}
                    </span>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="text-sm font-medium">
                        Criar novo formulário
                    </div>
                    <DashboardCardsWrapper>
                        <CreateWithAi />
                        <CreateBlankForm />
                        <CreateFromJson />
                        <CreateFromImage />
                    </DashboardCardsWrapper>
                </div>
                <RecentForms />
                <RecentProjects />
            </div>
        </AppContentWrapper>
    )
}
