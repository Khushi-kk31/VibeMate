import uploadOnCloudinary from "../config/cloudinary.js"

export const sendMessage = async (req, res) => {
    try {
        let sender = req.userId
        let {receiver} = req.params
        let {message} = req.body
        let image;

        if(req.file){
            image = await uploadOnCloudinary(req.file);
        }

        

    } catch (error) {
        
    }
}