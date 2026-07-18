const monogoose = require('mongoose')

const connectDB = async()=>{
    try{
        await monogoose.connect('mongodb+srv://prachipratap401_db_user:reyansh2006@cluster0.cqd7g8e.mongodb.net/bookstore?appName=Cluster0')
        console.log('db connected')
    }
    catch(error){
        console.error('mongodb connection failed',error)
        process.exit(1)
    }
}
module.exports = connectDB