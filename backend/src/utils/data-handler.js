const path = require("path");
const DATA_PATH = path.join(__dirname, '../../../data/items.json');
const fs = require('fs').promises;

const readData = async () => {
    const raw = await fs.readFile(DATA_PATH);
    return JSON.parse(raw);
}

const writeData = async (data) => {
    await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
}

module.exports = {
    readData,
    writeData
}