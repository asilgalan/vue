<template>
    <div>
        <ul id="Menu">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/cine">Cine</router-link></li>
            <li><router-link to="/Musica">Musica</router-link></li>
            <li><router-link to="/ciclovida">Ciclo de vida</router-link></li>
            <li><router-link to="/directivas">Directivas</router-link></li>
            <li><router-link to="/parimpar">Par impar</router-link></li>
            <li><router-link to="/propiedadesConmutadas">Propiedades </router-link></li>
            <li><router-link to="/filters">Filters </router-link></li>
        </ul>
    </div>
</template>

<script>
export default {
    name: "MenuComponent",
};
</script>

<style></style>
