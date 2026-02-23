const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gymBackend')
.then(() => console.log('DB connection successful!')).catch(err=>{
  console.log(err)
});