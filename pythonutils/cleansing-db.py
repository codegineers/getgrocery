import pandas as pd
import csv 
from sqlalchemy import create_engine
import pandas.io.sql as psql

db_string = "postgres://postgres:REMs6”acetyl@103.227.177.160:5432/groceries"

db = create_engine(db_string, client_encoding='utf8')

data = psql.read_sql("SELECT id, name FROM \"Items\"", db)
#data = psql.read_sql("Items", db)

with open('Corrections.csv') as f:
    reader = csv.DictReader(f)
    for row in reader:
        #print(row['Pattern'])
        data.name = data.name.str.replace(row['Pattern'], row['Replace'], case=False)

print(data.describe())

data.name = data.name.str.replace(r'\,|\"|\;','')

data.name = data.name.str.replace(r'\`$','')
data.name = data.name.str.replace(r'\s\s+',' ')

data.name = data.name.str.strip()
data.name = data.name.str.title()

data = data.sort_values("name")

#data.name.to_csv('Popular-Mart-27-Jan-clean.csv', encoding='utf-8', index=False)
data.to_sql("ItemsCleansed", db, if_exists = 'replace')