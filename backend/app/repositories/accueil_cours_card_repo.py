from app.schemas.accueil_cours_card import AccueilCoursCardIn, AccueilCoursCardOut
from bson import ObjectId
from bson.errors import InvalidId
from pymongo.database import Database


def _serialize_card(doc: dict) -> AccueilCoursCardOut:
    return AccueilCoursCardOut(
        id=str(doc["_id"]),
        nameCours=doc["nameCours"],
        why=doc["why"],
        where=doc["where"],
        how=doc["how"],
        rules=doc["rules"],
    )


def list_accueil_cours_cards(db: Database) -> list[AccueilCoursCardOut]:
    cursor = db["accueil_cours_cards"].find()
    return [_serialize_card(doc) for doc in cursor]


def create_accueil_cours_card(
    db: Database, payload: AccueilCoursCardIn
) -> AccueilCoursCardOut:
    result = db["accueil_cours_cards"].insert_one(payload.model_dump(mode="json"))
    created = db["accueil_cours_cards"].find_one({"_id": result.inserted_id})
    return _serialize_card(created)


def get_accueil_cours_card_by_id(
    db: Database, card_id: str
) -> AccueilCoursCardOut | None:
    try:
        oid = ObjectId(card_id)
    except InvalidId:
        return None
    doc = db["accueil_cours_cards"].find_one({"_id": oid})
    return _serialize_card(doc) if doc else None


def get_accueil_cours_card_by_nameCours(
    db: Database, nameCours: str
) -> AccueilCoursCardOut | None:
    name = nameCours.upper()
    doc = db["accueil_cours_cards"].find_one({"nameCours": name})
    return _serialize_card(doc) if doc else None
