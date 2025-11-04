import axios from "axios";
import Global from "@/Global";

export default class ServiceDepartamentos {
  getDepartamentos() {
    return new Promise(function (resolve) {
      let departamentos = [];
      let request = "api/departamentos";
      let url = Global.apiDepartamentos + request;
      axios.get(url).then((response) => {
        console.log("Leyendo Datos");
        departamentos = response.data;
        resolve(departamentos);
      });
    });
  }
  crearDepartamento(departamento) {
    return new Promise(function (resolve) {
      let request = "api/departamentos";
      let url = Global.apiDepartamentos + request;
      axios.post(url, departamento).then((response) => {
        resolve(response);
      });
    });
  }
  llamarDepartamento(idDepartamento) {
    return new Promise(function (resolve) {
      let request = "api/departamentos/" + idDepartamento;
      let url = Global.apiDepartamentos + request;
      let departamento = [];
      axios.get(url).then((response) => {
        console.log("Find departamento");
        departamento = response.data;
        resolve(departamento);
      });
    });
  }
  modificarDepartamento(departamento) {
    return new Promise(function (resolve) {
      let request = "api/departamentos";
      let url = Global.apiDepartamentos + request;
      axios.put(url, departamento).then((response) => {
        resolve(response);
      });
    });
  }
  eliminarDepartamento(idDepartamento) {
    return new Promise(function (resolve) {
      let request = "api/departamentos/" + idDepartamento;
      let url = Global.apiDepartamentos + request;
      console.log(url);
      axios.delete(url).then((response) => {
        console.log("Departamento Eliminado");
        resolve(response);
      });
    });
  }
}
