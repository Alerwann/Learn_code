from app.db.mongo import get_mongo
from app.repositories.accueil_cours_card_repo import (
    AccueilCoursCardIn,
    AccueilCoursCardOut,
    create_accueil_cours_card,
    get_accueil_cours_card_by_id,
    get_accueil_cours_card_by_nameCours,
    list_accueil_cours_cards,
)
from fastapi import APIRouter, Depends, HTTPException, status
from pymongo.database import Database

router = APIRouter(prefix="/accueil-cours-cards", tags=["Accueil Cours Cards"])


@router.get("", response_model=list[AccueilCoursCardOut])
def get_cards(mongo_db: Database = Depends(get_mongo)) -> list[AccueilCoursCardOut]:  # noqa: B008
    return list_accueil_cours_cards(mongo_db)


@router.get("/{card_id}", response_model=AccueilCoursCardOut)
def get_card(
    card_id: str,
    mongo_db: Database = Depends(get_mongo),  # noqa: B008
) -> AccueilCoursCardOut:
    card = get_accueil_cours_card_by_id(mongo_db, card_id)
    if not card:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Carte introuvable"
        )
    return card


@router.get("/name/{nameCours}", response_model=AccueilCoursCardOut)
def get_card_by_name(
    nameCours: str,
    mongo_db: Database = Depends(get_mongo),  # noqa: B008
) -> AccueilCoursCardOut:
    card = get_accueil_cours_card_by_nameCours(mongo_db, nameCours)
    if not card:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Carte introuvable"
        )
    return card


@router.post(
    "", response_model=AccueilCoursCardOut, status_code=status.HTTP_201_CREATED
)
def post_card(
    payload: AccueilCoursCardIn,
    mongo_db: Database = Depends(get_mongo),  # noqa: B008
) -> AccueilCoursCardOut:
    return create_accueil_cours_card(mongo_db, payload)
