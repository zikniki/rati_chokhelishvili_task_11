console.log('hello')

const fs = require("fs/promises");
const path = require("path");


async function main(){
    const pathName = await path.join(__dirname,"..", "message.txt")
    await fs.writeFile(pathName,"indexidan mtavar foldershi")
    let read = await fs.readFile(pathName,"utf-8")
    console.log(read)

    let revers = read.split('').reverse().join('')
    console.log(revers)
}

main()