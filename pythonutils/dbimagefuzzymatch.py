import glob
from sqlalchemy import create_engine
from sqlalchemy import text
from sqlalchemy.sql import table, column, select
from fuzzywuzzy import fuzz
from fuzzywuzzy import process

images = glob.glob("../herokuserver/images/all/*.jpg")
images.sort()

db_string = "postgres://postgres:REMs6”acetyl@103.227.177.160:5432/groceries"
db = create_engine(db_string, client_encoding='utf8')

for image in images:
    imagename = image.replace("../herokuserver/images/all/", "")
    imagename = imagename.replace(".jpg", "")
    imagename = imagename.replace("'", "''")

    #print(imagename)
    query = text(f'SELECT id, \"name\" FROM \"Items\"'')
    #print(query)
    results = db.engine.execute(query)
    rows = results.fetchall()

    for row in rows:
        ratio = fuzz.partial_ratio(row.name, imagename)
        print(ratio)
