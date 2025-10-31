<template>
  <div class="detail-container ">
    <h1 class="titulo-detail">📄 Detalle del Departamento</h1>
    <ul class="detalle-list animate-fade">
      <li><span class="label">ID:</span> {{ $route.params.id }}</li>
      <li><span class="label">Nombre:</span> {{ $route.params.nombre }}</li>
      <li><span class="label">Localidad:</span> {{ $route.params.localidad }}</li>
    </ul>

    <router-link to="/departamentos" class="btn-volver">
      ← Volver a Departamentos
    </router-link>
  </div>
</template>

<script>
export default {
  name: "DetailsDepartamento",
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css?family=Open+Sans');

.detail-container {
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
.titulo-detail {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 40px;
  text-shadow: 0 0 15px rgba(0,0,0,0.4);
}

/* Lista de detalles */
.detalle-list {
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(6px);
  border-radius: 12px;
  box-shadow: 0 0 25px rgba(0,0,0,0.2), inset 0 0 1px rgba(255,255,255,0.6);
  padding: 30px 40px;
  width: 90%;
  max-width: 500px;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.detalle-list li {
  font-size: 1.1rem;
  padding: 10px 15px;
  border-radius: 8px;
  background: rgba(255,255,255,0.1);
  transition: all 0.3s ease;
}

.detalle-list li:hover {
  background: rgba(255,255,255,0.25);
  transform: translateX(5px);
}

.label {
  font-weight: 600;
  color: #ffd86b;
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
