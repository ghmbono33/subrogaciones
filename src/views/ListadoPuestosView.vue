<template>
  <!-- Los divs son necesarios para crear el salto de línea, de lo contrario si se cambiara la resolución saldrían juntos -->
  <div class="contenedor">
    <div>
      <span style="color: brown; font-size: 24px"> {{ st.gb.colaborador }} - {{ st.gb.nombreColaborador }} </span>
      <!-- <FiltrarPuestos /> -->
      <Puesto />
    </div>
    <div class="mt-2">
      <TablaPuestos />
    </div>
    <!-- S A L I R -->
    <div class="mt-4" style="margin-left: 550px">
      <a-button
        size="large"
        @click="router.back()"
        type="primary"
        shape="round"
        class="btn-salir enabled ant-outlined-secondary ms-5"
      >
        <template #icon>
          <RollbackOutlined style="position: relative; top: -2px" />
        </template>
        Salir
      </a-button>
    </div>
  </div>
</template>

<!-- -------------- -->
<script setup>
import { useStore } from '../stores/store';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
const st = useStore();
const route = useRoute();
const router = useRouter();
const colaborador = route.params.colaborador; //ejemplo:00000152MANUEL BONO ABRIL
st.gb.colaborador = colaborador.substring(0, 8);
st.gb.nombreColaborador = colaborador.substring(8);
st.getPuestos();
st.getFechaDocAdicional();
</script>

<!-- -------------- -->

<style scoped></style>
