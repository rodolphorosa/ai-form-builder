import { useTranslations } from "next-intl";
import { Form } from "../types/form";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CircleAlertIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
    form: Form
    open: boolean
    onOpenChange: (open: boolean) => void
    onDelete: () => void
}

export function DeleteForm({ form, open, onOpenChange, onDelete }: Props) {
    const i18nCommon = useTranslations("Common")

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-lg">
                        Excluir formulário?
                    </DialogTitle>
                </DialogHeader>

                <p>
                    <span>Tem certeza que deseja excluir</span>
                    <span>{" "}</span>
                    <span className="font-semibold">
                        {form.name}
                    </span>
                    <span>{"?"}</span>
                </p>

                <p className="text-muted-foreground">
                    O formulário poderá ser restaurado da lixeira 
                    a qualquer momento os próximos 30 dias. 
                    Após esse período, ele será excluído definitivamente.
                </p>

                <DialogFooter>
                    <DialogClose 
                        render={
                            <Button variant="outline">
                                {i18nCommon("cancel")}
                            </Button>
                        }
                    />
                    <Button variant="destructive" onClick={onDelete}>
                        {i18nCommon("delete")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )

}