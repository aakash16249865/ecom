import mongoose from "mongoose";
 
const db = mongoose.createConnection("mongodb://localhost:27017/Ecom");
db.once('open',() => console.log("Database successfully connected"));
db.on('error',(err) => console.log(`database not connected: ${err.message}`));
 
export default db;