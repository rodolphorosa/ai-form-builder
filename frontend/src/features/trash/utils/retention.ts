const RETENTION_DAYS = 30
const DAY_IN_MS = 24 * 60 * 60 * 1000

export function daysUntilPurge(deletedAt: number) {
    const expiresAt = deletedAt + RETENTION_DAYS * DAY_IN_MS
    return Math.max(0, Math.ceil((expiresAt - Date.now()) / DAY_IN_MS))
}

export function formatDaysRemaining(days: number) {
    if (days <= 0) return "Expira hoje"
    if (days === 1) return "1 dia restante"
    return `${days} dias restantes`
}
