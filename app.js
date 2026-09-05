import express, { json } from 'express';
import * as listaTareas from './src/models/listaTareas.model.js';
// import { validateMiddelware } from './src/middlewares/validate.middleware.js';
import { tareasSchema } from './src/validations/tarea.schema.js';
import  { middleWareBodyTareas}   from './src/middlewares/validate.middleware.js';
const app = express();
const port = 7500;

app.use(json());
/*


8.agregar validaciones en CreateTareaController del body.
9.agregar validaciones de usuario del body? mismo codigo?
10.GENERADOR DE MIDDELWARE.

*/

const CreateTareasController = (req, res) => {
    
    // console.log(req);
    // validar los datos del body con un schema joi
    const { body } = req
    const tareaNueva = listaTareas.createTarea(body);
    console.log(tareaNueva);

    return res.status(201).json({
        tareaNueva 
    });
}



const getAllTareasController = (req, res) => {
    const lista = listaTareas.getAllTareas();

    return res.status(200).json({
        lista
    })
}

// const getTareaController = ( req, res) => {
//     const {id } = req.params
//     const tarea = listaTareas.getTareaByID();
// }

const modificarTareaController = (req,  res) => {
    const { id } = req.params
    //Sacá la propiedad body de req y guardala en una variable llamada datos.
    const  {  body : datos }  = req

    console.log(req.params);
    
    const tareaModificada = listaTareas.modificarTareasPorId(id, datos);
    console.log(tareaModificada);
    return res.status(200).json({
        tareaModificada
    })
}

const remplazarTareaController = (req, res) => {
    const { id } = req.params

    
    const { body : datos } = req
    const tareaRemplazada = listaTareas.remplazarTareaPorId(id, datos);
    console.log(tareaRemplazada);
    return res.status(200).json({
        tareaRemplazada
    })
}

const deleteTareaController = (req, res) => {
    const { id } = req.params;
    listaTareas.deleteTareaPorId(id);
    return res.status(204).send();
}


//rutas
app.get("/tareas", getAllTareasController);

app.post( "/tareas", middleWareBodyTareas, CreateTareasController);

app.put("/tareas/:id", remplazarTareaController)

app.patch("/tareas/:id", modificarTareaController)

app.delete("/tareas/:id", deleteTareaController)




app.listen(port, () => {
    console.log(`API REST ESTA ESCUCHANDO EL PUERTO ${port}`)
})
