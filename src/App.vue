<template>
  <div class="app">
    <router-view />
  </div>
</template>

<script>
export default {
  components: {},
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.app {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  font-family: Avenir, Helvetica, Arial, sans-serif;
}
</style>
