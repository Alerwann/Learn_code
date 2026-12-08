from app.db.mongo import get_mongo
from app.schemas.qcm import QcmAnswer, QcmIn
from pymongo.database import Database

DEFAULT_QCM: list[QcmIn] = [
    QcmIn(
        qcm_num_question="html-1",
        qcm_question="Est ce que le HTML suffit pour créer un site attrayant et interactif?",
        qcm_answer=[
            QcmAnswer(answer="Oui", is_correct=False),
            QcmAnswer(answer="Non", is_correct=True),
        ],
        subject_name="html",
    ),
    QcmIn(
        qcm_num_question="html-2",
        qcm_question="la balise <th> sert à : ",
        qcm_answer=[
            QcmAnswer(answer="Créer un thème", is_correct=False),
            QcmAnswer(
                answer="Définir le groupe de cellules définissant la première ligne d'un tableau",
                is_correct=False,
            ),
            QcmAnswer(answer="Cette balise n'existe pas", is_correct=False),
            QcmAnswer(
                answer="Définit une cellule d'un tableau comme entête", is_correct=True
            ),
        ],
        subject_name="html",
    ),
    QcmIn(
        qcm_num_question="html-3",
        qcm_question="La propriété alt doit être utilisé pour :",
        qcm_answer=[
            QcmAnswer(answer="Uniquement les images", is_correct=True),
            QcmAnswer(answer="Uniquement les vidéos", is_correct=False),
            QcmAnswer(
                answer="Les images, les vidéo et autres éléments qui nécessites que ce soit lu par un lecteur d'écran. Il est très importants pour rendre un site accessible.",
                is_correct=False,
            ),
        ],
        subject_name="html",
    ),
    QcmIn(
        qcm_num_question="html-4",
        qcm_question="Quelle est la différence entre les balises <ol> et <ul>",
        qcm_answer=[
            QcmAnswer(
                answer="<ol> est une balise pour faire une liste ordonée et permet de numéroter les éléments. ",
                is_correct=True,
            ),
            QcmAnswer(
                answer="<ol> signifie 'Origne List' pour définir une liste duquel les éléments sont issues. Alors que <ul> 'Ultimate List' qui indique le dernier élément d'une liste.",
                is_correct=False,
            ),
            QcmAnswer(
                answer="<ol> était utilisé dans les version précédentes d'HTML et a été remplacé par <ul> depuis HTML 5",
                is_correct=False,
            ),
        ],
        subject_name="html",
    ),
]


def seed_qcm(db: Database) -> None:
    collection = db["qcm"]
    collection.create_index("qcm_num_question", unique=True)

    for card in DEFAULT_QCM:
        data = card.model_dump(mode="json")
        collection.update_one(
            {"qcm_num_question": data["qcm_num_question"]},
            {"$setOnInsert": data},
            upsert=True,
        )


if __name__ == "__main__":
    mongo_db = next(get_mongo())
    seed_qcm(mongo_db)
