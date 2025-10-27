<template>
    <div>
        <h1>Ciclo de vida {{ mensaje }}</h1>
    </div>

    <button v-on:click="cambiarMensaje()">Cambiar</button>
</template>

<script>
export default {
    name: "CicloVida",
    data() {
        return {
            mensaje: "hoy es viernes",
        };
    },
    methods: {
        cambiarMensaje() {
            this.mensaje = "Hoy se sale!!!!";
            console.log("YESS");
        },
        mounted() {
            console.log("Component Mounted");
        },
        created() {
            console.log("Component created");
        },
        updated() {
            console.log("Component updated");
        },
        onMounted() {
            console.log("Component onMounted");
        },
    },
};
</script>

<style></style>
