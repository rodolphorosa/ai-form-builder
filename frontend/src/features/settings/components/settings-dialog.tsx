'use client'

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";

export function SettingsDialog() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const settingsPage = searchParams.get("settings")
    const isOpen = Boolean(settingsPage)

    function onOpenChange(open: boolean) {
        if (!open) {
            const params = new URLSearchParams(searchParams)

            params.delete("settings")

            const query = params.toString()

            router.replace(query ? `${pathname}?${query}` : pathname)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        Settings
                    </DialogTitle>
                </DialogHeader>

                <p>
                    Testando dialog aberto com URL.
                </p>
            </DialogContent>
        </Dialog>
    )
}
