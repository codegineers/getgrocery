import glob
import fnmatch
import os

patterns = ["Ml","Litre","Ltr","Kg","G","Gm","Pc","Pcs",".."]

for pattern in patterns:
    photos = glob.glob("../herokuserver/images/all/* " + pattern + "*")

    for file in photos:
        print(file)
        os.rename(file, file.replace(" " + pattern, pattern))
