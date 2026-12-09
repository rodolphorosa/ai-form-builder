from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from uuid import UUID

from src.database.session import get_db
from src.database.models.user import User
from src.schemas.project import ProjectResponse
from src.schemas.form import FormResponse
from src.schemas.requests import ProjectRequest, UpdateProjectRequest
from src.services.projects import ProjectService
from src.services.forms import FormService

from src.api.deps import get_current_user

router = APIRouter(prefix="/projects", tags=["Projects"])

@router.get('')
def get_projects(
    current_user: User = Depends(get_current_user), 
    db: Session = Depends(get_db)
):
    service = ProjectService(db)

    result = service.get_by_user(user=current_user)
    
    return { 
        "data": [ProjectResponse.from_model(project, count) for project, count in result]
    }


@router.get('/archived')
def get_archived(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    service = ProjectService(db)

    result = service.get_archived(user=current_user)

    return { 
        "data": [ProjectResponse.from_model(project, count) for project, count in result]
    }


@router.get('/deleted')
def get_deleted(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    service = ProjectService(db)

    result = service.get_deleted(user=current_user)

    return {
        "data": [ProjectResponse.from_model(project, count) for project, count in result]
    }


@router.get('/{id}')
def get_project(
    id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    service = ProjectService(db)

    project = service.get_by_id(id=id, user=current_user)

    return { "data":  ProjectResponse.from_model(project) }


@router.post('')
def create(
    data: ProjectRequest, 
    current_user: User = Depends(get_current_user), 
    db: Session = Depends(get_db)
):
    service = ProjectService(db)

    project = service.create(current_user, data.name, data.description)

    return { "data": ProjectResponse.from_model(project) }


@router.patch('/{id}')
def update(
    id: UUID,
    data: UpdateProjectRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    service = ProjectService(db)

    project = service.update(id=id, user=current_user, request=data)

    return { "data": ProjectResponse.from_model(project) }


@router.get('/{id}/forms')
def get_project_forms(
    id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    service = FormService(db)

    forms = service.get_forms_by_project(project_id=id, user=current_user)

    return { "data": [FormResponse.from_model(form) for form in forms] }