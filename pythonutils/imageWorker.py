import os, glob
import csv
from fuzzywuzzy import fuzz
from fuzzywuzzy import process
from shutil import copyfile

path = '/Users/kp/Documents/Dev/groceries/herokuserver/images/all'

with open('/Users/kp/Documents/Dev/groceries/pythonutils/Popular-Mart-27-Jan-clean.csv', 'r') as csvfile:
    reader = csv.reader(csvfile)
    directory = "/Users/kp/Documents/Dev/images"
    count = 0

    for row in reader:
        for filename in os.listdir(path):

            sourcefile = filename.replace(".jpg", "")

            ratio = fuzz.partial_ratio(row[0], sourcefile)

            if(ratio >= 90 and "/" not in row[0]):
                count = count + 1
                src = os.path.join(path, sourcefile + ".jpg")
                dest = os.path.join(directory, row[0] + ".jpg")
                print(row[0] + " Matches with " + sourcefile)

                try:
                    copyfile(src, dest)
                except:
                    print("error")

                #os.rename(fileNamePath, newPath)

    #                print string.replace(filename, ".jpg", "") + " Match " + row[1]


    print(count)
