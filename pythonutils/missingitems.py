from tables import Base, SubCategories, Items, ShopItems, VendorSubCategories
import csv 

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import datetime

def findOrCreateSubCategory(vendorItem):
    print('findOrCreateSubCategory')
    vendorSubCategory = session.query(VendorSubCategories).\
        filter_by(vendorSubCategoryId=vendorItem['Category2ID']).first()

    if vendorSubCategory is None:
        return 1
    else:
        return vendorSubCategory.SubCategoryId

def findShopItem(vendorItem):
    return session.query(ShopItems).\
        filter_by(vendorItemId=vendorItem['ItemID']).first()
    
def createNewItem(vendorItem, subCategoryId):
    print("createNewItem")
    item = Items(name=vendorItem['Item'], SubCategoryId=subCategoryId, createdAt=datetime.now(), updatedAt=datetime.now())
    session.add(item)
    session.commit()

    return item

def createNewShopItem(vendorItem, item):
    print("createNewShopItem")

    shopItem = ShopItems(ShopId=3, ItemId=item.id, vendorItemId=vendorItem['ItemID'], barCode=vendorItem['Barcode'], price=vendorItem['Price'], createdAt=datetime.now(), updatedAt=datetime.now())

    session.add(shopItem)
    session.commit()

    return shopItem

print("imported")

engine = create_engine('postgres://postgres:REMs6”acetyl@103.227.177.160:5432/groceries', client_encoding='utf8')
#engine = create_engine('postgres://postgres:p@ssw0rd!@localhost/groceries', client_encoding='utf8')
Base.metadata.bind = engine

DBSession = sessionmaker(bind=engine)
session = DBSession()

with open('180210-KP-MissingItems.csv', encoding='utf-8') as f:
    reader = csv.DictReader(f, delimiter =';')
    for row in reader:
        print(row['ItemID'])

        if findShopItem(row) is None:
            print("No Item")
            subCategory = findOrCreateSubCategory(row)
            item = createNewItem(row, subCategory)
            shopItem = createNewShopItem(row, item)
        else:
            print("item Exists")


        #data.name = data.name.str.replace(row['Pattern'], row['Replace'], case=False)

#print (item.name)

