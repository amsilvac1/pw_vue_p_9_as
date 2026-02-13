<template>
  <div>
    <h1>Lista de Vehículos</h1>
    <table class="tabla-vehiculos">
<thead>
    <tr>
        <th>Marca</th>
        <th>Modelo</th>
        <th>Chasis</th>
        <th>Fecha de Matriculación</th>
        <th>Fecha de fabricación</th>
    </tr>
</thead>
<tbody>
    <tr v-for="vehiculos in vehiculo" :key="vehiculos">
       <td>{{ vehiculos.id }}</td>
        <td>{{ vehiculos.marca }}</td> 
         
            <td>{{ vehiculos.chasis }}</td>
                <td>{{ vehiculos.fechaMatriculacion }}</td>
                    <td><button>eliminar</button></td>
    </tr>
</tbody>
    </table>
  </div>
</template>

<script>
import { listarAutosFacade } from '@/clients/VehiculoClients';
export default {
data() {
    return {
        vehiculos: []
    }
}, methods:{
    async listarVehiculos() {
        const token = localStorage.getItem('token');
        const respuesta = await listarAutosFacade(token);
        this.vehiculos = respuesta;
}
}
}
</script>

<style>
.tabla-vehiculos {
  width: 100%;

}
</style>