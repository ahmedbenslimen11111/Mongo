const mongoose = require('mongoose')

const contactDB=async()=>{
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.1')
        console.log('DB is connected')
    } catch (error) {
        console.log(error)
    }
}

module.exports = contactDB