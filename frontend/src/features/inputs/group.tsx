import { FC } from "react"
import { InputProps } from "@/types/inputs"
import { Group, Item } from "@/features/forms/types/form"
import { itemStrategies } from "../registry"

export const ItemGroup: FC<{group: Group}> = ({group}) => {
    const { id, label, description, items } = group

    return (
        <div>
            { items.map((it, index) => {
                const Component = itemStrategies[it.type]

                if(!Component) {
                    return (<div>Unsupported component.</div>)
                }
                
                return <Component item={it} /> 
            }) }
        </div>
    )
}
