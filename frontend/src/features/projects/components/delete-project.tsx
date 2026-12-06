import { Button } from "@/components/ui/button"
import { 
    Dialog, 
    DialogClose, 
    DialogContent, 
    DialogFooter, 
    DialogHeader, 
    DialogTitle 
} from "@/components/ui/dialog"
import { Project } from "@/features/forms/types/form"
import { CircleAlertIcon } from "lucide-react"
import { useTranslations } from "next-intl"

interface Props {
    project: Project
    open: boolean
    onOpenChange: (open: boolean) => void
    onDelete: () => void
}

export function DeleteProject({ project, open, onOpenChange, onDelete }: Props) {
    const i18nCommon = useTranslations("Common")
    
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-lg">
                        Excluir projeto?
                    </DialogTitle>
                </DialogHeader>

                <p className="text-base">
                    <span>Tem certeza que deseja excluir</span>
                    <span>{" "}</span>
                    <span className="font-semibold">
                        {project.name}
                    </span>
                    <span>{"?"}</span>
                </p>

                <div 
                    className="
                        flex 
                        flex-row 
                        align-top 
                        gap-4 
                        p-2 
                        bg-red-600/10
                        dark:bg-red-400/10
                        text-red-600
                        dark:text-red-400
                        border 
                        border-red-600/10
                        dark:border-red-400/20
                        rounded-sm
                    "
                >
                    <CircleAlertIcon />
                    <span>
                        Todos os formulários desse projeto também serão excluídos!
                    </span>
                </div>

                <p className="text-muted-foreground">
                    O projeto poderá ser restaurado da lixeira 
                    a qualquer momento os próximos 30 dias. 
                    Após esse período, ele será excluído definitivamente.
                </p>

                <DialogFooter>
                    <DialogClose render={
                        <Button variant="outline">
                            {i18nCommon("cancel")}
                        </Button>
                    }/>
                    <Button variant="destructive" onClick={onDelete}>
                        {i18nCommon("delete")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
