from pydantic import BaseModel, ConfigDict


class AccueilCoursCardIn(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    nameCours: str
    why: str
    where: str
    how: str
    rules: str


class AccueilCoursCardOut(AccueilCoursCardIn):
    model_config = ConfigDict(from_attributes=True)

    id: str
    nameCours: str
    why: str
    where: str
    how: str
    rules: str
