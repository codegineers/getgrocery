import glob
from sqlalchemy import create_engine
from sqlalchemy import text
from sqlalchemy.sql import table, column, select

images = glob.glob("../herokuserver/images/all/*.jpg")

db_string = "postgres://postgres:REMs6”acetyl@103.227.177.160:5432/groceries"
db = create_engine(db_string, client_encoding='utf8')

for image in images:
    imagename = image.replace("../herokuserver/images/all/", "")
    imagename = imagename.replace(".jpg", "")
    imagename = imagename.replace("'", "''")

    #print(imagename)
    #query = text(f'SELECT id, \"name\" FROM \"Items\" WHERE \"image\" IS NULL AND \"name\" = \'{imagename}\'')
    query = text(f'SELECT id, \"name\" FROM \"Items\" WHERE \"name\" = \'{imagename}\'')
    #print(query)
    results = db.engine.execute(query)
    row = results.fetchone()

    if row != None :
        query = text(f'UPDATE \"Items\" SET \"image\" = \'{imagename}.jpg\' WHERE id={row.id}')
        db.engine.execute(query)
        print(row.id)

