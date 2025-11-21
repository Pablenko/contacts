import csv


def read_file_content(file_content: bytes) -> list[dict]:
    decoded_content = file_content.decode('utf-8').splitlines()
    reader = csv.DictReader(decoded_content)
    data = [row for row in reader]
    return data
