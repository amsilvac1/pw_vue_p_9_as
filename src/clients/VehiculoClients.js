import axios from 'axios'

const listarAutos = async (token) => {
  const respuesta = await axios.get('http://localhost:8082/vehiculo/listar', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return respuesta.data
}

const agregarAuto = async (auto, token) => {
  const respuesta = await axios.post('http://localhost:8082/vehiculo/agregar', auto, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return respuesta.data
}

const eliminarAuto = async (id, token) => {
  const respuesta = await axios.delete(`http://localhost:8082/vehiculo/eliminar/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return respuesta.data
}

export async function listarAutosFacade(token) {
  return await listarAutos(token)
}

export async function agregarAutoFacade(auto, token) {
  return await agregarAuto(auto, token)
}

export async function eliminarAutoFacade(id, token) {
  return await eliminarAuto(id, token)
}