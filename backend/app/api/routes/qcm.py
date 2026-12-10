from app.db.mongo import get_mongo
from app.repositories.qcm_repo import (
    QcmIn,
    QcmOut,
    create_qcm,
    get_accueil_qcm_by_subject_name,
    list_qcm,
)
from fastapi import APIRouter, Depends, HTTPException, status
from pymongo.database import Database

router = APIRouter(prefix="/qcm", tags=["qcm"])


@router.get("", response_model=list[QcmOut])
def get_cards(mongo_db: Database = Depends(get_mongo)) -> list[QcmOut]:  # noqa: B008
    return list_qcm(mongo_db)


@router.get("/subject/{subject_name}", response_model=list[QcmOut])
def get_card_by_name(
    subject_name: str,
    mongo_db: Database = Depends(get_mongo),  # noqa: B008
) -> QcmOut:
    card = get_accueil_qcm_by_subject_name(mongo_db, subject_name)
    if not card:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Carte introuvable"
        )
    return card


@router.post("", response_model=QcmOut, status_code=status.HTTP_201_CREATED)
def post_card(
    payload: QcmIn,
    mongo_db: Database = Depends(get_mongo),  # noqa: B008
) -> QcmOut:
    return create_qcm(mongo_db, payload)
