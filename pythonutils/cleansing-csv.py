import pandas as pd
import csv 

data = pd.read_csv('20180217-KP-Items.csv')

with open('Corrections.csv') as f:
    reader = csv.DictReader(f)
    for row in reader:
        #print(row['Pattern'])
        data.item = data.item.str.replace(row['Pattern'], row['Replace'], case=False)

#print(data.describe())

data.item = data.item.str.replace(r'\,|\"|\;','')

#data.item = data.item.str.replace(r'/\S{0}large/',' Large', case=False)
#data.item = data.item.str.replace(r'\"','')
#data.item = data.item.str.replace(r'\;','')
data.item = data.item.str.replace(r'\`$','')
data.item = data.item.str.replace(r'\s\s+',' ')

data.item = data.item.str.strip()
data.item = data.item.str.title()

data = data.sort_values("item");

data.item.to_csv('Popular-Mart-27-Jan-clean.csv', encoding='utf-8', index=False)
