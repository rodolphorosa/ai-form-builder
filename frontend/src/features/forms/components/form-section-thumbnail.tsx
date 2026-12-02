import { Section } from "@/features/forms/types/form"
import FormItemThumbnail from "./form-item-thumbnail"
import { cn } from "@/lib/utils"

interface Props {
    section: Section
}

export default function FormSectionThumbnail({ section }: Props) {
    return (
        <div className="space-y-2">
            <div className="text-[8px] font-medium">
                {section.label}
            </div>

            <div className="flex flex-col gap-1">
                {section.items.map(item => (
                    <div 
                        key={item.id} 
                        className={cn(
                            "space-y-1",
                            item.type === "textarea" && " col-span-2"
                        )}
                    >
                        <div className="text-[6px] text-muted-foreground">
                            {item.label}
                        </div>
                        
                        <FormItemThumbnail item={item} />
                    </div>
                ))}
            </div>
        </div>
    )
}
