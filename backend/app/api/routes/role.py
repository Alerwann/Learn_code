from app.db.mysql import get_db
from app.protocols.role_protocol import RoleRepo
from app.repositories.role_repo import SqlRoleRepo
from app.schemas.role import RoleIn, RoleOut
from app.services.role_service import RoleNotFoundError, RoleService
from fastapi import APIRouter, Depends, HTTPException, status
from pymysql.connections import Connection

router = APIRouter(prefix="/role", tags=["role"])


def get_role_service(db: Connection = Depends(get_db)) -> RoleService:  # noqa: B008
    repository: RoleRepo = SqlRoleRepo(db)
    return RoleService(repository)


@router.post("", response_model=RoleOut, status_code=status.HTTP_201_CREATED)
def create_balise(
    payload: RoleIn,
    service: RoleService = Depends(get_role_service),  # noqa: B008
) -> RoleOut:
    try:
        return service.create(payload)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc


@router.delete("/{role_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete(
    role_id: int,
    service: RoleService = Depends(get_role_service),  # noqa: B008
) -> None:
    try:
        service.delete(role_id)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc
    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        ) from exc


@router.get("/{role_id}", response_model=RoleOut)
def getById(
    role_id: int,
    service: RoleService = Depends(get_role_service),  # noqa: B008
) -> RoleOut:
    try:
        return service.getById(role_id)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc)
        ) from exc
    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        ) from exc
