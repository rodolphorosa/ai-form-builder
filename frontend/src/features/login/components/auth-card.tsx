import { ArrowRight, Astroid, Mail, UserRound } from "lucide-react"
import { useTranslations } from "next-intl"
import { FormEvent } from "react"
import { TextInput } from "./text-input"
import { Label } from "@/components/ui/label"
import { PasswordInput } from "./password-input"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Mode } from "../types/types"


interface LoginProps {
    mode: Mode
    name: string
    email: string
    password: string
    confirmation: string
    error: string | null
    loading: boolean
    onNameChange: (value: string) => void
    onEmailChange: (value: string) => void
    onPasswordChange: (value: string) => void
    onConfirmationChange: (value: string) => void
    onSubmit: (event: FormEvent<HTMLFormElement>) => void
    onModeChange: (mode: Mode) => void
}

export function AuthCard({
    mode,
    name,
    email,
    password,
    confirmation,
    error,
    loading,
    onNameChange,
    onEmailChange,
    onPasswordChange,
    onConfirmationChange,
    onSubmit,
    onModeChange,
}: LoginProps) {
    const isLogin = mode === "login"
    const errors = useTranslations("Errors")

    return (
        <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Astroid className="size-5" />
                </div>

                <span className="text-lg font-semibold tracking-tight">
                    Smart Form Builder
                </span>
            </div>

            <div className="rounded-2xl border bg-card p-7 shadow-sm sm:p-9">
                <div className="mb-8 flex flex-col gap-2">
                    <h2 className="text-2xl font-semibold tracking-tight">
                        {isLogin ? "Bem-vindo de volta" : "Crie sua conta"}
                    </h2>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                        {isLogin
                            ? "Entre para acessar seus projetos e formulários."
                            : "Preencha seus dados para começar a criar formulários."}
                    </p>
                </div>

                <form onSubmit={onSubmit} className="flex flex-col gap-5">
                    {!isLogin && (
                        <TextInput
                            id="name"
                            label="Nome"
                            value={name}
                            onChange={onNameChange}
                            placeholder="Seu nome"
                            icon={<UserRound className="size-4" />}
                        />
                    )}

                    <TextInput
                        id="email"
                        label="E-mail"
                        type="email"
                        value={email}
                        onChange={onEmailChange}
                        placeholder="seu@email.com"
                        icon={<Mail className="size-4" />}
                    />

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Senha</Label>

                        <PasswordInput
                            id="password"
                            value={password}
                            onChange={onPasswordChange}
                            placeholder="Digite sua senha"
                        />
                    </div>

                    {!isLogin && (
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="confirmation">
                                Confirme sua senha
                            </Label>

                            <PasswordInput
                                id="confirmation"
                                value={confirmation}
                                onChange={onConfirmationChange}
                                placeholder="Digite sua senha novamente"
                            />
                        </div>
                    )}

                    {error && (
                        <Alert variant="destructive">
                            <AlertTitle>
                                {errors(
                                    isLogin
                                        ? "login failed"
                                        : "user creation failed"
                                )}
                            </AlertTitle>

                            <AlertDescription>
                                {error}
                            </AlertDescription>
                        </Alert>
                    )}

                    <Button
                        type="submit"
                        className="mt-1 h-11 w-full"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Spinner />
                                {isLogin ? "Entrando..." : "Criando conta..."}
                            </>
                        ) : (
                            <>
                                {isLogin ? "Entrar" : "Criar conta"}
                                <ArrowRight className="size-4" />
                            </>
                        )}
                    </Button>
                </form>

                <div className="mt-7 border-t pt-6 text-center text-sm text-muted-foreground">
                    {isLogin ? (
                        <>
                            Não tem uma conta?{" "}
                            <button
                                type="button"
                                onClick={() => onModeChange("create")}
                                className="font-medium text-primary transition-colors hover:underline"
                            >
                                Criar conta
                            </button>
                        </>
                    ) : (
                        <>
                            Já tem uma conta?{" "}
                            <button
                                type="button"
                                onClick={() => onModeChange("login")}
                                className="font-medium text-primary transition-colors hover:underline"
                            >
                                Entrar
                            </button>
                        </>
                    )}
                </div>
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground">
                Ao continuar, você terá acesso ao seu espaço de criação de formulários.
            </p>
        </div>
    )
}