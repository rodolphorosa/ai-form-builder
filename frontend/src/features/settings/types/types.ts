import { ReactNode } from "react"

export type SettingsBlockProps = {
    title: string
    description?: string
    render: () => ReactNode
    className?: string
    titleClassName?: string
    descriptionClassName?: string
}

export type SettingsInputProps = {
    id: string
    label: string
    type?: string
    placeholder?: string
    autoComplete?: string
}