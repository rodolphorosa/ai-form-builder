import { SettingsInputProps } from "../types/types";

export function SettingsInput({
    id,
    label,
    type = "text",
    placeholder,
    autoComplete,
}: SettingsInputProps) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={id} className="text-sm font-medium">
                {label}
            </label>

            <input
                id={id}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                className="
                    h-9 w-full rounded-md border
                    bg-transparent px-3 py-1
                    text-sm shadow-xs outline-none
                    placeholder:text-muted-foreground
                    focus-visible:border-ring
                    focus-visible:ring-[3px]
                    focus-visible:ring-ring/50
                "
            />
        </div>
    )
}
