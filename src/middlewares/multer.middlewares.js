import multer from "multer"
// multer part  to bring npm multer{disk Storage}
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp")
  },
  filename: function (req, file, cb) {
   
    cb(null, file.originalname)
  }
})

// const upload = multer({ storage: storage })

export const upload = multer({
    storage,
})