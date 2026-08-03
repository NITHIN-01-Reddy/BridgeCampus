import multer from "multer";

import {

CloudinaryStorage

}

from "multer-storage-cloudinary";

import cloudinary

from "../config/cloudinary.js";

const storage=

new CloudinaryStorage({

cloudinary,

params:async(req,file)=>{

if(file.mimetype==="application/pdf"){

return{

folder:"bridgecampus_notes",

resource_type:"raw"

};

}

return{

folder:"bridgecampus_videos",

resource_type:"video"

};

}

});

export default multer({

storage

});