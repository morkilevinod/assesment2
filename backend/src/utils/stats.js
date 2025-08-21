const fs = require('fs').promises;
const path = require("path");
const cache = require("./cache");
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

//Reads stats
async function readStats() {
  if(!cache.has("stats")) {
    await updateStats();
  }
  return JSON.parse(cache.get("stats"));
}

//Updates stats
async function updateStats() {
  cache.clear();
  const raw = await fs.readFile(DATA_PATH, "utf8");
  const items = JSON.parse(raw);
  const stats = {
    total: items.length,
    averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
  };

  cache.set("stats", JSON.stringify(stats));
}

module.exports = { mean, readStats, updateStats };