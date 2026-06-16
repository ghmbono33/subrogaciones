import { message } from 'ant-design-vue';
import { defineStore } from 'pinia';
import { reactive, ref } from 'vue';
import { httpJSONP } from '../helpers/http';
import { urlParam, mensaje } from '../helpers/varios';
import { fechaPC_YYYYMMDD, fechaCampoSap } from '../helpers/fechas';
import { Modal } from 'ant-design-vue';
import { useRouter } from 'vue-router';
export const useStore = defineStore('store', () => {
  const router = useRouter();

  const initialState = {
    puestos: [], //tabla/grid  (pantalla principal búsqueda puestos)
    index: 0, //posición que ocupa el puesto en la listas de puestos del colaborador seleccionado
    puesto: '',
    desde: '',
    hasta: '',
    fechaDocAdicional: '',
  };
  let dt = reactive({ ...initialState });
  let dtInicial = reactive({ ...initialState }); //datos iniciales, nos sirve para comprobar si se han producido cambios
  const loading = ref(false);
  const localeConfig = {
    emptyText: 'No hay entradas', // Texto que se mostrará cuando la tabla está vacía
  };

  // globales que no corresponden al registro de solicitud
  const gb = reactive({
    inicioPrograma: true,
    esRRHH: false,
    numcontrol: urlParam('numcontrol'),
    login: '', //TODO: Ver si se utiliza
    colaboradores: [],
    optColaboradores: [],
    filtroColaborador: '',
    optSociedades: [],
    soloPdtesFirma: false,
    sociedad: '',
    optUOs: [],
    uo: '',
    optDivisionesPersonal: [],
    divisionPersonal: '',
    puestosSociedad: [],
    colaborador: '',
    nombreColaborador: '',
    modalPuesto: false,
    nuevoPuesto: false,
  });

  //-------------------------------------------------------------
  // ---- FUNCIONES -------------------------
  //-------------------------------------------------------------

  const resetData = async () => {
    Object.assign(dt, initialState); // hace una copia de initialState en dt
    Object.assign(dtInicial, initialState); // hace una copia de initialState en dtInicial
  };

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

  const getFechaDocAdicional = async () => {
    // Obtenemos la fecha de solicitud de documento adicional del colaborador
    try {
      loading.value = true;
      const data = await httpJSONP('busquedas_jsonp.asp', {
        tipo: 'fechadocadicional',
        numcontrol: gb.colaborador,
      });
      dt.fechaDocAdicional = data.fechaDocAdicional || '';
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  };

  const getUOSSociedad = async () => {
    // Obtenemos las UOS de la sociedad seleccionada
    try {
      loading.value = true;
      gb.optUOs = await httpJSONP('busquedas_jsonp.asp', {
        tipo: 'uossociedad',
        sociedad: gb.sociedad,
      });
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  };

  const getDivisionesPersonal = async () => {
    // Obtenemos las Divisiones de Personal de la sociedad + UO seleccionada
    try {
      loading.value = true;
      gb.optDivisionesPersonal = await httpJSONP('busquedas_jsonp.asp', {
        tipo: 'divpersonal',
        sociedad: gb.sociedad,
        uo: gb.uo,
      });
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  };

  const datosFirmaPuesto = async (puesto) => {
    // Obtenemos esta información desde Busquedas_JSONP:
    // ' {
    // '       "Matricula": "GSM00123",
    // '       "FichasPRL": [
    // '             "PERSONAL LIMPIEZA VIARIA (PROTECCIÓN AL HOMBRE) ED.05-REV.02",
    // '       ],
    // '       "Empresa": "TET"
    // ' }
    const url = 'Busquedas_JSONP.asp';
    const payload = {
      tipo: 'gestordocumental',
      colaborador: gb.colaborador,
      puesto,
    };
    return await httpJSONP(url, payload);
  };

  const emailEmpleadoQuantia = async (matricula) => {
    //Obtenemos el email del Empleado en Quantia
    let email = '';
    try {
      const url =
        'https://default0d3f9307f5c54581b54e991b3f75f5.b0.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/c2093789b96b4c598898cda0a65e2519/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=2xdzMqVV_tlcUSkHefruoydCADds02LDJpIGyOPHu1Q';

      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ Matricula: matricula }),
      });

      if (resp.ok) {
        const datos = await resp.json();
        email = datos.EmailEmpleado || '';
      }
    } catch (error) {
      console.log('Error al solicitar mail empleado a Quantia');
    }
    return email;
  };
  const firmaQuantia = async (datosEmpleado) => {
    debugger;
    const endpoint =
      'https://default0d3f9307f5c54581b54e991b3f75f5.b0.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/e6a9c8789fd745f7abf52cc4256358bb/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=V2WplG7IfnZ0gHSkPDPssAbzICLiX0hhaj_gATUXzHI';
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datosEmpleado),
      });

      if (resp.status === 404) {
        message.error(
          'El sistema no encuentra ficha prl asociada a este puesto. Póngase en contacto con el departamento de PRL.',
          3,
        );
        // Aquí puedes manejar específicamente el 404
        return false;
      }
      return resp.ok;
    } catch (error) {
      return false;
    }
  };

  const firmaPuesto = (puesto, modal) => {
    return new Promise((resolve) => {
      const textoContent = modal
        ? 'Al crear el Puesto se solicitará la Firma en el Gestor Documental.'
        : '¿Solicitar Firma del Puesto?';
      Modal.confirm({
        title: 'Firma Gestor Documental',
        content: textoContent,
        okText: modal ? 'Aceptar' : 'Sí',
        okType: 'success',
        cancelText: 'No',
        okCancel: !modal,
        onOk: async () => {
          // debugger;
          try {
            const data = await datosFirmaPuesto(puesto);
            const emailEmpleado = await emailEmpleadoQuantia(data[0].Matricula);
            if (!emailEmpleado) {
              message.error(
                'La persona colaboradora no tiene email en el gestor documental. No es posible solicitar la Firma',
                2.5,
              );
              resolve(false);
              return;
            }

            if (!(await firmaQuantia(data[0]))) {
              message.error('Ha habido un problema al solicitar la firma del puesto', 2.5);
              resolve(false);
              return;
            }
            resolve(true);
          } catch (error) {
            message.error('Ha habido un problema al solicitar la firma del puesto.', 2.5);
            resolve(false);
          }
        },
        onCancel: () => {
          resolve(false);
        },
      });
    });
  };

  const solicitarFirma = async (record, modal) => {
    //solicitamos firma del puesto cuando se crea/modifica (desde el modal) o bien se solicita desde el grid/tabla
    const puesto = record.puesto.substring(0, 3); //las 3 primeras posiciones contienen el código
    const hayFirma = await firmaPuesto(puesto, modal);
    // Guardamos en SAP la fecha de la firma del Puesto, si se ha creado o modificado (desde el modal)
    // viene en formato ant design  yyyy-mm-dd, si no lo es (lo obtiene de la tabla) viene en formato dd/mm/yyyy
    const desde = modal ? fechaCampoSap(record.desde) : fechaPC_YYYYMMDD(record.desde);
    const hasta = modal ? fechaCampoSap(record.hasta) : fechaPC_YYYYMMDD(record.hasta);
    const payload = {
      numcontrol: gb.colaborador,
      solicitante: gb.numcontrol,
      puesto,
      desde,
      hasta,
    };
    debugger;
    if (hayFirma) {
      const url = 'Guardar_JSONP.asp';
      payload.tipo = 'F';
      payload.nuevoPuesto = gb.nuevoPuesto ? 'X' : '';
      await httpJSONP(url, payload); //Guardamos la fecha de la firma
      await getPuestos(); //actualizamos la tabla de puestos
    } else {
      if (gb.nuevoPuesto) {
        // Si es un nuevo puesto y no se ha solicitado la firma, eliminamos el puesto creado
        const url = 'Guardar_JSONP.asp';
        payload.tipo = 'D';
        await httpJSONP(url, payload); //Guardamos la fecha de la firma
        await getPuestos(); //actualizamos la tabla de puestos
      }
    }
  };

  const guardar = async () => {
    debugger;
    // Guardamos el puesto
    if (!gb.nuevoPuesto && JSON.stringify(dt) === JSON.stringify(dtInicial)) {
      // Si se ha intentado modificar un puesto existente y no se han producido cambios salimos
      gb.modalPuesto = false; //ocultamos el modal
      return;
    }
    // comprobamos que fecha desde sea inferior a fecha hasta
    if (dt.desde > dt.hasta) {
      message.error('La fecha desde debe ser anterior a la fecha hasta', 2);
      return;
    }
    //Comprobamos que no se solapa con fechas de ese productor y del puesto seleccionado
    //dt.index corresponde a la posición del array de puestos en la que se encuentra la entrada a
    //editar. Si se trata de un nuevo puesto le asignamos -1 ya que no existe.
    //dt.index nos sirve para descartar la comprobación de solapación sobre la entrada actual

    if (gb.nuevoPuesto) dt.index = -1; //Si es nuevo el puesto index vale -1 ya que no coincide
    let solapa = false;
    dt.puestos.forEach((el, i) => {
      if (el.puesto.substring(0, 3) === dt.puesto.substring(0, 3)) {
        if (i !== dt.index) {
          //La fecha de dt.desde está en formato yyyy-mm-dd mientras que en dt.puestos.desde en formato dd/mm/yyyy,
          //ambas las pasamos a yyyymmdd para hacer comparaciones
          const desde = dt.desde.replaceAll('-', '');
          const desde_old = fechaPC_YYYYMMDD(dt.puestos[i].desde);
          const hasta = dt.hasta.replaceAll('-', '');
          const hasta_old = fechaPC_YYYYMMDD(dt.puestos[i].hasta);
          if (!((desde < desde_old || desde > hasta_old) && (hasta < desde_old || hasta > hasta_old))) {
            solapa = true;
          }
        }
      }
    });

    if (solapa) {
      message.error('No se puede guardar ya que se solapa en el tiempo con otra entrada del mismo puesto', 1.5);
      return;
    }

    try {
      const url = 'Guardar_JSONP.asp';
      const payload = {
        tipo: 'X',
        numcontrol: gb.colaborador,
        sociedad: gb.sociedad,
        puesto_old: dtInicial.puesto.substring(0, 3), //las 3 primeras posiciones contienen el código
        desde_old: fechaCampoSap(dtInicial.desde),
        hasta_old: fechaCampoSap(dtInicial.hasta),
        puesto: dt.puesto.substring(0, 3), //las 3 primeras posiciones contienen el código
        desde: fechaCampoSap(dt.desde),
        hasta: fechaCampoSap(dt.hasta),
      };
      await httpJSONP(url, payload); //Guardamos el puesto
      gb.modalPuesto = false; //ocultamos el modal
      // message.success('Se ha guardado el puesto', 1.5);

      if (dtInicial.puesto !== dt.puesto) {
        await solicitarFirma(dt, true);
      }
      await getPuestos(); //actualizamos la tabla de puestos
    } catch (error) {
      return message.error('Ha habido algun problema al guardar el puesto', 1.5);
    }
  };

  const getColaboradores = async () => {
    // TODO: Ver como cambia esta función
    // Obtenemos los colaboradores que se mostrará en el desplegable,
    // si la persona que accede es de RRHH se mostrarán todos
    // debugger;
    gb.colaboradores = await httpJSONP('busquedas_jsonp.asp', {
      tipo: 'colaboradores',
      sociedad: gb.sociedad,
      uo: gb.uo,
      division: gb.divisionPersonal,
      colaborador: gb.filtroColaborador,
      pendientesFirma: gb.soloPdtesFirma ? 'X' : '',
    });
    // Para el desplegable de colaboradores, obtenemos todos los colaboradores del filtro y así restringir más la búsqueda.
    //  solo lo actualizaré si el filtro devuelve más de 1 colaborador.
    // Por ejemplo si se ha filtrado por sistemas de gestión y se ha seleccionado a Tomás solo devolverá 1 colaborador
    // lo que no permitiría
    if (gb.colaboradores.length > 1) {
      gb.optColaboradores = gb.colaboradores.map((el) => ({
        value: el.pernr,
        label: `${el.pernr} - ${el.colaborador}`,
      }));
      gb.optColaboradores.unshift({ value: '', label: '' });
    }
  };

  const getPuestosSociedad = async () => {
    // Obtenemos los puestos de la sociedad del colaborador que se mostrarán en el desplegable
    gb.puestosSociedad = await httpJSONP('busquedas_jsonp.asp', {
      tipo: 'puestosSociedad',
      numcontrol: gb.colaborador,
    });
  };

  return {
    dt,
    gb,
    loading,
    getColaboradores,
    getFechaDocAdicional,
    getPuestos,
    getPuestosSociedad,
    getUOSSociedad,
    getDivisionesPersonal,
    guardar,
    solicitarFirma,
    fechaSap: fechaCampoSap,
    localeConfig,
    resetData,
    initialState,
    dtInicial,
  };
});
