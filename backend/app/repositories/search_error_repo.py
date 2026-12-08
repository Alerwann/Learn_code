from typing import Any

from app.schemas.search_error_exo import SearchErrorOut, searchErrorIn


class SqlSearchErrorRepo:
    def __init__(self, conn: Any) -> None:
        self._conn = conn

    def _to_out(self, row: dict[str, Any]) -> SearchErrorOut:
        return SearchErrorOut.model_validate(row)

    def create(self, data: searchErrorIn) -> SearchErrorOut:
        sql = """
            INSERT INTO search_error_exo (
                search_error_question,
                search_error_response,
                search_error_explication,
                search_error_img,
                subject_name
            )
            VALUES (%s, %s, %s, %s)
        """
        params = (
            data.search_error_question,
            data.search_error_response,
            data.search_error_explication,
            data.search_error_img,
            data.subject_name,
        )
        with self._conn.cursor() as cur:
            cur.execute(sql, params)
            created_id = cur.lastrowid
        self._conn.commit()
        created = self.get_by_id(created_id)
        if created is None:
            raise RuntimeError(
                "Échec de récupération après insertion dans search_error_exo"
            )
        return created

    def get_by_id(self, search_error_id: int):
        """Renvoie la liste des exos de recherche d'erreur par id"""

        sql = """
                SELECT  
                    search_error_id,  
                    search_error_question,
                    search_error_response,
                    search_error_explication,
                    search_error_img,
                    subject_name
                FROM search_error_exo
                WHERE search_error_id=%s 
            """
        with self._conn.cursor() as cur:
            cur.execute(sql, (search_error_id,))
            rows = cur.fetchall()
        return [self._to_out(row) for row in rows]

    def get_by_subject(self, subject_name: str):
        """Renvoie la liste des exos de recherche d'erreur par sujet"""

        sql = """
            SELECT  
                search_error_id,    
                search_error_question,
                search_error_response,
                search_error_explication,
                search_error_img,
                subject_name 
            FROM search_error_exo
            WHERE subject_name=%s 
        """
        with self._conn.cursor() as cur:
            cur.execute(sql, (subject_name,))
            rows = cur.fetchall()
        return [self._to_out(row) for row in rows]

        def updateCategory(self, data: searchErrorIn) -> SearchErrorOut:
            sql = """
                UPDATE search_error_exo
                SET
                    search_error_question,
                    search_error_response,
                    search_error_explication,
                    search_error_img,
                    subject_name
                WHERE search_error_id = %s
            """
            params = (
                data.search_error_question,
                data.search_error_response,
                data.search_error_explication,
                data.search_error_img,
                data.subject_name,
            )

            with self._conn.cursor() as cur:
                cur.execute(sql, params)
                affected = cur.rowcount
            self._conn.commit()
            if affected == 0:
                return None
            return self.get_by_id(data.search_error_id)

    def delete(self, search_error_id: int) -> bool:
        sql = "DELETE FROM search_error_exo WHERE search_error_id = %s"
        with self._conn.cursor() as cur:
            cur.execute(sql, (search_error_id,))
            affected = cur.rowcount
        self._conn.commit()
        return affected > 0
