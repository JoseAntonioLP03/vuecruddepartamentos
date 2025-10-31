<template>
  <nav>
    <ul>
      <li>
        <router-link to="/">Home</router-link>
      </li>
      <li>
        <router-link to="/departamentos">Departamentos</router-link>
      </li>
      <li>
        <router-link to="/createdepartamento">Nuevo Departamento</router-link>
      </li>
      <li>
        <span>Oficios</span>
        <ul class="dropdown-menu">
          <li>
            <router-link class="dropdown-item" to="/">EJEMPLO</router-link>
          </li>
        </ul>
      </li>
    </ul>
  </nav>
</template>


<script>
export default {
    name:"MenuComponent"
}
</script>

<style>
@import url(https://fonts.googleapis.com/css?family=Open+Sans);

html {
  height:100%;
  background-image: linear-gradient(to right top, #8e44ad 0%, #3498db 100%);
}

nav {
  max-width: 960px;
  margin: 0 auto;
  padding: 60px 0;
}

nav ul {
  text-align: center;
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.1), inset 0 0 1px rgba(255, 255, 255, 0.6);
  list-style: none;
  padding: 0;
}

nav ul li {
  display: inline-block;
  position: relative;
}

nav ul li a, nav ul li span {
  padding: 18px;
  font-family: "Open Sans";
  text-transform: uppercase;
  color: rgba(0, 35, 122, 0.5);
  font-size: 18px;
  text-decoration: none;
  display: block;
  cursor: pointer;
}

nav ul li a:hover, nav ul li span:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(0, 35, 122, 0.7);
}

.dropdown-menu {
  display: none;
  position: absolute;
  background-color: white;
  padding: 10px;
  list-style: none;
  top: 100%;
  left: 0;
}

li:hover > .dropdown-menu {
  display: block;
}
</style>
