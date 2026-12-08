import { Locale } from "next-intl"

export function formatDate(timestamp: number, locale: Locale = "pt"): string {
    if (!Number.isFinite(timestamp)) {
        throw new Error("Invalid timestamp")
    }
    
    const date = new Date(timestamp)
    
    if (Number.isNaN(date.getTime())) {
        throw new Error("Invalid date")
    }
    
    return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(date);
}
