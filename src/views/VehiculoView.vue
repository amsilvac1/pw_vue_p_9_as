<template>
<div>
  <h1>Vehículos</h1>
  <GuardarVehiculo />
  <ListarVehiculos />

</div>
</template>

<script>
import ListarVehiculos from '@/components/ListarVehiculos.vue'
import GuardarVehiculo from '@/components/GuardarVehiculo.vue';
export default {
  components: {
    ListarVehiculos,
    GuardarVehiculo

  }
}
</script>

<style>

</style>