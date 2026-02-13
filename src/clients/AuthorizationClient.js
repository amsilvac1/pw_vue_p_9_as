import axios from 'axios'

const obtenerToken = (usuario, password) => {
  const respuesta = axios
    .get(
      `http://localhost:8082/auth/token?usuario=${usuario}&password=${password}`
    )
    .then((r) => r.data)

  return respuesta
}

export async function obtenerTokenFacade(usuario, password) {
  return await obtenerToken(usuario, password)
}
