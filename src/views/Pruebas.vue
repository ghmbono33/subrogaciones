<template>
  <a-table :columns="columns" :data-source="data" row-key="id" />
</template>

<script setup>
import { ref } from 'vue';

const columns = [
  {
    title: 'Nombre',
    dataIndex: 'nombre',
    key: 'nombre',
    sorter: (a, b) => a.nombre.localeCompare(b.nombre), // esta columna es ordenable
  },
  {
    title: 'Edad',
    dataIndex: 'edad',
    key: 'edad',
    // esta no es ordenable (si quieres, también puedes hacerla)
  },
];

const data = ref([
  { id: 1, nombre: 'Juan', edad: 32 },
  { id: 2, nombre: 'Ana', edad: 25 },
  { id: 3, nombre: 'Luis', edad: 40 },
]);
</script>
