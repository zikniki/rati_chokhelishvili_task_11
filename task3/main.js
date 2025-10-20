// 3) შექმენი ფოლდერი ამ ფოლდერში გქონდეს 6 ფაილი. 3 ფაილის გაფართოვება უნდა იყოს .txt. 3 ფაილის გაფართოვება უნდა იყოს .js. 
// შენ უნდა იპოვო ,ისეთი ფაილები, რომლის გაფართოვებაცაა .txt და ისინი ჩწერო საერთო all.txt-ში

const fs = require("fs/promises")
const path = require("path")

async function main(){
    let pathName = path.join(__dirname, "testfolder")
    let allFiles = await fs.readdir(pathName)
    console.log(allFiles)

    let txtFiles = allFiles.filter(el => el.endsWith(".txt"))

    console.log(txtFiles)
    let allTxt = ""

    for(let item of txtFiles){
        let txtPathName = path.join(pathName, item)
        let readTxt = await fs.readFile(txtPathName, "utf-8")
        console.log(readTxt)
        allTxt += readTxt + " "
    }

    await fs.writeFile("alltxt.txt", allTxt)
    let readAllTxt = await fs.readFile("alltxt.txt", "utf-8")
    console.log(readAllTxt)
    

}

main()


