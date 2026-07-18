const monogoose = require('mongoose')

const BookSchema = new monogoose.Schema({
    title:{
        type:String,
        require:[true,'book title is require'],
        trim: true,
        maxLength :[100,'atmost 100 characters only']
    },
    author:{
        type:String,
        require:[true,'author name is requie'],
        trim: true,
       

    },
    year:{
         type:Number,
        require:[true,'publishing is is requie'],
        min:[1000,'year must be atlest 1000'],
        max:[new Date().getFullYear(),"year connot be in the future"]


    },
    creatAt:{
        type:Date,
        default:Date.now()

    }
})
module.exports = monogoose.model('book',BookSchema)