# Contact application

## Tech stack

FastApi for BE and React with shadcn components for FE

## How to run

In order to start backend, please run following command in backend directory:

python3.x -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd src
python -m uvicorn --host=0.0.0.0 --port=8010 main:app

To run frontend, please run following commands in frontend directory:

npm install
npm run build
npm start dev

Website will be accessible at localhost:3000

You can use test data in testdata directory for contact upload.

## Running BE unit tests

Run command in backend directory:

pytest tests 

## Known issues

Because of lack of time i havent managed to:

- write FE unit tests