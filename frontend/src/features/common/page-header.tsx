import { ReactNode } from "react"

interface Props {
    children: ReactNode
    className?: string
}

const classnames = `
    flex 
    flex-col 
    gap-4 
    border-b 
    pb-5 
    sm:flex-row 
    sm:items-center 
    sm:justify-between
`
export function PageHeader({ children }: Props) {
    return (
        <div className={classnames}>
            {children}
        </div>
    )
}
