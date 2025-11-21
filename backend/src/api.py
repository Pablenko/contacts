from typing import Annotated
from pydantic import BaseModel, AfterValidator


def is_name_valid(name: str) -> str:
    if len(name) == 0:
        raise ValueError("Name cannot be empty")
    return name


def is_email_valid(email: str) -> str:
    if "@" not in email or "." not in email.split("@")[-1]:
        raise ValueError(f"Invalid email format: {email}")
    return email


class Contact(BaseModel):
    name: Annotated[str, AfterValidator(is_name_valid)]
    email: Annotated[str, AfterValidator(is_email_valid)]


class ContactResponse(BaseModel):
    contacts: list[Contact]


class UploadFileResponse(BaseModel):
    reason: str
    newCount: int
    updatedCount: int
