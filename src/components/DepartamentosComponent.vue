<template>
  <div class="departamentos-container">
    <h1 class="titulo-departamentos">🏢 Lista de Departamentos 🏢</h1>
    <img src="./../assets/images/loading.gif" v-if="status==false"/>

    <div class="tabla-wrapper animate-fade">
      <h4 class="mensaje" v-if="mensaje">{{ mensaje }}</h4>
      <table class="tabla-departamentos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Localidad</th>
            <th>Detalles</th>
            <th>Modificar</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="dept in departamentos" :key="dept.numero">
            <td>{{ dept.numero }}</td>
            <td>{{ dept.nombre }}</td>
            <td>{{ dept.localidad }}</td>
            <td>
                <router-link :to="'/details/'+ dept.numero +'/'+dept.nombre+'/'+dept.localidad" class="btn-volver">
                    Detalle
                </router-link>
            </td>
            <td>
                <router-link :to="'/update/'+ dept.numero" class="btn-volver">
                    Modificar
                </router-link>
            </td>
            <td>
                <button @click="eliminarDepartamento()" :v-model="numeroDepartamento" class="btn-eliminar">
                    Eliminar
                </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <router-link to="/" class="btn-volver">
      ← Volver al Inicio
    </router-link>
  </div>
</template>

<script>
import ServiceDepartamentos from '@/services/ServiceDepartamentos';
const service = new ServiceDepartamentos();
export default {
    name:"DepartamentosComponent",
    data(){
        return{
            departamentos:[],
            status:false,
            numeroDepartamento:0,
            mensaje:""
        }
    },
    mounted(){
        service.getDepartamentos().then(result =>{
            this.departamentos = result
            this.status = true;
        })
    },
    methods:{
      eliminarDepartamento() {
        service.eliminarDepartamento(this.numeroDepartamento).then(() =>{
          this.mensaje = "❌ Departamento eliminado correctamente ";
          setTimeout(()=>{
              this.$router.push("/departamentos")
          },2000)
        })
    }
    }
}
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css?family=Open+Sans');

.departamentos-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #8e44ad, #3498db);
  font-family: 'Open Sans', sans-serif;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 20px;
}

/* Título */
.titulo-departamentos {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 2.4rem;
  font-weight: bold;
  margin-bottom: 40px;
  text-shadow: 0 0 15px rgba(0,0,0,0.4);
}

/* Tabla con efecto glass */
.tabla-wrapper {
  width: 90%;
  max-width: 900px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(6px);
  border-radius: 12px;
  box-shadow: 0 0 25px rgba(0,0,0,0.2), inset 0 0 1px rgba(255,255,255,0.6);
  overflow: hidden;
  animation: fadeIn 1s ease forwards;
}

/* Tabla */
.tabla-departamentos {
  width: 100%;
  border-collapse: collapse;
}

.tabla-departamentos thead {
  background: rgba(255, 255, 255, 0.25);
}

.tabla-departamentos th,
.tabla-departamentos td {
  text-align: center;
  padding: 14px 10px;
  color: #fff;
  font-size: 1.05rem;
}

.tabla-departamentos tbody tr:nth-child(even) {
  background: rgba(255, 255, 255, 0.08);
}

.tabla-departamentos tbody tr:hover {
  background: rgba(255, 255, 255, 0.18);
  transition: background 0.3s ease;
}

/* Botón volver */
.btn-volver {
  margin-top: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 12px 25px;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  box-shadow: 0 0 15px rgba(0,0,0,0.25);
}

.btn-volver:hover {
  background: rgba(255, 255, 255, 0.35);
  color: #2c3e50;
  transform: translateY(-2px);
}
.btn-eliminar {
  margin-top: 40px;
  background: rgba(104, 2, 2, 0.26);
  border-radius: 8px;
  padding: 12px 25px;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  box-shadow: 0 0 15px rgba(68, 1, 1, 0.25);
}

.btn-eliminar:hover {
  background: rgba(209, 4, 4, 0.35);
  color: #2c3e50;
  transform: translateY(-2px);
}


/* Animaciones */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>