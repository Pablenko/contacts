from simple_storage import SimpleStorage
from api import Contact


def test_empty_storage():
    storage = SimpleStorage()
    contacts = storage.get_contacts()
    assert contacts == []


def test_add_new_contact():
    storage = SimpleStorage()
    contact = Contact(name="John Doe", email="johndoe@gmail.com")
    new_count, updated_count = storage.save_contacts([contact])
    assert new_count == 1
    assert updated_count == 0


def test_update_existing_contact():
    storage = SimpleStorage()
    contact = Contact(name="John Doe", email="johndoe@gmail.com")
    _, _ = storage.save_contacts([contact])
    updated_contact = Contact(name="John Doe", email="johndoe2@gmail.com")
    new_count, updated_count = storage.save_contacts([updated_contact])
    assert new_count == 0
    assert updated_count == 1
    assert storage.get_contacts()[0].email == "johndoe2@gmail.com"
