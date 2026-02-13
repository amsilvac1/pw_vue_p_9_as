<template>
  <div class="formulario">
    <h2>Inicio de sesión</h2>
    <div class="campos">
      <label for="">Usuario</label>
      <input v-model="usuario" type="text" />

      <label for="">Password</label>
      <input v-model="password" type="password" />

      <label for="">Rol</label>
      <input v-model="rol" type="text" />

      <label for="">Token</label>
      <input v-model="token" type="text" />
    </div>

    <button @click="login()">Generar</button>
    <div v-if="mensaje">{{ mensaje }}</div>
  </div>
</template>

<script>
import { obtenerTokenFacade } from '@/clients/AuthorizationClient'
export default {
  data() {
    return {
      usuario: '',
      password: '',
      rol:'',
      token: null,
      mensaje: '',
    }
  },
  methods: {
    async login() {
      const token = await obtenerTokenFacade(this.usuario, this.password)
      console.log('Token:', token)
      if (token && token.accessToken) {
        this.mensaje = 'Login exitoso'
        localStorage.setItem('token', token.accessToken)
        localStorage.setItem('estaAutenticado', true)
        this.$router.push({ name: 'todas' })
      } else {
        this.mensaje = 'Las credenciales osn incorrectas'
      }
    },
  },
}
</script>

<style scoped>
.formulario {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 300px;
  margin: auto;
}

.campos {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
}
</style>
