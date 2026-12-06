import { SettingsBlockProps } from "../types/types"
import { SettingsBlock } from "./settings-block"

export function SettingsSection({
    title,
    description,
    render,
}: SettingsBlockProps) {
    return (
        <section className="flex flex-col gap-4 rounded-lg border p-4">
            <SettingsBlock
                title={title}
                description={description}
                titleClassName="text-base"
                render={() => <></>}
            />

            {render()}
        </section>
    )
}
