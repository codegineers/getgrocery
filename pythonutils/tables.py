import os
import sys
from sqlalchemy import Column, ForeignKey, Integer, String, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from sqlalchemy import create_engine
 
Base = declarative_base()

class SubCategories(Base):
    __tablename__ = 'SubCategories'

    id = Column(Integer, primary_key=True)
    name = Column(String(250))
    CategoryId = Column(Integer)
    createdAt = Column(DateTime)
    updatedAt = Column(DateTime)

class Items(Base):
    __tablename__ = 'Items'

    id = Column(Integer, primary_key=True)
    name = Column(String(250))
    image = Column(String(255))
    #SubCategoryId = Column(Integer)
    SubCategoryId = Column(Integer, ForeignKey('SubCategories.id'))
    SubCategory = relationship(SubCategories)
    createdAt = Column(DateTime)
    updatedAt = Column(DateTime)

class ShopItems(Base):
    __tablename__ = 'ShopItems'
    
    #ItemId = Column(Integer, primary_key=True)
    ItemId = Column(Integer, ForeignKey('Items.id'), primary_key=True)
    Item = relationship(Items)
    barCode = Column(String)
    price = Column(Integer)
    ShopId = Column(Integer, primary_key=True)
    vendorItemId = Column(Integer)
    createdAt = Column(DateTime)
    updatedAt = Column(DateTime)

class VendorSubCategories(Base):
    __tablename__ = 'VendorSubCategories'

    id = Column(Integer, primary_key=True)
    ShopId = Column(Integer)
    SubCategoryId = Column(Integer)
    vendorSubCategoryId = Column(String)
    createdAt = Column(DateTime)
    updatedAt = Column(DateTime)
 
# Create an engine that stores data in the local directory's
# sqlalchemy_example.db file.
engine = create_engine('postgres://postgres:REMs6”acetyl@103.227.177.160:5432/groceries')
#engine = create_engine('postgres://postgres:p@ssw0rd!@localhost/groceries', client_encoding='utf8')

# Create all tables in the engine. This is equivalent to "Create Table"
# statements in raw SQL.
Base.metadata.create_all(engine)