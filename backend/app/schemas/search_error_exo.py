from pydantic import BaseModel, ConfigDict


class searchErrorIn(BaseModel):
    search_error_question: str
    search_error_response: int
    search_error_explication: str
    search_error_img: str
    subject_name: str


class SearchErrorOut(searchErrorIn):
    model_config = ConfigDict(from_attributes=True)

    search_error_id: int
