import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface TextInputProps {
    id: string
    label: string
    value: string
    placeholder: string
    icon: React.ReactNode
    type?: string
    onChange: (value: string) => void
}

export function TextInput({
    id,
    label,
    value,
    placeholder,
    icon,
    type = "text",
    onChange,
}: TextInputProps) {
    return (
        <div className="flex flex-col gap-2">
            <Label htmlFor={id}>{label}</Label>

            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {icon}
                </span>

                <Input
                    id={id}
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="h-11 pl-10"
                    required
                />
            </div>
        </div>
    )
}