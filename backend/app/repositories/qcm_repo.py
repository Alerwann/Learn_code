from app.schemas.qcm import QcmAnswer, QcmIn, QcmOut
from pymongo.database import Database


def _serialize_qcm(doc: dict) -> QcmOut:
    answer_list = [QcmAnswer.model_validate(answer) for answer in doc["qcm_answer"]]

    return QcmOut(
        id=str(doc["_id"]),
        qcm_num_question=doc["qcm_num_question"],
        qcm_question=doc["qcm_question"],
        qcm_answer=answer_list,
        subject_name=doc["subject_name"],
    )


def list_qcm(db: Database) -> list[QcmOut]:
    cursor = db["qcm"].find()
    return [_serialize_qcm(doc) for doc in cursor]


def get_accueil_qcm_by_subject_name(db: Database, subject_name: str) -> list[QcmOut]:
    name = subject_name.lower()
    cursor = db["qcm"].find({"subject_name": name})
    return [_serialize_qcm(doc) for doc in cursor]


def create_qcm(db: Database, payload: QcmIn) -> QcmOut:
    result = db["qcm"].insert_one(payload.model_dump(mode="json"))
    created = db["qcm"].find_one({"_id": result.inserted_id})
    return _serialize_qcm(created)
