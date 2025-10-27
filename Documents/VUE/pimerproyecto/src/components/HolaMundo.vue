<template>
    <div>
        <h1>Mi primer Proyecto, que ilusión!!!!!</h1>
        <h2>mi nombre: {{ nombre }}</h2>
        <img src="../assets/images/paisaje.jpg" alt="" />
        <h2>mi edad: {{ edad }}</h2>
    </div>
</template>

<script>
export default {
    name: "HolaMundo",
    data() {
        return {
            nombre: "Asil",
            edad: 25,
        };
    },
};
</script>

<style>
h1 {
    color: aqua;
}
@import "../assets/css/estilo.css";
</style>
