import { ReactNode } from "react";

export function AppContent({ children }: { children: ReactNode }) {
    return (
        <div className="
            mx-auto
            flex 
            w-full 
            max-w-6xl
            flex-col 
            gap-8
            overflow-y-auto
            scrollbar-none
            p-4 
            sm:p-6 
            lg:p-8
        ">
            {children}
        </div>
    )
}
