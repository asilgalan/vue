<template>
    <div>
        <h1>Par o impar</h1>
        {{ numerocaja }}

        <div>
            <h1>El numero generado por el boton es</h1>
            <h3 v-if="numero % 2 == 0 && numero != 0">{{ numero }} Par</h3>
            <h3 v-else-if="numero % 2 != 0 && numero != 0">{{ numero }} Impar</h3>
        </div>

        <button v-on:click="numeroRamdo()">Sacar ramdon</button>

        <label for="">
            <input type="text" v-model="numerocaja" />
        </label>
    </div>
</template>

<script>
export default {
    name: "ParImparComponent",
    data() {
        return {
            numero: 0,
            numerocaja: 0,
        };
    },
    methods: {
        numeroRamdo() {
            this.numero = Math.round(Math.random(1) * 100);
        },
    },
};
</script>

<style></style>
