// 1)შექმენი 2 ფოლდერი 3 ფაილი, წაშალე მარტო ფოლდერები. შეამომწე lstat-ის მეშვეობით
const fs = require("fs/promises");
const path = require("path");

async function main() {
  const info = await fs.readdir(__dirname);
  console.log(info);

  for (let item of info) {
    const fullPath = path.join(__dirname, item);
    const stats = await fs.lstat(fullPath);

    if (!stats.isFile()) {
      await fs.rmdir(fullPath);
    }
  }
}

main()





