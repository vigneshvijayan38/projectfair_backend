const purchases = require('../model/purchaseModel')

exports.addPurchaseController = async(req,res)=>{

    console.log("inside addPurchaseController");

    console.log(req.body);

    console.log(req.payload);

    const buyerId = req.payload

    const {
        projectId,
        ownerId,
        amount
    } = req.body

    try {

        const existingPurchase =
            await purchases.findOne({
                buyerId,
                projectId
            })

        if(existingPurchase){

            res.status(406).json("Project already purchased")

        }

        else{

            const newPurchase = new purchases({
                projectId,
                buyerId,
                ownerId,
                amount
            })

            await newPurchase.save()

            res.status(200).json(newPurchase)

        }

    }

    catch(error){

        console.log(error);

        res.status(401).json(error)

    }

}

exports.checkPurchaseController = async(req,res)=>{

    const buyerId = req.payload

    const { projectId } = req.params

    try {

        const existingPurchase =
            await purchases.findOne({
                buyerId,
                projectId
            })

        if(existingPurchase){

            res.status(200).json(true)

        }

        else{

            res.status(200).json(false)

        }

    }

    catch(error){

        res.status(401).json(error)

    }

}