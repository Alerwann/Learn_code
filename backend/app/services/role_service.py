from app.protocols.role_protocol import RoleRepo
from app.schemas.role import RoleIn, RoleOut


class RoleNotFoundError(Exception):
    """Levée lorsqu'aucune balise ne correspond à l'identifiant demandé."""


class RoleService:
    def __init__(self, repository: RoleRepo) -> None:
        self._repository = repository

    def create(self, data: RoleIn) -> RoleOut:
        """Création d'un nouveau role"""
        cleaned = RoleIn(
            role_name=data.role_name.strip(),
        )
        if not cleaned.role_name:
            raise ValueError(" Aucun champs ne peut être vides")
        return self._repository.create(cleaned)

    def getAll(self) -> list[RoleOut]:
        """Liste tous les Roles"""
        return self._repository.get_all()

    def get_by_id(self, role_id: int) -> RoleOut:
        """Obtention d'un role par son ID"""
        role = self._repository.get_by_subject(role_id)
        if not role:
            raise RoleNotFoundError("Aucun role trouvé")
        return role

    def delete(self, role_id: int) -> bool:
        """Suppression d'un role existant"""
        if role_id < 0:
            raise ValueError("L'id doit être positif")
        deleted = self._repository.delete(role_id)
        if not deleted:
            raise ValueError(f"L'exercice {role_id} n'existe pas")
