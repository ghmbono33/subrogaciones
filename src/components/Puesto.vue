<template>
  <button v-if="st.dt.puestos.length > 0" class="btn btn-success" @click="abrilModalPuesto" style="margin-left: 200px">
    + Nuevo Puesto
  </button>

  <button
    v-if="st.dt.puestos.length > 0"
    class="btn btn-primary"
    @click="documentacionAdicional"
    style="margin-left: 340px; width: 300px"
  >
    Solicitar Documentación Adicional
    <span v-if="st.dt.fechaDocAdicional"> Última fecha: {{ st.dt.fechaDocAdicional }} </span>
  </button>

  <a-modal
    v-model:visible="st.gb.modalPuesto"
    class="dark-modal"
    @ok="onOk"
    ok-text="Aceptar"
    cancel-text="Cancelar"
    width="700px"
  >
    <template #title>
      <div class="dark-modal-title">
        <span>PUESTO</span>
      </div>
    </template>

    <a-form ref="formRef" name="puesto" :model="st.dt">
      <a-form-item name="desde" label="Desde" :rules="[{ required: true, message: 'La fecha es requerida' }]">
        <a-input type="date" v-model:value="st.dt.desde" min="1950-01-01" max="2099-12-31" style="width: 130px" />
      </a-form-item>
      <a-form-item name="hasta" label="Hasta" :rules="[{ required: true, message: 'La fecha es requerida' }]">
        <a-input type="date" v-model:value="st.dt.hasta" min="1950-01-01" max="2099-12-31" style="width: 130px" />
      </a-form-item>
      <a-form-item label="Puesto" name="puesto" :rules="[{ required: true, message: 'El puesto es requerido' }]">
        <a-select
          v-model:value="st.dt.puesto"
          :options="st.gb.puestosSociedad"
          show-search
          style="width: 500px"
          :filter-option="filterOption"
          @change="handleChange"
          :notFoundContent="''"
        ></a-select>
      </a-form-item>
    </a-form>
    <!-- {{ st.dt.sociedad }} -->
  </a-modal>
</template>

<script setup>
import { message } from 'ant-design-vue';
import { ref } from 'vue';
import { httpJSONP } from '../helpers/http';
//Pinia
import { useStore } from '../stores/store';
import { pregunta } from '../helpers/varios';
const st = useStore();

const formRef = ref();

const getPuestos = async () => {
  // Obtenemos los puestos del colaborador
  try {
    loading.value = true;
    dt.puestos = await httpJSONP('busquedas_jsonp.asp', {
      tipo: 'puestosColaborador',
      numcontrol: gb.colaborador,
    });
  } catch (error) {
    console.log(error);
  } finally {
    loading.value = false;
  }
};

const abrilModalPuesto = () => {
  st.getPuestosSociedad(); //Obtenemos los puestos que se mostrarán en el desplegable de puestos
  //dtInicial solo se utiliza al editar un puesto ya existente, como es nuevo lo dejamos en blanco
  st.dtInicial.desde = '';
  st.dtInicial.hasta = '';
  st.dtInicial.puesto = '';
  st.dt.desde = new Date().toISOString().split('T')[0]; //fecha de hoy con formato yyyy-mm-dd
  st.dt.hasta = '9999-12-31';
  st.dt.puesto = '';
  st.gb.modalPuesto = true;
  st.gb.nuevoPuesto = true;
};

const onOk = async () => {
  try {
    // lanzamos las validaciones
    const values = await formRef.value.validateFields();
  } catch (error) {
    message.error('Formulario incompleto.', 2);
  }
  try {
    // Guardamos el registro
    await st.guardar();
  } catch (error) {
    message.error('Error al intentar guardar el puesto', 2);
  }
};

const filterOption = (input, option) => {
  // Filtramos opciones del combo que contengan el texto introducido
  return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0;
};

const documentacionAdicional = async () => {
  // Obtenemos esta información desde Busquedas_JSONP:
  // ' {
  // '       "Matricula": "GSM00123",
  // '       "Empresa": "TET"
  // ' }

  if (!pregunta('¿Desea solicitar documentación adicional para este colaborador?')) {
    return;
  }

  const url = 'Busquedas_JSONP.asp';
  const payload = {
    tipo: 'docAdicional',
    colaborador: st.gb.colaborador,
  };
  const data = await httpJSONP(url, payload);

  debugger;
  const endpoint =
    'https://default0d3f9307f5c54581b54e991b3f75f5.b0.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/8aa525f38b494d8988336ba28e10e88b/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=enxpG7DDA_ZDJFalS5DrSuU7zOyEzjmSi5BU-_D_nfA';
  try {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (resp.status === 404) {
      message.error('Ha habido algún problema al solicitar la documentación adicional.', 3);
      // Aquí puedes manejar específicamente el 404
      return false;
    } else {
      // Se ha ejecutado correctamente, guardamos la fecha en la tabla ZTHR109
      const url = 'Guardar_JSONP.asp';
      const payload = {
        tipo: 'X',
        numcontrol: st.gb.colaborador,
      };
      await httpJSONP(url, payload);
    }
    return resp.ok;
  } catch (error) {
    return false;
  }
};

const handleChange = (value) => {
  //
};
</script>
<!-- ------------- -->
<style></style>
