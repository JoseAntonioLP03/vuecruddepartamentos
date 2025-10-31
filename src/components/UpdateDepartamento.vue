<template>
  <div class="update-container">
    <h1 class="titulo-update">✏️ Modificar Departamento</h1>

    <form class="formulario-update animate-fade" v-if="departamento" v-on:submit.prevent="modificarDepartamento()">
      <div class="campo">
        <label>ID Departamento</label>
        <input type="number" v-model="departamento.numero" disabled />
      </div>

      <div class="campo">
        <label>Nombre</label>
        <input type="text" v-model="departamento.nombre" placeholder="Ej: Recursos Humanos" required />
      </div>

      <div class="campo">
        <label>Localidad</label>
        <input type="text" v-model="departamento.localidad" placeholder="Ej: Madrid" required />
      </div>

      <button type="submit" class="btn-modificar">Modificar Departamento</button>
      <h4 class="mensaje" v-if="mensaje">{{ mensaje }}</h4>
    </form>

    <router-link to="/departamentos" class="btn-volver">
      ← Volver a Departamentos
    </router-link>
  </div>
</template>

<script>
import ServiceDepartamentos from '@/services/ServiceDepartamentos';
const service = new ServiceDepartamentos();

export default {
  name: "UpdateDepartamento",
  data() {
    return {
      departamento: null,
      mensaje:""
    };
  },
  mounted() {
    let id = this.$route.params.id;
    service.llamarDepartamento(id).then(result => {
      this.departamento = result;
    });
  },
  methods: {
    modificarDepartamento() {
      service.modificarDepartamento(this.departamento).then(() =>{
        this.mensaje = "✅ Departamento modificado correctamente ";
        setTimeout(()=>{
            this.$router.push("/departamentos")
        },2000)
      })
    }
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css?family=Open+Sans');

.update-container {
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
.titulo-update {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 2.2rem;
  font-weight: bold;
  margin-bottom: 40px;
  text-shadow: 0 0 15px rgba(0,0,0,0.4);
}

/* Formulario */
.formulario-update {
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(6px);
  border-radius: 12px;
  box-shadow: 0 0 25px rgba(0,0,0,0.2), inset 0 0 1px rgba(255,255,255,0.6);
  padding: 40px 50px;
  width: 90%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Campos del formulario */
.campo {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.campo label {
  font-weight: 600;
  margin-bottom: 6px;
  color: #ffd86b;
  letter-spacing: 0.5px;
}

.campo input {
  padding: 10px 14px;
  border: none;
  border-radius: 6px;
  background: rgba(255,255,255,0.2);
  color: #fff;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.campo input::placeholder {
  color: rgba(255,255,255,0.6);
}

.campo input:focus {
  outline: none;
  background: rgba(255,255,255,0.3);
  box-shadow: 0 0 10px rgba(255,255,255,0.2);
}

/* Botón Modificar */
.btn-modificar {
  background: rgba(255,255,255,0.25);
  border: none;
  border-radius: 8px;
  padding: 14px;
  color: #fff;
  font-weight: bold;
  font-size: 1rem;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 15px rgba(0,0,0,0.2);
}

.btn-modificar:hover {
  background: rgba(255,255,255,0.4);
  color: #2c3e50;
  transform: translateY(-2px);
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

/* Animación de entrada */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade {
  animation: fadeIn 1s ease forwards;
}
</style>
