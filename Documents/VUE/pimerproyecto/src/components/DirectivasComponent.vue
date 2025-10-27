<template>
    <div>
        <h1>Ejemplo directivas</h1>
        <h3>Numero : {{ $data }}</h3>
        <label>
            <input type="text" v-model="numero" />
        </label>
        <label>
            <input type="text" v-model="nombre" />
        </label>
        <label for="">add a array</label>
        <input type="text" v-model="addArray" />

        <button v-on:click="nuevaSerie()">Añadir jaj</button>

        <h3 v-if="numero > 0">Positivo</h3>
        <h3 v-else-if="numero < 0">Negativo</h3>
        <h3 v-else>Cero</h3>
        <ul v-if="miArray.length > 0">
            <li v-for="pol in miArray" :key="pol">
                {{ pol }}
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    name: "DirectivasComponent",

    data() {
        return {
            numero: 0,
            nombre: "Alumno",
            miArray: ["Hola", "Adios", "Bye", "Asil", "YES"],
            addArray: "",
        };
    },

    methods: {
        nuevaSerie() {
            this.miArray.push(this.addArray);
        },
    },
};
</script>

<style></style>
