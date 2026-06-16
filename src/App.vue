<template>
  <a-layout>
    <a-layout-header>
      <p class="titulo">Mantenimiento Puestos PRL</p>
    </a-layout-header>
  </a-layout>

  <a-modal
    v-model:visible="sinAcceso"
    title="Mantenimiento Puestos PRL"
    :footer="null"
    :closable="false"
    :maskClosable="false"
  >
    <h3 style="color: red">No tiene acceso a la aplicación.</h3>
  </a-modal>

  <div>
    <RouterView />
  </div>
</template>

<!-- ...................................................... -->
<script setup>
import { ref, watch, computed, onMounted } from 'vue';
import { RouterView, stringifyQuery, useRoute, useRouter } from 'vue-router';
import { useStore } from './stores/store';
import { httpJSONP } from './helpers/http';

// Rutas & Store
const route = useRoute();
const router = useRouter();
const st = useStore();

// -----Funciones-----
const accesos = async () => {
  // obtiene si la persona logueada tiene acceso a la aplicación y si es tecnico y/o responsable de RRHH
  //en st.gb.numcontrol tenemos el nº control que pasamos por url (me sirve para hacer pruebas) lo normal
  //es que no exista por lo que aprovecho la búsqueda de accesos para obtener el nº de control del usuario logueado
  //y también para obtener las empresas a las que tiene acceso
  debugger;
  const payload = { tipo: 'acceso', numcontrol: st.gb.numcontrol };
  const response = await httpJSONP('busquedas_jsonp.asp', payload);
  sinAcceso.value = !response[0].acceso;
  st.gb.esRRHH = response[0].esRRHH;
  st.gb.numcontrol = response[0].numcontrol; //usuario logueado
  st.gb.login = response[0].login; //login empleado logueado

  // Sociedades (st.gb.optSociedades => sociedades que se muestran en el desplegable )
  // const tmpSociedades = response[0].sociedades.split('|'); //Ejemplo  response[0].sociedades => LUBS-DURANTIA|CANT-CANTERA
  // st.gb.optSociedades.length = 0; //inicializamos
  // tmpSociedades.forEach((e) => {
  //   const tmp = e.split('-'); //tmp[0] => LUBS,  tmp[1] => DURANTIA
  //   st.gb.optSociedades.push({ value: tmp[0], label: tmp[1] });
  // });

  //Ejemplo  response[0].sociedades => LUBS-DURANTIA|CANT-CANTERA
  //Que al pasarlo a st.gb.optSociedades será:
  // [{label:"CANTERA", value:"CANT"}, {label:"DURANTIA", value:"LUBS"}]
  // de forma que se el array está ordenado por LABEL
  st.gb.optSociedades = response[0].sociedades
    .split('|')
    .map((item) => {
      const [value, label] = item.split('-');
      return { label: label.trim(), value: value.trim() };
    })
    .sort((a, b) => a.label.localeCompare(b.label));

  //seleccionamos la primera sociedad como predeterminada
  if (st.gb.optSociedades.length > 0 && !st.gb.sociedad) {
    st.gb.sociedad = st.gb.optSociedades[0].value;
  }

  st.getUOSSociedad(); // Obtenemos las UOs de la sociedad seleccionada de forma predeterminada
  st.getDivisionesPersonal(); // Obtenemos las Divisiones de Personal de la sociedad seleccionada de forma predeterminada

  //obtengo la lista de todos los colaboradores, estos se mostrarán en el desplegable de la desvinculación
  if (!sinAcceso.value) {
    // TODO: No sé si se utilizará, en principio parece que no, lo comento
    // st.getColaboradores();
  }
};

// --- Watch -----------------
// Con watch observamos el valor de  route que cambia según la opción del menú seleccionada
// Al cambiar se actualiza el ref selectedKeys
// watch(
//   () => route.params,
//   () => {
//     selectedKeys.value = [st.gb.app]; //va [] porque es un array
//     mostrarMenu.value = !route.params.id; //se mostrará el menú siempre que no vaya el id en los parámetros
//     // setApp(app);
//   }
// );

onMounted(() => {
  // para desvinculaciones: https://web.lubasa.net/asp/desvinculaciones/#6
  // para Vto Contrato:     https://web.lubasa.net/asp/desvinculaciones/#vtoc/6
  // const url = window.location.href;
  // if (url.includes('#')) {
  //   if (url.includes('vtoc')) {
  //     const numSolicitud = url.substring(url.indexOf('#') + 6); //obtenemos el 6 del ejemplo
  //     router.replace('/vtoc/' + numSolicitud); //abrimos la solicitud de Vto Contrato
  //   } else {
  //     const numSolicitud = url.substring(url.indexOf('#') + 1); //obtenemos el 6 del ejemplo
  //     router.replace('/' + numSolicitud); //abrimos la solicitud de desvinculación
  //   }
  // }
});

// --- Empezamos -----------------
const sinAcceso = ref(false);

// Comprobamos si es de RRHH y si tiene permiso a la aplicación
accesos();

// Inicializamos + actualizar opciones menú, etc
st.resetData();
</script>

<!-- ------------------- -->

<style>
.contenedor {
  width: 100%;
  padding: 15px 30px;
}

.titulo {
  color: white;
  font-size: 24px;
  text-align: center;
  text-transform: uppercase;
}
/* Estilo para el menú */
.custom-menu {
  height: 54px !important;
  line-height: 54px !important;
  background-color: var(--naranja) !important;
  margin-bottom: 20px;
  border: none;
}

/* Estilo para las opciones*/
.custom-menu .ant-menu-item {
  padding: 0 80px;
}
/* Estilo para la opción seleccionada */
.custom-menu .ant-menu-item-selected {
  background-color: #002b53 !important;
}

header.ant-layout-header {
  border: none;
  width: 100%;
  height: 56px !important;
  background-color: var(--naranja) !important;
}

span.ant-menu-title-content {
  font-weight: bold;
  letter-spacing: 1.3px;
  font-size: 18px;
  color: white !important;
  text-decoration: none !important;
}
</style>
