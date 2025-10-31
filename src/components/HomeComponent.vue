<template>
  <div class="home-container">
    <div class="overlay"></div>

    <!-- HERO SECTION -->
    <section class="hero-section animate-fade">
      <h1 class="titulo-home">🏢 Gestión de Departamentos</h1>
      <h2 class="subtitulo-home">{{ mensaje }}</h2>

      <p class="descripcion-home">
        Bienvenido al panel central de <strong>Departamentos</strong>.  
        Desde aquí puedes explorar la organización interna de la empresa,  
        conocer los equipos, sus líderes y las funciones clave de cada área.
      </p>

      <router-link to="/departamentos" class="btn-explorar">
        Ver Departamentos →
      </router-link>
    </section>

    <!-- FEATURES SECTION -->
    <section class="features-section animate-fade">
      <div class="feature-card" v-for="(item, index) in features" :key="index">
        <div class="icon-feature">{{ item.icon }}</div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </div>
    </section>
  </div>
</template>

<script>

export default {
  name: "HomeDepartamentos",
  data() {
    return {
      mensaje: "",
      features: [
        {
          icon: "👥",
          title: "Colaboración",
          text: "Cada departamento trabaja en equipo para lograr los objetivos globales de la empresa."
        },
        {
          icon: "📊",
          title: "Estructura Organizativa",
          text: "Explora la jerarquía, las áreas de responsabilidad y la distribución del personal."
        },
        {
          icon: "💡",
          title: "Innovación y Crecimiento",
          text: "Impulsa la mejora continua y la comunicación entre departamentos."
        }
      ]
    };
  },
  mounted() {
    
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css?family=Open+Sans');

.home-container {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(135deg, #8e44ad, #3498db);
  font-family: 'Open Sans', sans-serif;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  text-align: center;
}

/* Fondo animado */
.overlay {
  position: absolute;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1), transparent 70%),
              radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15), transparent 70%);
  animation: movimientoFondo 10s infinite alternate ease-in-out;
  z-index: 0;
}

/* HERO */
.hero-section {
  position: relative;
  z-index: 2;
  margin-top: 120px;
  max-width: 800px;
  padding: 20px;
}

.titulo-home {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 20px;
  text-shadow: 0 0 20px rgba(0,0,0,0.4);
}

.subtitulo-home {
  color: #ffd86b;
  font-size: 1.6rem;
  font-weight: 600;
  margin-bottom: 25px;
}

.descripcion-home {
  font-size: 1.1rem;
  color: rgba(255,255,255,0.9);
  margin-bottom: 40px;
  line-height: 1.6;
}

/* BOTÓN */
.btn-explorar {
  background: rgba(255,255,255,0.2);
  border-radius: 8px;
  padding: 14px 28px;
  color: #fff;
  text-decoration: none;
  font-weight: bold;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  backdrop-filter: blur(4px);
  box-shadow: 0 0 15px rgba(0,0,0,0.2);
}

.btn-explorar:hover {
  background: rgba(255,255,255,0.35);
  color: #2c3e50;
  transform: translateY(-3px);
}

/* FEATURES SECTION */
.features-section {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
  margin: 80px 0 100px 0;
  max-width: 1000px;
}

.feature-card {
  background: rgba(255,255,255,0.15);
  border-radius: 12px;
  padding: 30px 25px;
  width: 280px;
  text-align: center;
  backdrop-filter: blur(6px);
  box-shadow: 0 0 20px rgba(0,0,0,0.15), inset 0 0 1px rgba(255,255,255,0.6);
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  background: rgba(255,255,255,0.25);
}

.icon-feature {
  font-size: 2.4rem;
  margin-bottom: 10px;
}

/* ANIMACIONES */
@keyframes movimientoFondo {
  0% { transform: translate(0, 0); }
  100% { transform: translate(-60px, -60px); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade {
  animation: fadeIn 1s ease forwards;
}
</style>
