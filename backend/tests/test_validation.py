import pytest
from api import Contact, is_email_valid, is_name_valid
from validation import validate_csv_data


def test_is_mail_validation():
    valid_email = "john@gmail.com"
    assert is_email_valid(valid_email) == valid_email


def test_is_mail_validation_invalid():
    invalid_email = "johngmail.com"
    with pytest.raises(ValueError):
        is_email_valid(invalid_email)


def test_is_name_validation():
    valid_name = "John Doe"
    assert is_name_valid(valid_name) == valid_name


def test_is_name_validation_invalid():
    invalid_name = ""
    with pytest.raises(ValueError):
        is_name_valid(invalid_name)


def test_invalid_contact_creation():
    with pytest.raises(ValueError):
        Contact(name="", email="invalidemail")


def test_validate_csv_data():
    assert [Contact(name = "John Doe", email="johndoe@gmail.com")] == validate_csv_data([{"name": "John Doe", "email": "johndoe@gmail.com"}])


def test_validate_csv_data_invalid_dict():
    assert None == validate_csv_data([{"asd": "John Doe", "email": "johndoe@gmail.com"}])


def test_validate_csv_data_invalid_dict_fields():
    assert None == validate_csv_data([{"name": "John Doe", "email": "jgmail.com"}])
