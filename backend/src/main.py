from fastapi import FastAPI, UploadFile, Depends, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi_pagination import Page, add_pagination, paginate
from api import Contact, UploadFileResponse
from simple_storage import SimpleStorage
from logger import logger
from csv_utils import read_file_content
from validation import validate_csv_data


app = FastAPI()
add_pagination(app)

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # allow React app origin
    allow_credentials=True,
    allow_methods=["*"],   # allow all HTTP methods
    allow_headers=["*"],   # allow all headers
)

storage_manager = SimpleStorage()

def get_storage_manager():
    return storage_manager


@app.post("/uploadfile", status_code=201)
async def upload_file_handler(file: UploadFile, response: Response, storage_manager: SimpleStorage = Depends(get_storage_manager)) -> UploadFileResponse:
    logger.info(f"Received file: {file.filename} of type {file.content_type}")
    content = await file.read()
    logger.debug(f"File size: {len(content)} bytes")
    data = read_file_content(content)
    validated_data = validate_csv_data(data)
    if validated_data:
        new_count, updated_count = storage_manager.save_contacts(validated_data)
        return UploadFileResponse(reason="File uploaded successfully", newCount=new_count, updatedCount=updated_count)
    else:
        response.status_code = 400
        return UploadFileResponse(reason="File is empty or invalid", newCount=0, updatedCount=0)


@app.get("/contacts")
async def get_contacts(storage_manager: SimpleStorage = Depends(get_storage_manager)) -> Page[Contact]:
    logger.info(f"Received get contacts request")
    users = storage_manager.get_contacts()
    print(users)
    return paginate(users)
