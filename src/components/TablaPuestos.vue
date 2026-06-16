<template>
  <div id="tablaPuestos">
    <!-- :row-key="(record) => record.id"  -->
    <a-table
      bordered
      :data-source="st.dt.puestos"
      :columns="colPuestos"
      :row-class-name="getRowClassName"
      :sticky="true"
      size="small"
      :custom-row="(record, index) => customRow(record, index)"
      :locale="st.localeConfig"
      :pagination="{
        showSizeChanger: false,
        pageSize: 15,
      }"
    >
      <template #bodyCell="{ column, text, record }">
        <template v-if="column.dataIndex === 'fecFirmaPRL'">
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px">
            <span :class="{ pendiente: record.fecFirmaPRL === 'PENDIENTE' }">
              {{ record.fecFirmaPRL }}
            </span>
            <a-button
              shape="round"
              size="small"
              class="btn-anular ant-outlined-danger"
              @click.stop="firmar(record)"
              :style="{
                whiteSpace: 'normal',
                lineHeight: '1.2',
                height: record.fecFirmaPRL ? '47px' : '40px',
              }"
            >
              {{ record.fecFirmaPRL ? 'Volver a' : '' }} Solicitar Firma
            </a-button>
          </div>
        </template>

        <template v-else>
          {{ text }}
          <!-- <RouterLink to="/puesto">
          </RouterLink> -->
        </template>
      </template>
    </a-table>
  </div>
</template>

<!-- ----------------------------------------------- -->
<script setup>
import { useStore } from '../stores/store';
import { fechaCampoAntDesign } from '../helpers/fechas';
import { ref } from 'vue';

// const router = useRouter();
const st = useStore();

const colPuestos = ref([
  {
    title: 'Sociedad',
    dataIndex: 'sociedad',
    width: '25%',
  },
  {
    title: 'F. Desde',
    dataIndex: 'desde',
    width: '10%',
  },
  {
    title: 'F. Hasta',
    dataIndex: 'hasta',
    width: '10%',
  },
  {
    title: 'Puesto',
    dataIndex: 'puesto',
    width: '45%',
  },
  {
    title: 'F. Firma PRL',
    dataIndex: 'fecFirmaPRL',
    width: '12%',
  },
  {
    title: 'F. Solic. Firma',
    dataIndex: 'fecPeticFirma',
    width: '12%',
  },
]);

// Función que lanzamos al hacer click en una fila del table
const customRow = (record, index) => {
  return {
    onClick: () => {
      console.log('index:', index);
      st.getPuestosSociedad(); //Obtenemos los puestos que se mostrarán en el desplegable de puestos
      st.dt.index = index;
      st.dt.desde = fechaCampoAntDesign(record.desde);
      st.dt.hasta = fechaCampoAntDesign(record.hasta);
      st.dt.puesto = record.puesto;
      Object.assign(st.dtInicial, st.dt); //Copiamos st.dt a dtInicial que es el registro sin cambios
      st.gb.modalPuesto = true;
      st.gb.nuevoPuesto = false;
    },
  };
};

const firmar = (record) => {
  st.gb.nuevoPuesto = false;
  st.solicitarFirma(record, false);
};
</script>

<!-- ------------------------- -->

<style scoped>
/* Tabla ant design */
#tablaPuestos {
  /* width: 1450px; */
  width: 1350px;
  overflow-y: scroll;
  border: 1px solid #999;
  cursor: pointer;
}
.pendiente {
  color: rgb(181, 21, 21);
  font-weight: 600;
}
</style>
