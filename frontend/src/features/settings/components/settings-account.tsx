import { Button } from "@/components/ui/button"
import { SettingsGroup } from "./settings-group"
import { SettingsInput } from "./settings-input"
import { SettingsSection } from "./settings-section"

export function SettingsAccount() {
    return (
        <SettingsSection
            title="Conta"
            description="Gerencie suas informações pessoais e credenciais de acesso."
            render={() => (
                <>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <SettingsInput
                            id="username"
                            label="Nome de usuário"
                            placeholder="Seu nome de usuário"
                            autoComplete="username"
                        />

                        <SettingsInput
                            id="email"
                            label="E-mail"
                            type="email"
                            placeholder="seu@email.com"
                            autoComplete="email"
                        />
                    </div>

                    <SettingsGroup
                        title="Alterar senha"
                        description="Defina uma nova senha para sua conta."
                        render={() => (
                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                <SettingsInput
                                    id="new-password"
                                    label="Nova senha"
                                    type="password"
                                    placeholder="Digite sua nova senha"
                                    autoComplete="new-password"
                                />

                                <SettingsInput
                                    id="confirm-password"
                                    label="Confirmar nova senha"
                                    type="password"
                                    placeholder="Confirme sua nova senha"
                                    autoComplete="new-password"
                                />
                            </div>
                        )}
                    />

                    <SettingsGroup
                        title="Excluir conta"
                        description="Exclua permanentemente sua conta e todos os dados associados. Essa ação não poderá ser desfeita."
                        titleClassName="text-destructive"
                        render={() => (
                            <Button
                                type="button"
                                variant="destructive"
                                className="w-fit"
                            >
                                Excluir minha conta
                            </Button>
                        )}
                    />
                </>
            )}
        />
    )
}