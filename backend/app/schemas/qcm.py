from pydantic import BaseModel, ConfigDict, Field, model_validator


class QcmAnswer(BaseModel):
    answer: str
    is_correct: bool


class QcmIn(BaseModel):
    qcm_num_question: str
    qcm_question: str
    qcm_answer: list[QcmAnswer] = Field(..., min_length=1)
    subject_name: str

    @model_validator(mode="after")
    def validate_correct_answer(self) -> "QcmIn":
        if not any(item.is_correct for item in self.qcm_answer):
            raise ValueError("Au moins une réponse doit être marquée comme correcte.")
        return self


class QcmOut(QcmIn):
    model_config = ConfigDict(from_attributes=True)

    qcm_id: int
