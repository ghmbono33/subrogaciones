<template>
  <!-- a-modal es necesario para que se muestre el modal confirm al borrar el filtro -->
  <a-modal></a-modal>

  <div class="componente-inline-listado">
    <b>Sociedad:</b>
    <a-select
      v-model:value="st.gb.sociedad"
      :options="st.gb.optSociedades"
      placeholder="Sociedad"
      @change="seleccionarSociedad"
      style="width: 220px; margin-left: 15px"
    ></a-select>

    <b style="margin-left: 20px">Ud. Organizativa:</b>
    <a-select
      v-model:value="st.gb.uo"
      :options="st.gb.optUOs"
      placeholder="Unidad Organizativa"
      @change="seleccionarUO"
      style="width: 300px; margin-left: 15px"
    ></a-select>

    <b style="margin-left: 20px">División Personal:</b>
    <a-select
      v-model:value="st.gb.divisionPersonal"
      :options="st.gb.optDivisionesPersonal"
      placeholder="División de Personal"
      style="width: 265px; margin-left: 15px"
    ></a-select>
    <a-checkbox v-model:checked="st.gb.soloPdtesFirma" style="margin-left: 20px">Solo Pendientes Firmar</a-checkbox>

    <!-- Botón para eliminar los filtros -->
    <a-button
      @click="limpiarFiltroBusqueda"
      title="Eliminar Filtro Búsqueda"
      class="btn-clean"
      type="primary"
      size="normal"
      shape="round"
    >
      &nbsp;&nbsp;&nbsp;
      <template #icon>
        <DeleteFilled style="position: relative; top: -2px" />
      </template>
    </a-button>

    <!-- Botón de búsqueda para recargar la tabla/rejilla -->
    <a-button @click="st.getColaboradores()" class="btn-getdata" type="primary" size="large" shape="round">
      &nbsp;&nbsp;&nbsp; Buscar
      <template #icon>
        <FileSearchOutlined style="position: relative; top: -2px" />
      </template>
    </a-button>
    <Loader :loading="st.loading" style="margin-left: 30px" />
  </div>
  <br />
  <div class="componente-inline-listado">
    <span v-if="st.gb.optColaboradores.length > 0">
      <b>Colaborador/a:</b>
      <a-select
        v-model:value="st.gb.filtroColaborador"
        show-search
        style="width: 360px; margin-left: 25px"
        :options="st.gb.optColaboradores"
        :filter-option="filterOption"
        :notFoundContent="''"
      ></a-select>
    </span>

    <!-- :loading="st.gb.optColaboradores.length === 0" -->
    <!-- @change="handleChange" -->
  </div>
</template>

<script setup>
import { Modal } from 'ant-design-vue';
import { DeleteFilled, FileSearchOutlined } from '@ant-design/icons-vue';
import { useRouter } from 'vue-router';
const router = useRouter();

// Pinia
import { useStore } from '../stores/store';

const st = useStore();
const actualizarCombos = async (actualizarUOS = false) => {
  if (actualizarUOS) {
    await st.getUOSSociedad();
  }
  await st.getDivisionesPersonal();
};
const seleccionarSociedad = () => {
  st.gb.uo = '';
  st.gb.divisionPersonal = '';
  actualizarCombos(true);
};
const seleccionarUO = () => {
  st.gb.divisionPersonal = '';
  actualizarCombos(false);
};

const filterOption = (input, option) => {
  // Filtramos opciones del combo que contengan el texto introducido
  return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0;
};

const limpiarFiltroBusqueda = () => {
  Modal.confirm({
    title: '¿Eliminar filtro de búsqueda?',
    okText: 'Sí',
    okType: 'danger',
    cancelText: 'No',
    onOk: () => {
      st.gb.divisionPersonal = '';
      st.gb.uo = '';
      st.gb.filtroColaborador = '';
      st.gb.soloPdtesFirma = false;
    },
    onCancel: () => {},
  });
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
