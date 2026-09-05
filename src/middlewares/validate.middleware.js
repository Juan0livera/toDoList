import { tareasSchema } from "../validations/tarea.schema.js";

const validateMiddleware = (schema, validar) => {
    
    return (req, res, next) => {
 
        const objValidar = req[validar];
        const {error, value} = schema.validate(objValidar, {abortEarly : false});
        
        if(error){
			return res.status(400).json({error: error.details[0].message})
        }

        req[validar] = value;
        next();
    }
}


export const middleWareBodyTareas = validateMiddleware(tareasSchema, "body" );