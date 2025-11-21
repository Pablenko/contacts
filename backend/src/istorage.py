from api import Contact
from abc import ABC, abstractmethod


class IStorage(ABC):
    @abstractmethod
    def get_contacts(self) -> list[Contact]:
        pass

    @abstractmethod
    def save_contacts(self) -> tuple[int, int]:
        pass
