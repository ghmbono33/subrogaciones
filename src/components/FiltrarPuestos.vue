<template>
  <!-- a-modal es necesario para que se muestre el modal confirm al borrar el filtro -->
  <a-modal></a-modal>
  <br />
  <div class="componente-inline-listado">
    <!-- Selección del colaborador a desvincular, solo editable cuando es una nueva solicitud -->
    <b>Colaborador/a:</b>
    <a-select
      v-model:value="st.gb.colaborador"
      show-search
      style="width: 420px; margin-left: 25px"
      :options="st.gb.colaboradores"
      :loading="st.gb.colaboradores.length === 0"
      :filter-option="filterOption"
      @change="handleChange"
      :notFoundContent="''"
    ></a-select>
  </div>
</template>

<!-- ------------------------------------------------------------------- -->
<script setup>
import { FileSearchOutlined } from '@ant-design/icons-vue';
// Pinia
import { useStore } from '../stores/store';

const st = useStore();

const filterOption = (input, option) => {
  // Filtramos opciones del combo que contengan el texto introducido
  return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0;
};

const handleChange = (value) => {
  st.getPuestos();
  debugger;
  st.getFechaDocAdicional();
};
</script>

<!-- ------------------------------------------------------------------- -->
<style scoped>
.btn-getdata {
  width: 160px;
  margin-left: 85px;
  margin-top: -7px;
}
.btn-clean {
  width: 60px;
  margin-left: 20px;
  background-color: rgb(222, 87, 38) !important;
  border-color: red !important;
}
.btn-getdata svg {
  margin-top: -12px;
}
</style>
