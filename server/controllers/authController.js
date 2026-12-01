const registerController = async (req,res) =>{
    try {

        
    } catch (error) {
        return res.send({
            success:false,
            message: "Error in registration",
            error
        })
    }
}


exports.registerController = registerController;