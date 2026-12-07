import { authService } from "@/api/auth.service";
import { useRouter } from "@/i18n/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLogout() {
    const queryClient = useQueryClient()
    const router = useRouter()

    return useMutation({
        mutationFn: () => authService.logout(),
        onSettled: () => {
            queryClient.clear()
            router.replace("/login")
        }
    })
}
