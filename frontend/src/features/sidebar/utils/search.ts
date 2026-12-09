import { Form } from "@/features/forms/types/form"

export function getSearchMatch(form: Form, query: string) {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) return null

    const nameIndex = form.name.toLowerCase().indexOf(normalizedQuery)

    if (nameIndex !== -1) {
        return {
            text: form.name,
            index: nameIndex,
        }
    }

    const description = form.description ?? ""
    const descriptionIndex = description.toLowerCase().indexOf(normalizedQuery)

    if (descriptionIndex !== -1) {
        return {
            text: description,
            index: descriptionIndex,
        }
    }

    return null
}

export function getSnippet(text: string, index: number, query: string) {
    const wordsBefore = 2
    const contextAfter = 65

    let start = index

    // Retrocede até o início de até duas palavras anteriores.
    for (let i = 0; i < wordsBefore; i++) {
        // Ignora espaços imediatamente anteriores.
        while (start > 0 && /\s/.test(text[start - 1])) {
            start--
        }

        // Retrocede até o início da palavra.
        while (start > 0 && !/\s/.test(text[start - 1])) {
            start--
        }
    }

    const end = Math.min(
        text.length,
        index + query.length + contextAfter
    )

    return {
        prefix: start > 0 ? "..." : "",
        before: text.slice(start, index),
        highlight: text.slice(index, index + query.length),
        after: text.slice(index + query.length, end),
        suffix: end < text.length ? "..." : "",
    }
}

export function formatRelativeDate(
    value: string | number | Date | null | undefined,
    locale: string
) {
    if (value == null) return ""

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return ""

    const now = new Date()
    
    const dateDay = Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    )

    const todayDay = Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    )

    const daysDifference = Math.floor(
        (todayDay - dateDay) / (1000 * 60 * 60 * 24)
    )

    const relativeTime = new Intl.RelativeTimeFormat(locale, {
        numeric: "auto",
    })

    if (daysDifference < 7) {
        return relativeTime.format(-daysDifference, "day")
    }

    if (daysDifference < 30) {
        const weeks = Math.floor(daysDifference / 7)
        return relativeTime.format(-weeks, "week")
    }

    if (daysDifference < 365) {
        const months = Math.floor(daysDifference / 30)
        return relativeTime.format(-months, "month")
    }

    const years = Math.floor(daysDifference / 365)
    return relativeTime.format(-years, "year")
}