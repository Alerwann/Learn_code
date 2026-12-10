from app.db.mongo import get_mongo
from app.db.seed_accueil_card import seed_accueil_cards
from app.db.seed_accueil_cours_card import seed_accueil_cours_cards
from app.db.seed_qcm import seed_qcm


def initClassMongo():
    "fonction pour initialiser les classe de la db mongo"
    mongo_db = next(get_mongo())
    seed_accueil_cours_cards(mongo_db)
    seed_accueil_cards(mongo_db)
    seed_qcm(mongo_db)


if __name__ == "__main__":
    initClassMongo()
