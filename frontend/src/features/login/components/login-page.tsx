'use client'

import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "@/i18n/navigation"
import { useTranslations } from "next-intl"
import { FormEvent, useState } from "react"
import { Mode } from "../types/types"
import { authService } from "@/api/auth.service"
import { ApiError } from "@/api/client"
import { userService } from "@/api/user.service"
import { BrandPanel } from "./brand-panel"
import { AuthCard } from "./auth-card"
import { authKeys } from "../hooks/use-current-user"

export function LoginPage() {
    const errors = useTranslations("Errors")
    const router = useRouter()
    const queryClient = useQueryClient()

    const [mode, setMode] = useState<Mode>("login")

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmation, setConfirmation] = useState("")

    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const fetchCurrentUser = async () => {
        await queryClient.fetchQuery({
            queryKey: authKeys.me(),
            queryFn: async () => {
                const response = await authService.getMe()
                return response.data
            },
        })
    }

    const changeMode = (newMode: Mode) => {
        setMode(newMode)
        setError(null)
    }

    const login = async () => {
        try {
            setLoading(true)

            await authService.login(email, password)
            await fetchCurrentUser()

            router.push("/")
        } catch (error) {
            if (error instanceof ApiError) {
                if (error.code === "INVALID_EMAIL_OR_PASSWORD") {
                    setError(errors("invalid email or password"))
                }

                if (error.status === 422) return
            }
        } finally {
            setLoading(false)
        }
    }

    const create = async () => {
        try {
            setLoading(true)

            await userService.create({
                name,
                email,
                password,
            })

            await fetchCurrentUser()

            router.push("/")
        } catch (error) {
            if (error instanceof ApiError) {
                if (error.code === "EMAIL_ALREADY_IN_USE") {
                    setError(errors("email alreay in use"))
                }

                if (error.status === 422) return
            }
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError(null)

        if (mode === "login") {
            if (!email.trim() || !password.trim()) return

            void login()
            return
        }

        if (
            !name.trim() ||
            !email.trim() ||
            !password.trim() ||
            !confirmation.trim() ||
            password !== confirmation
        ) {
            return
        }

        void create()
    }

    return (
        <main className="grid min-h-svh lg:grid-cols-[0.9fr_1.1fr]">
            <BrandPanel />

            <section className="flex min-h-svh items-center justify-center bg-background px-5 py-10 sm:px-8">
                <AuthCard
                    mode={mode}
                    name={name}
                    email={email}
                    password={password}
                    confirmation={confirmation}
                    error={error}
                    loading={loading}
                    onNameChange={setName}
                    onEmailChange={setEmail}
                    onPasswordChange={setPassword}
                    onConfirmationChange={setConfirmation}
                    onSubmit={handleSubmit}
                    onModeChange={changeMode}
                />
            </section>
        </main>
    )
}
