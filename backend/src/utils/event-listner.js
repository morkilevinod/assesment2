const dataManagerEvents = require("./events");
const {readData, writeData} = require('./data-handler');
const {updateStats} = require('./stats');

//Listens when new item is added
dataManagerEvents.on("itemCreated", async (item) => {
    const data = await readData();
    data.push(item);

    //Writes data to file
    await writeData(data)

    //Updates stats
    await updateStats();

});