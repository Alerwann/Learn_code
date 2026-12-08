from app.protocols.search_error_protocol import SearchErrorRepo
from app.schemas.search_error_exo import SearchErrorOut, searchErrorIn


class SearchErrorNotFoundError(Exception):
    """Levée lorsqu'aucune balise ne correspond à l'identifiant demandé."""


class SearchErrorService:
    def __init__(self, repository: SearchErrorRepo) -> None:
        self._repository = repository

    def create_search_exo(self, data: searchErrorIn) -> SearchErrorOut:
        cleaned = searchErrorIn(
            search_error_question=data.search_error_question.strip(),
            search_error_response=data.search_error_response,
            search_error_explication=data.search_error_explication.strip(),
            search_error_img=data.search_error_img.strip(),
            subject_id=data.subject_id,
        )
        if (
            not cleaned.search_error_question
            or not cleaned.search_error_response
            or not cleaned.search_error_img
            or not cleaned.subject_id
        ):
            raise ValueError(" Aucun champs ne peut être vides")
        return self._repository.create(cleaned)

    def getBySubject(self, subject_name: str) -> list[SearchErrorOut]:
        exos = self._repository.get_by_subject(subject_name)
        if not exos:
            raise SearchErrorNotFoundError("Aucun recherche lerreur pour ce sujet")
        return exos

    def getById(self, search_error_id: int) -> list[SearchErrorOut]:
        if search_error_id < 0:
            raise SearchErrorNotFoundError("L'id doit être strictement positif")
        exos = self._repository.get_by_id(search_error_id)
        if not exos:
            raise SearchErrorNotFoundError("Aucune définition dans cette catégorie")
        return exos

    def updateSearchExo(self, data: SearchErrorOut) -> SearchErrorOut:
        if not data:
            raise ValueError("Aucune données reçue")
        cleaned = SearchErrorOut(
            search_error_id=data.search_error_id,
            search_error_question=data.search_error_question.strip(),
            search_error_response=data.search_error_response,
            search_error_explication=data.search_error_explication.strip(),
            search_error_img=data.search_error_img.strip(),
            subject_name=data.subject_name,
        )

        if (
            cleaned.search_error_id < 0
            or not cleaned.search_error_question
            or not cleaned.search_error_response
            or not cleaned.search_error_explication
            or not cleaned.search_error_img
            or not cleaned.subject_name
        ):
            raise ValueError("Données incomplètes")
        update = self._repository.updateCategory(cleaned)
        if update is None:
            raise ValueError(f"L'exercie {cleaned.def_name} n'existe pas")
        return update

    def deleteSearchExo(self, search_error_id: int) -> None:
        if search_error_id < 0:
            raise ValueError("L'id doit être positif")
        deleted = self._repository.delete(search_error_id)
        if not deleted:
            raise ValueError(f"L'exercice {search_error_id} n'existe pas")
