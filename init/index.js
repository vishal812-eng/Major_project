const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');

const mongo_Url = 'mongodb://127.0.0.1:27017/wanderlust';

main().then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB:", err);
});

async function main(){
    await mongoose.connect(mongo_Url);
}

const initDB = async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj,owner:'6a1da3d6a4c02dfa7ab36bc1'}));
    await Listing.insertMany(initData.data);
    console.log("Database initialized with sample data");
}
initDB();