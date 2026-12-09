
import { Button } from "@/components/ui/button"
import { ArrowLeft, LockKeyhole } from "lucide-react"
import { useTranslations } from "next-intl"
import { useRouter } from "next/navigation"

export const ProjectAccessDenied = () => {
    const errors = useTranslations("Errors")
    const router = useRouter()

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-muted/40 p-4">
            <div className="
                flex w-full max-w-md flex-col items-center gap-6
                rounded-2xl border border-border/60
                bg-card px-8 py-12
                shadow-sm shadow-black/[0.03]
                sm:px-10
            ">
                <div className="
                    flex h-16 w-16 items-center justify-center
                    rounded-2xl border border-destructive/10
                    bg-destructive/5 text-destructive/70
                ">
                    <LockKeyhole className="h-7 w-7" />
                </div>

                <div className="flex flex-col items-center gap-3">
                    <h1 className="text-center text-2xl font-semibold tracking-tight">
                        {errors("access denied")}
                    </h1>

                    <p className="max-w-sm text-center text-sm leading-relaxed text-muted-foreground">
                        {errors("permission to project denied")}
                    </p>

                    <p className="text-center text-xs text-muted-foreground/80">
                        {errors("contact its owner")}
                    </p>
                </div>

                <div className="w-full border-t border-border/60 pt-5">
                    <Button
                        variant="outline"
                        className="w-full gap-2 shadow-sm"
                        onClick={() => router.push("/")}
                    >
                        <ArrowLeft className="h-4 w-4" />
                        {errors("back to home")}
                    </Button>
                </div>
            </div>
        </div>
    )
}
