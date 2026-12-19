from pydantic import BaseModel, ConfigDict


class UserIn(BaseModel):
    user_pseudo: str
    user_email: str
    user_password: str
    user_status: bool
    user_role: int


class UserOut(UserIn):
    model_config = ConfigDict(from_attributes=True)
    user_id = int
