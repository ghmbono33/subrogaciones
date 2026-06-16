<template>
  <div id="tablaPuestos">
    <!-- :row-key="(record) => record.id"  -->
    <!-- :custom-row="(record, index) => customRow(record, index)" -->
    <a-table
      bordered
      :data-source="st.gb.colaboradores"
      :columns="colColaboradores"
      :row-class-name="getRowClassName"
      :sticky="true"
      size="small"
      :locale="st.localeConfig"
      :pagination="{
        showSizeChanger: false,
        pageSize: 15,
      }"
    >
      <template #bodyCell="{ column, text, record }">
        <RouterLink :to="`/puestos/${record.pernr}${record.colaborador}`">
          {{ text }}
        </RouterLink>
      </template>
    </a-table>
  </div>
</template>

<!-- ----------------------------------------------- -->
<script setup>
import { useStore } from '../stores/store';
import { fechaCampoAntDesign } from '../helpers/fechas';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const st = useStore();

const colColaboradores = ref([
  {
    title: 'Nº Control',
    dataIndex: 'pernr',
    width: '7%',
  },
  {
    title: 'Colaborador',
    dataIndex: 'colaborador',
    width: '15%',
  },
  {
    title: 'Puestos',
    dataIndex: 'puestos',
    width: '33%',
  },
  {
    title: 'División de Personal',
    dataIndex: 'nombreDivision',
    width: '25%',
    sorter: (a, b) => a.nombreDivision.localeCompare(b.nombreDivision),
    showSorterTooltip: false,
  },
  {
    title: 'Unidad Organizativa',
    dataIndex: 'nombreUO',
    width: '15%',
    sorter: (a, b) => a.nombreUO.localeCompare(b.nombreUO),
    showSorterTooltip: false,
  },
  {
    title: 'Artíc 19',
    dataIndex: 'articulo19',
    width: '5%',
  },
  {
    title: 'Seg. Vial',
    dataIndex: 'seguridadVial',
    width: '5%',
  },
]);
</script>

<!-- ------------------------- -->

<style scoped>
/* Tabla ant design */
#tablaPuestos {
  width: 1650px;
  overflow-y: scroll;
  border: 1px solid #999;
}
.pendiente {
  color: rgb(181, 21, 21);
  font-weight: 600;
}
</style>
