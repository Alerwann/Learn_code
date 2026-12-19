from pydantic import BaseModel, ConfigDict


class RoleIn(BaseModel):
    role_name: str


class RoleOut(RoleIn):
    model_config = ConfigDict(from_attributes=True)
    role_id: int
