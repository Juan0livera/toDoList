let listaTareas = [
  {
    id: 1,
    usuarioId: 101,
    titulo: "Estudiar Express",
    completada: false
  },
  {
    id: 2,
    usuarioId: 101,
    titulo: "Practicar JavaScript",
    completada: true
  },
  {
    id: 3,
    usuarioId: 102,
    titulo: "Hacer ejercicio",
    completada: false
  },
  {
    id: 4,
    usuarioId: 103,
    titulo: "Comprar alimentos",
    completada: true
  },
  {
    id: 5,
    usuarioId: 102,
    titulo: "Leer documentación de Node.js",
    completada: false
  }
];



// creamos la tarea
//The JavaScript spread operator (...) copies all or part of an existing array or object into another array or object.
// en los parametros usamos datos y no req porque no es el request completo
export const createTarea = ( datos ) => {
  const ultimaTarea = listaTareas.at(-1);
      
  const idNuevo = ultimaTarea.id + 1;

  const tareaNueva = { id: idNuevo, ...datos };
    
  listaTareas.push(tareaNueva);

  return tareaNueva;
}


export const getAllTareas = () => {
  return listaTareas;
}

export const getTareaById = (id) => {
  return listaTareas.find(t => t.id == id);
}
 

export const modificarTareasPorId = (id, datos) =>{
  const tareaActual = listaTareas.find(t => t.id == id);

  if(tareaActual){
    Object.assign(tareaActual, datos);   // object.Assign copia las propiedades de un objeto a otro.
  } else {
    throw new Error("No se encontro la tarea")
  }
  return tareaActual;

}

export const remplazarTareaPorId = (id, datos) => {
  const indice = listaTareas.findIndex(t => t.id == id);
  const encontro = indice != -1
  const tareaActual = {id, ...datos};

  if(encontro){
    listaTareas[indice] = tareaActual;
  } else {
    listaTareas.push(tareaActual);
  }

  return tareaActual;
}


export const deleteTareaPorId = (id) => {
  const resultado = listaTareas.filter(t => t.id != id);
  listaTareas = resultado;
}