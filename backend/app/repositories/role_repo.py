from typing import Any

from app.schemas.role import RoleIn, RoleOut


class SqlRoleRepo:
    """Repository de la table role"""

    def __init__(self, conn: Any) -> None:
        self._conn = conn

    def _to_out(self, row: dict[str, Any]) -> RoleOut:
        return RoleOut.model_validate(row)

    def create(self, data: RoleIn) -> RoleOut:
        sql = """INSERT INTO role (role_name) VALUES (%s)"""

        with self._conn.cursor() as cur:
            cur.execute(sql, (data.role_name))
            created_id = cur.lastrowid
        self._conn.commit()
        created = self.get_by_id(created_id)
        if created is None:
            raise RuntimeError("Échec de récupération après insertion dans role")
        return created

    def get_by_id(self, role_id: int):
        """Renvoie le role par id"""

        sql = """
                SELECT  
                    role_id,  
                    role_name,
                FROM role
                WHERE role_id=%s 
            """
        with self._conn.cursor() as cur:
            cur.execute(sql, (role_id,))
            rows = cur.fetchone()
        return [self._to_out(row) for row in rows]

    def get_all(self):
        """Renvoie l'ensemble des roles disponibles"""

        sql = """ SELECT role_name FROM role """
        with self._conn.cursor() as cur:
            cur.execute(sql)
            rows = cur.fetchall()
        return [self._to_out(row) for row in rows]

    def delete(self, role_id: int) -> bool:
        sql = "DELETE FROM role WHERE role_id = %s"
        with self._conn.cursor() as cur:
            cur.execute(sql, (role_id,))
            affected = cur.rowcount
        self._conn.commit()
        return affected > 0
