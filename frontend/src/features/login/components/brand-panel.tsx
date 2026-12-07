import { Astroid } from "lucide-react";

export function BrandPanel() {
    return (
        <aside className="relative hidden min-h-svh flex-col justify-between overflow-hidden border-r bg-muted/30 p-12 lg:flex xl:p-16">
            <div className="absolute -right-40 -top-40 size-[500px] rounded-full bg-primary/5 blur-3xl" />

            <div className="relative flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                    <Astroid className="size-5" />
                </div>

                <span className="text-lg font-semibold tracking-tight">
                    Smart Form Builder
                </span>
            </div>

            <div className="relative flex max-w-md flex-col gap-5">
                <div className="flex w-fit items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
                    <Astroid className="size-3.5 text-primary" />
                    Criação de formulários com IA
                </div>

                <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
                    Suas ideias
                    <br />
                    transformadas em
                    <span className="text-primary"> formulários.</span>
                </h1>

                <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
                    Crie, personalize e gerencie formulários com a ajuda da
                    inteligência artificial.
                </p>
            </div>

            <p className="relative text-xs text-muted-foreground">
                Smart Form Builder
            </p>
        </aside>
    )
}