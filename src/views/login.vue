<template>
  <div class="login-container">
    <el-form
      :model="loginForm"
      :rules="rules"
      ref="loginForm"
      class="login-form"
    >
      <h1>聘多多</h1>
      <el-form-item class="login-button">
        <div class="login-text">
          <img
            src="https://pic.imgdb.cn/item/666be3c4d9c307b7e975ee2b.png"
            alt=""
            class="login-icon"
          />登录
        </div>
      </el-form-item>
      <!-- 用户名输入框 -->
      <el-form-item label="用户:">
        <el-input
          id="username"
          v-model="loginForm.username"
          placeholder="请输入用户ID"
        ></el-input>
      </el-form-item>
      <!-- 密码输入框 -->
      <el-form-item label="密码:">
        <el-input
          id="password"
          type="password"
          v-model="loginForm.password"
          placeholder="请输入密码"
        ></el-input>
      </el-form-item>
      <!-- 用户类型选择 -->
      <el-form-item>
        <el-radio-group v-model="loginForm.userType">
          <el-radio label="1">学生</el-radio>
          <el-radio label="2">企业</el-radio>
          <el-radio label="3">管理员</el-radio>
        </el-radio-group>
      </el-form-item>
      <!-- 登录和注册按钮 -->
      <el-form-item class="login-buttons">
        <el-button type="primary" @click="handleLogin('loginForm')">登录</el-button>
        <el-button @click="handleRegister">注册</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      loginForm: {
        userId: "",
        username: "",
        password: "",
        userType: "1", // 默认选中学生
      },
      rules: {
        userId: [
          { required: true, message: "用户名ID不能为空", trigger: "blur" },
        ],
        password: [{ required: true, message: "请输入密码", trigger: "blur" }],
      },
    };
  },
  methods: {
    handleLogin(loginForm) {
       // 发起登录请求
      // axios
      //   .post("http://localhost:8989/login", {
      //     username: this.loginForm.username,
      //     password: this.loginForm.password,
      //     userType: this.loginForm.userType,
      //   })
      //   .then((response) => {
      //     if (response.data.success) {
      //       console.log(response.data.data.user);
      //       // 存储用户信息等操作
      // 存储用户信息
      // sessionStorage.setItem('userId', response.data.data.user.userId);
      //   sessionStorage.setItem('type', response.data.data.user.type);
      //   sessionStorage.setItem('userName', response.data.data.user.userName);
      //       this.$message({
      //         message: "登录成功",
      //         type: "success",
      //       });
      //       // 跳转到首页或其他页面
      //       this.$router.push({ path: "/" });
      //     } else {
      //       this.$message({
      //         message: response.data.message,
      //         type: "error",
      //       });
      //     }
      //   })
      //   .catch((error) => {
      //     this.$message({
      //       message: "服务器错误，请稍后重试！",
      //       type: "error",
      //     });
      //   });
      //检查用户名，密码等是否已经输入完成
      if (    
        this.loginForm.userId === "" ||
        this.loginForm.password === ""
      ) {
        this.$message({
          message: "信息填写不完整",
          type: "error",
        });
        return;
      }
      var that = this;
      that.$router.push({
        path: "/",
      });
      that.$message({
        message: "登录成功",
        type: "success",
      });
    },
    handleRegister() {
      // 在这里处理注册逻辑，比如导航到注册页面
      console.log("导航到注册页面");
      // 跳转到Layout页面
      this.$router.push({
        path: "/register",
      });
    },
  },
};
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: url(https://pic.imgdb.cn/item/666bebabd9c307b7e984ad7c.png)
    no-repeat center center;
  background-size: 80vw 100vh;
  background-color: #f5f5f5;
}
.login-form {
  width: 360px;
  padding: 40px 30px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  text-align: center;
}
.login-button {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}
.el-input {
  width: 320px;
}
.el-radio-group {
  width: 100%;
  display: flex;
  justify-content: center;
}
.login-buttons {
  width: 360px;
  margin: 0 120px;
}
.login-icon {
  width: 15px;
  height: 15px;
  margin-right: 8px;
}
.login-text {
  font-size: 16px;
  height: 20px;
  padding-left: 30px;
  line-height: 10px;
  color: #1a99dc;
}
</style>
