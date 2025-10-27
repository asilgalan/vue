<template>
    <div>
        <label for="">Introduce un numero</label>
        <input type="number" v-model="numero" />

        <button v-on:click="tablaMultiplicar">Generar tabla</button>
        <div v-for="nume in resultado" :key="nume" v-html="nume"></div>
    </div>

    <div>
        <h1>Con directivas</h1>
        <label for="">Con directivas el numero</label>
        <input type="text" v-model="numeroDirectivas" />

        <ul v-if="numeroDirectivas != 0">
            <li v-for="value in contador" :key="value">
                <span style="color: red">{{ value }} X {{ numeroDirectivas }} = {{ value * numeroDirectivas }}</span>
            </li>
        </ul>
    </div>

    <div>
        <h1>Con filtros</h1>

        <label for="">Para filtros</label>
        <input type="number" v-model="filtroNumero" />
        <div v-if="this.filtroNumero != 0" v-html="this.$filters.getOperacion(filtroNumero)"></div>
    </div>
</template>

<script>
export default {
    name: "TablaMultiplicar",
    data() {
        return {
            numero: 0,
            filtroNumero: 0,
            contador: 10,
            numeroDirectivas: 0,
            resultado: [],
        };
    },
    methods: {
        tablaMultiplicar() {
            for (let i = 1; i <= 10; i++) {
                this.resultado.push("<span style='color:red'>" + i + " X " + this.numero + " =" + i * this.numero + "</span>");
            }
        },
    },
};
</script>

<style></style>
