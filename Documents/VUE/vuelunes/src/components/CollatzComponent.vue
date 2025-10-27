<template>
    <div>
        <label for="">Introduce el Numero</label>
        <input type="text" v-model="numero" />
        <button v-on:click="Collatz()">Comprobar</button>

        <ul v-if="collatz.length > 0 || numero != null">
            <li v-for="numero in collatz" :key="numero">
                <span v-if="this.$filters.getParInpar(numero)" style="color: aqua"> {{ numero }}</span>
                <span v-else style="color: red">{{ numero }}</span>
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    name: "CollatzComponent",
    data() {
        return {
            numero: 0,
            collatz: [],
        };
    },
    methods: {
        Collatz() {
            this.collatz = [];
            var aux = this.numero;
            this.collatz.push(aux);
            while (aux !== 1) {
                console.log("eN EL WHILEE");

                if (aux % 2 === 0) {
                    aux = aux / 2;
                } else {
                    aux = aux * 3 + 1;
                }

                this.collatz.push(aux);
            }
        },
    },
};
</script>

<style></style>
