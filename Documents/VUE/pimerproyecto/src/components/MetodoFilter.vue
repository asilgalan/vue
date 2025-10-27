<template>
    <div>
        <h1>Metodo Filter</h1>
        <ul>
            <li v-for="num in numeros" :key="num">numero: {{ num }} Doble: {{ $filters.getNumeroDoble(num) }}</li>
        </ul>
        <ul>
            <li v-for="nom in nombres" :key="nom">
                {{ $filters.mayuscula(nom) }}
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    data() {
        return {
            numeros: [55, 22, 44, 33, 22, 64],
            nombres: ["asil", "drake", "alaia", "kiara"],
        };
    },
};
</script>

<style></style>
