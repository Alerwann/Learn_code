from app.db.mysql import get_db
from app.protocols.search_error_protocol import SearchErrorRepo
from app.repositories.search_error_repo import SqlSearchErrorRepo
from app.schemas.search_error_exo import SearchErrorOut, searchErrorIn
from app.services.search_error_service import (
    SearchErrorNotFoundError,
    SearchErrorService,
)
from fastapi import APIRouter, Depends, HTTPException, status
from pymysql.connections import Connection

router = APIRouter(prefix="/searcherror", tags=["searcherror"])


def get_search_error_service(db: Connection = Depends(get_db)) -> SearchErrorService:  # noqa: B008
    repository: SearchErrorRepo = SqlSearchErrorRepo(db)
    return SearchErrorService(repository)


# @router.get("", response_model=list[SearchErrorOut])
# def list_def(
#     service: SearchErrorService = Depends(get_search_error_service),
# ) -> list[SearchErrorOut]:
#     return service.getAllDef()


@router.get("/subject/{subject_name}", response_model=list[SearchErrorOut])
def getDefByCategory(
    subject_name: str,
    service: SearchErrorService = Depends(get_search_error_service),  # noqa: B008
) -> SearchErrorOut:
    try:
        return service.getBySubject(subject_name)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc)
        ) from exc
    except SearchErrorNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        ) from exc


@router.get("/{search_error_id}", response_model=SearchErrorOut)
def getById(
    search_error_id: int,
    service: SearchErrorService = Depends(get_search_error_service),  # noqa: B008
) -> SearchErrorOut:
    try:
        return service.getById(search_error_id)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc)
        ) from exc
    except SearchErrorNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        ) from exc


@router.post("", response_model=SearchErrorOut, status_code=status.HTTP_201_CREATED)
def create_def(
    playload: searchErrorIn,
    service: SearchErrorService = Depends(get_search_error_service),  # noqa: B008
) -> SearchErrorOut:
    try:
        return service.create_search_exo(playload)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc)
        ) from exc


@router.put("/{search_error_id}", response_model=SearchErrorOut)
def update_search_exo(
    search_error_id: int,
    playload: searchErrorIn,
    service: SearchErrorService = Depends(get_search_error_service),  # noqa: B008
):
    try:
        return service.updateSearchExo(playload)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc)
        ) from exc
    except SearchErrorNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        ) from exc


@router.delete("/{search_error_id}", status_code=status.HTTP_204_NO_CONTENT)
def deleteSearchExo(
    search_error_id: int,
    service: SearchErrorService = Depends(get_search_error_service),  # noqa: B008
) -> None:
    try:
        service.deleteSearchExo(search_error_id)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc)
        ) from exc
    except SearchErrorNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        ) from exc
