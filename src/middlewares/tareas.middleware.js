import { tareasSchema } from "../validations/tarea.schema.js"

const middleWareBodyTareas = (req, res, next) => {

    const body = req.body

    const {error, value} = tareasSchema.validate(body, {abortEarly : false});

    if(error){
        return res.status(400).json({
            error: error.details[0].message
        })
    }
    
    console.log('body', body)
    console.log('value', value)
    req.body = value;
    next();

}


export default middleWareBodyTareas;