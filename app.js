import express, { json } from 'express';
import * as listaTareas from './src/models/listaTareas.model.js';


const app = express();
const port = 7500;

app.use(json());
/*
2.agregar validates
3.agregar middelwares de usuario, tareas, validate.
4.cambiar a nodemon
5.crear variable de postman
6.Instalar paquete JWT. npm install jsonwebtoken
7. instalar dotenv (con npm i)
*/

const CreateTareasController = (req, res) => {
    
    // console.log(req);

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


//RUTAS del CRUD

//falta un controller.

app.get("/tareas", getAllTareasController);

app.post( "/tareas", CreateTareasController);

app.put("/tareas/:id", remplazarTareaController)

app.patch("/tareas/:id", modificarTareaController)

app.delete("/tareas/:id", deleteTareaController)




app.listen(port, () => {
    console.log(`API REST ESTA ESCUCHANDO EL PUERTO ${port}`)
})
