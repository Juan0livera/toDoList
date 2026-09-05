import Joi from 'joi';
//El orden no afecta el resultado del schema pero si hay colisión gana el más a la derecha ejemplo optional 
// y required si aparecen ambos gana el que esté más a la derecha, por defecto los campos son optional

export const tareasSchema = Joi.object  ({
    usuarioId : Joi.number().integer().positive().required(),
    titulo : Joi.string().min(3).max(100).required(),
    completada : Joi.boolean().default(false),
})



//   {
//     id: 3,
//     usuarioId: 102,
//     titulo: "Hacer ejercicio",
//     completada: false
//   },