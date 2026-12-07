import { cookies } from "next/headers"
import { redirect } from "@/i18n/navigation"

const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function requireAuth(locale: string) {
    const cookieStore = await cookies()
    const session = cookieStore.get("session")?.value

    if (!session) {
        redirect({
            href: "/login",
            locale,
        })
    }

    const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
            Cookie: `session=${session}`,
        },
        cache: "no-store",
    })

    if (!response.ok) {
        redirect({
            href: "/login",
            locale,
        })
    }

    return response.json()
}