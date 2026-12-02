import { InputProps } from "@/types/inputs"
import { FC } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { EditableLabel, EditableText } from "./common"

import { Option } from "@/features/forms/types/form"
import { OptionsEditor } from "../form/option-editor"

export const CheckboxInput: FC<InputProps> = ({ item, editable, onChange }) => {

    const options = item.options ?? []

    return (
        <div className="flex flex-col gap-1 w-full">
            <EditableLabel 
                label={item.label} 
                required={item.required} 
                editable={editable} 
                onChange={(value) => onChange?.(["label"], value)}
            />
            {!editable && (
                <div className="flex flex-col gap-1">
                    {options?.map((option: Option) => {
                        return (
                            <div className="flex flex-row gap-2 items-center text-sm">
                                <Checkbox className="h-4" id={option.value} name={option.value} disabled={editable} />
                                <EditableText text={option.label} placeholder="Nova opção" editable={editable}/>
                            </div>
                        )
                    })}
                </div>
            )}
            {editable && (
                <OptionsEditor 
                    options={options} 
                    type="checkbox" 
                    onAdd={(option) => {
                        onChange?.(["options"], [...options, option])
                    }}

                    onDelete={(option) => {
                        onChange?.(["options"], [...options.filter(op => op.value !== option.value)])
                    }}

                    onEdit={(option) => {
                        onChange?.(
                            ["options"],
                            [...options.map(op => (op.value == option.value ? option : op))]
                        )
                    }}

                    onSort={(sorted) => onChange?.(["options"], sorted)}
                />
            )}
        </div>
    )
}