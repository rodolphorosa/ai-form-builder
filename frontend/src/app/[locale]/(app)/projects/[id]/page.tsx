import { ProjectPage } from "@/features/projects/components/project-page"

interface Props {
    params: Promise<{ id: string}>
}

export default async function Page({ params }: Props) {
    const { id } = await params
    
    return (
        <ProjectPage id={id} />
    )
}
