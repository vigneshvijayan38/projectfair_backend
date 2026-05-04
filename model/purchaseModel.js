const mongoose = require('mongoose')

const purchaseSchema = new mongoose.Schema({

    projectId:{
        type:String,
        required:true
    },

    buyerId:{
        type:String,
        required:true
    },

    ownerId:{
        type:String,
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    purchasedAt:{
        type:Date,
        default:Date.now
    }

})


const purchases = mongoose.model("purchases",purchaseSchema)

module.exports = purchases