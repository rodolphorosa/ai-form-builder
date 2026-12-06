import { cn } from "@/lib/utils";
import { SettingsBlock } from "./settings-block"
import { SettingsBlockProps } from "../types/types"

export function SettingsGroup({
    title,
    description,
    render,
    className,
}: SettingsBlockProps) {
    return (
        <SettingsBlock
            title={title}
            description={description}
            render={render}
            className={cn("border-t pt-4", className)}
        />
    )
}