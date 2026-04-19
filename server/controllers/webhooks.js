import { Webhook } from "svix";
import User from "../modules/user.js";

//Api controller function to manage clerk user with database
export const clerkWebhooks = async (req,res) =>{
    try{

//create a svix instance with clerk webhok scret
const whook = new Webhook (process.env.CLERK_WEBHOOK_SECRET)

//VERIFING HEADER
    await whook.verify(JSON.stringify(req.body),{
        "svix-id": req.headers ["svix-id"],
        "svix-timestamp" : req.headers ["svix-timestamp"],
        "svix-signature" : req.headers ["svix-signature"],
    })
// getting data from requerst body
const {data,type} = req.body
// switchcase for difrent events
switch (type) {
    case 'user.created':{

        const userData = {
        _id:data.id,
        email : data.email_addresses[0].email_address,
        name : data.first_name +""+ data.last_name,
        image : data.image_url,
        resume : ''
        }
        await User.create(userData)
        res.json({})
        breake;
    }

    case 'user.updated':{
        const userData = {
            email : data.email_addresses[0].email_address,
            name : data.first_name +""+ data.last_name,
            image : data.image_url,
            }
await User.findByIdAndUpdate(data.id, userData)
res.json({})
breake;
    }

    case 'user.deleted':{

        await User.findByIdAndDelete(data.id)
        res.json({})
        breake;
    }
    default:
        break;
}

    } catch (error ){
    
console.log(error.message);
res.json({success:false,message:"webhooks errar"})

    }
}