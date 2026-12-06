type ThemeVariant = "light" | "dark" | "system";

interface ThemeMiniatureProps {
    variant: ThemeVariant;
}

function MiniaturePanel({ dark = false }: { dark?: boolean }) {
    return (
        <div
            className={`flex min-w-0 flex-1 ${
                dark
                    ? "bg-zinc-950 text-zinc-100"
                    : "bg-white text-zinc-900"
            }`}
        >
            <div
                className={`flex w-5 shrink-0 flex-col gap-1 p-1 ${
                    dark ? "bg-zinc-900" : "bg-zinc-100"
                }`}
            >
                <div className="size-1.5 rounded-full bg-current opacity-70" />
                <div className="h-1 w-full rounded-full bg-current opacity-20" />
                <div className="h-1 w-3/4 rounded-full bg-current opacity-20" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-2 p-1.5">
                <div className="flex items-center gap-1">
                    <div className="size-1.5 rounded-full bg-current" />
                    <div className="h-1 w-6 rounded-full bg-current opacity-70" />
                </div>

                <div className="grid flex-1 grid-cols-2 gap-1">
                    <div
                        className={`rounded-[2px] border ${
                            dark
                                ? "border-zinc-700 bg-zinc-800"
                                : "border-zinc-200 bg-zinc-100"
                        }`}
                    />
                    <div
                        className={`rounded-[2px] border ${
                            dark
                                ? "border-zinc-700 bg-zinc-800"
                                : "border-zinc-200 bg-zinc-100"
                        }`}
                    />
                </div>
            </div>
        </div>
    )
}

export function ThemeMiniature({ variant }: ThemeMiniatureProps) {
    return (
        <div 
            className="
                relative 
                flex 
                h-[60px] 
                w-20 
                shrink-0 
                overflow-hidden 
                rounded-md 
                border 
                shadow-sm
            "
        >
            {variant === "system" ? (
                <>
                    {/* Light background */}
                    <MiniaturePanel />

                    {/* Dark overlay */}
                    <div 
                        className="
                            absolute 
                            inset-y-0 
                            right-0 
                            w-1/2 
                            overflow-hidden
                        "
                    >
                        <div className="flex h-full w-[160px]">
                            <MiniaturePanel dark />
                        </div>
                    </div>
                </>
            ) : (
                <MiniaturePanel dark={variant === "dark"} />
            )}
        </div>
    )
}