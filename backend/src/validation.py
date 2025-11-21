from typing import Optional
from api import Contact
from logger import logger


def validate_csv_data(input_data: list[dict]) -> Optional[list[Contact]]:
    validated_contacts = []
    for row in input_data:
        try:
            contact = Contact(name=row["name"], email=row["email"])
            validated_contacts.append(contact)
        except ValueError as e:
            logger.error(f"Invalid data in row {row}: {e}")
            return None
        except KeyError as e:
            logger.error(f"Missing required field {e} in row {row}")
            return None
    return validated_contacts
