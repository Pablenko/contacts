from istorage import IStorage
from api import Contact


class SimpleStorage(IStorage):
    def __init__(self):
        self.contacts = dict()

    def get_contacts(self) -> list[Contact]:
        return [Contact(name=name, email=email) for name, email in self.contacts.items()]

    def save_contacts(self, contacts: list[Contact]) -> tuple[int, int]:
        new_count, updated_count = 0, 0
        for contact in contacts:
            if contact.name in self.contacts:
                self.contacts[contact.name] = contact.email
                updated_count += 1
            else:
                self.contacts[contact.name] = contact.email
                new_count += 1
        return new_count, updated_count
