'use client'

import { Input } from "@/components/ui/input"
import { Eye, EyeOff, LockKeyhole } from "lucide-react"
import { useState } from "react"

interface PasswordInputProps {
    id: string
    value: string
    placeholder: string
    onChange: (value: string) => void
}

export function PasswordInput({
    id,
    value,
    placeholder,
    onChange,
}: PasswordInputProps) {
    const [visible, setVisible] = useState(false)

    return (
        <div className="relative">
            <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
                id={id}
                type={visible ? "text" : "password"}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="h-11 pl-10 pr-10"
                required
            />

            <button
                type="button"
                onClick={() => setVisible((current) => !current)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
            >
                {visible ? (
                    <EyeOff className="size-4" />
                ) : (
                    <Eye className="size-4" />
                )}
            </button>
        </div>
    )
}