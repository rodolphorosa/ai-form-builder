import { useQuery } from "@tanstack/react-query";
import { formService } from "../api/form.service";

export default function useForms() {
    return useQuery({
        queryKey: ['forms'],
        queryFn: () => formService.getAll()
    })
}
