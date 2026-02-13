<template>
  <div class="formulario">
    <label for="">Token</label>
    <input v-model="token" type="text" />
    <label for="">Marca</label>
    <input v-model="marca" type="text" />
    <label for="">Modelo</label>
    <input v-model="modelo" type="text" />
    <label for="">Chasis</label>
    <input v-model="chasis" type="text" />
    <div>
    <label for="">Fecha de Matriculación</label>
    <label for="">Fecha de Fabricación</label>
    <input v-model="fechaMatriculacion" type="date" />
    <input v-model="fechaFabricacion" type="date" />
    </div>
    <button @click="guardarVehiculo">Guardar</button>
  </div>
</template>

<script>
import { agregarAutoFacade } from '@/clients/VehiculoClients';
export default {
    data() {
        return {
    marca: '',
    modelo: '',
    chasis: '',
    fechaMatriculacion: '',
    fechaFabricacion: '',

        }
}, 
methods: {
    async guardarVehiculo() {
        const token = localStorage.getItem('token');
        const vehiculo = {
            marca: this.marca,
            modelo: this.modelo,
            chasis: this.chasis,
            fechaMatriculacion: this.fechaMatriculacion,
            fechaFabricacion: this.fechaFabricacion
        };
        const respuesta = await agregarAutoFacade(vehiculo, token);
    }
}
}
</script>


<style>
.formulario {
  display: flex;
  flex-direction: column;
  max-width: 400px;
  margin: 0 auto;
}

.formulario label {
  margin-top: 10px;
  font-weight: bold;
}

.formulario input {
  padding: 8px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.formulario button {
  margin-top: 20px;
  padding: 10px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.formulario button:hover {
  background-color: #45a049;
}
</style>