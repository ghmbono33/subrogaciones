export const fechaVacia = (fecha) => fecha === '' || fecha === '0000-00-00'; // || fecha == undefined;

export function fechaYYYYMMDD(guiones = false, date = new Date(), diasAtras = 0) {
  // convierte una fecha JS (si no se pasa será la del sistema) a formato YYYYMMDD o YYYY-MM-DD si guiones es true
  const fecha = new Date();
  if (diasAtras > 0) {
    // Restar diasAtras
    fecha.setDate(fecha.getDate() - diasAtras);
  }

  const year = fecha.getFullYear();
  const month = String(fecha.getMonth() + 1).padStart(2, '0'); // Meses son 0-11, por lo que sumamos 1
  const day = String(fecha.getDate()).padStart(2, '0');
  if (guiones) {
    return `${year}-${month}-${day}`;
  } else {
    return `${year}${month}${day}`;
  }
}

export function fechaPC_YYYYMMDD(fechaString) {
  // convierte una fecha con formato dd/mm/yyyy o dd-mm-yyyy a yyyymmdd
  const separador = fechaString.includes('/') ? '/' : '-';
  const [dia, mes, anio] = fechaString.split(separador);
  return `${anio}${mes}${dia}`;
}
// Función para calcular la diferencia en días entre dos fechas que vienen con formato 'YYYY-MM-DD'
export const restarFechas = (fechaDesde, fechaHasta) => {
  // Convertir las cadenas de texto a objetos Date
  const fechaInicio = new Date(fechaDesde);
  const fechaFin = new Date(fechaHasta);

  // Restamos las fechas y el resultado que viene en ms lo pasamos a días
  return (fechaFin - fechaInicio) / (1000 * 60 * 60 * 24);
};

export const fechaCampoSap = (fecha) => {
  // Vue Ant Design los campos fecha se guardan con formato yyyy-mm-dd, lo convierte a yyyymmdd que
  // es como lo requiere SAP
  if (!fecha) return '00000000';
  // la fecha viene como 2023-05-31 y queremos quitar los - para dejar 20230531
  return fecha.replaceAll('-', '');
};

export const fechaCampoPC = (fecha) => {
  // Vue Ant Design los campos fecha se guardan con formato yyyy-mm-dd, lo convertimos a dd/mm/yyyy
  if (!fecha) return '';
  // la fecha viene como 2023-05-31 y la convertimos a 31-05-2023
  return fecha.substr(8, 2) + '/' + fecha.substr(5, 2) + '/' + fecha.substr(0, 4);
};
export const fechaCampoAntDesign = (fecha, guiones = true) => {
  // Vue Ant Design los campos fecha se guardan con formato yyyy-mm-dd, lo convertimos a dd-mm-yyyy
  if (!fecha) return '';
  const separador = guiones ? '-' : '';
  // la fecha viene como 31-05-2023 y la convertimos a 2023-05-31 o a 20230531 (si guiones es false)
  return fecha.substr(6, 10) + separador + fecha.substr(3, 2) + separador + fecha.substr(0, 2);
};
