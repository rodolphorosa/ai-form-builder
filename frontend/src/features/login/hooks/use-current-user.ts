import { authService } from "@/api/auth.service"
import { useRouter } from "@/i18n/navigation"
import { useQuery, useQueryClient } from "@tanstack/react-query"

export const authKeys = {
    all: ["auth"] as const,
    me: () => [...authKeys.all, "me"] as const,
}

export function useCurrentUser() {
    return useQuery({
        queryKey: authKeys.me(),
        queryFn: async () => {
            try {
                const response = await authService.getMe()
                return response.data
            } catch {
                return null
            }
        },
        retry: false,
        staleTime: 5 * 60 * 1000,
    })

}
