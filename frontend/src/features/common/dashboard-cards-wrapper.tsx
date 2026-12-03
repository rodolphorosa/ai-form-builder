import { ReactNode } from "react";

export function DashboardCardsWrapper({ children }: { children: ReactNode }) {
    return (
        <div
            className="
                grid 
                grid-cols-1 
                sm:grid-cols-2 
                xl:grid-cols-4 
                gap-4 
                items-stretch
            "
        >
            {children}
        </div>
    )
}
