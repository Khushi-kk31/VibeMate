import multer from "multer"

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public') //The first argument is for errors
        //  (set to null because everything is working fine)
    },
    filename: (req, file, cb) => {
        const uniqueFileName = `${Date.now()}-${file.originalname}`
        cb(null, uniqueFileName)
        // It determines what the saved file should be named on server.
    }
})

export const upload = multer({storage})