<template>
  <nav>
    <router-link
      to="/"
      class="nav-link"
    >首页</router-link
    >
    |
    <router-link
      to="/about"
      class="nav-link"
    >进入后台</router-link
    >
    <router-link
      to="/login"
      class="nav-link"
    >登录</router-link
    >
  </nav>
  <router-view />
</template>

<script>
export default {
  methods: {
    handleLogin() {
      this.$router.push("/login");
    },
  },
};
</script>

<style lang="less">
#app {
  font-family: '宋体', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

.nav-link {
  font-size: 24px;
  padding: 10px 30px;
  text-decoration: none;
  color: rgb(201, 236, 250);
  font-weight: bold;
}

.nav-link:hover {
  color: #409eff;
}

.nav-link.router-link-exact-active {
  color: rgb(201, 236, 250);
  background-color: lightgray;
  border-radius: 10px;
}
</style>
