<template>
    <div>
        <h1>Nombre: {{ nombre }}</h1>
        <h2>apellidos {{ apellidos }}</h2>
    </div>
</template>

<script>
export default {
    name: "DatosComponent",
    data() {
        return {
            nombre: "Asil",
            apellidos: "Galan Castro",
        };
    },
};
</script>

<style>
@import "../assets/css/estilo.css";
</style>
