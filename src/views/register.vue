<template>
  <div id="poster">
    <el-form
      :model="ruleForm"
      label-position="top"
      status-icon
      :rules="rules"
      ref="ruleForm"
      label-width="80px"
      class="register-container"
    >
      <h3 class="register_title">管理员账号注册</h3>

      <el-form-item label="姓名" prop="username">
        <el-input
          type="text"
          v-model="ruleForm.username"
          prefix-icon="el-icon-user-solid"
          placeholder="请输入姓名"
        ></el-input>
      </el-form-item>

      <el-form-item label="账号" prop="userid">
        <el-input
          type="text"
          v-model="ruleForm.userid"
          prefix-icon="el-icon-user-solid"
          placeholder="请输入账号"
        ></el-input>
      </el-form-item>

      <el-form-item label="密钥" prop="secretkey">
        <el-input
          type="text"
          v-model="ruleForm.secretkey"
          prefix-icon="el-icon-key"
          placeholder="请输入密钥"
        ></el-input>
      </el-form-item>

      <el-form-item label="密码" prop="password">
        <el-input
          type="password"
          v-model="ruleForm.password"
          autocomplete="off"
          placeholder="请输入密码"
          prefix-icon="el-icon-lock"
        ></el-input>
      </el-form-item>

      <el-form-item label="确认密码" prop="checkPass">
        <el-input
          type="password"
          v-model="ruleForm.checkPass"
          autocomplete="off"
          placeholder="请再输入一次密码"
        ></el-input>
      </el-form-item>

      <el-form-item>
        <el-button
          type="primary"
          style="background: skyblue; border: none"
          v-on:click="toLogin()"
          icon="el-icon-back"
          class="button1"
        >
          回到登录
        </el-button>
        <el-button
          type="primary"
          style="background: skyblue; border: none"
          @click="submitForm('ruleForm')"
          icon="el-icon-right"
          class="button2"
          >注册</el-button
        >
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
export default {
  name: "Register",
  data() {
    var validatePass = (rule, value, callback) => {
      //检查密码是否合法
      if (value === "") {
        callback(new Error("请输入密码"));
      } else {
        if (this.ruleForm.checkPass !== "") {
          this.$refs.ruleForm.validateField("checkPass");
        }
        callback();
      }
    };
    var validatePass2 = (rule, value, callback) => {
      //检查重复密码是否合法
      if (value === "") {
        callback(new Error("请再次输入密码"));
      } else if (value !== this.ruleForm.password) {
        callback(new Error("两次输入密码不一致!"));
      } else {
        callback();
      }
    };
    return {
      ruleForm: {
        userid: "",
        username: "",
        secretkey: "",
        password: "",
        checkPass: "",
      },
      rules: {
        password: [{ validator: validatePass, trigger: "blur" }],
        checkPass: [{ validator: validatePass2, trigger: "blur" }],
        userid: [{ required: true, message: "不能为空", trigger: "blur" }],
        username: [{ required: true, message: "不能为空", trigger: "blur" }],
        secretkey: [{ required: true, message: "不能为空", trigger: "blur" }],
      },
    };
  },

  methods: {
    //注册按钮
    submitForm(ruleForm) {
      //检查用户名，密码等是否已经输入完成
      if (
        this.ruleForm.username === "" ||
        this.ruleForm.checkPass === "" ||
        this.ruleForm.userid === "" ||
        this.ruleForm.secretkey === "" ||
        this.ruleForm.password === ""
      ) {
        this.$message({
          message: "信息填写不完整",
          type: "error",
        });
        return;
      }
      //此时表单内容已经输入完全
      var that = this;
      // this.$axios({
      //   method:'POST',
      //   url:'http://localhost:8989/register',
      //   data:{
      //     userId:this.ruleForm.userid,
      //     userName:this.ruleForm.username,
      //     secretKey:this.ruleForm.secretkey,
      //     password:this.ruleForm.password,
      //   }
      // }).then(function (response){
      //   if(response.data.message==="该账号已存在，请前往登录" || response.data.message==="密钥错误" || !response.data.success){
      //     that.$message({
      //       message: response.data.message,
      //       type: 'error'
      //     });
      //     return;
      //   }
      //   if(response.data.message==="注册成功"|| response.data.success){
      //     that.$message({
      //       message: '注册成功！',
      //       type: 'success'
      //     });
      //     that.$router.push({path:'/'})
      //   }
      // }).catch(function (error){
      //   that.$message({
      //     message: '服务器错误，请稍后重试！',
      //     type: 'error'
      //   });
      // })
      that.$message({
        message: "注册成功！",
        type: "success",
      });
      that.$router.push({ path: "/" });
    },

    toLogin() {
      this.$router.push({ path: "/login" });
    },
  },
};
</script>
<style scoped>
#poster {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: url(https://pic.imgdb.cn/item/666bb136d9c307b7e91fc267.png)
    no-repeat center center;
  background-size: 80vw 90vh;
  background-color: #f5f5f5;
  font-family: Arial, Helvetica, sans-serif;
}
.register-container {
  width: 400px;
  margin: 100px auto;
  padding: 20px;
  background-color: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}
.register_title {
  text-align: center;
  margin-bottom: 20px;
  font-size: 24px;
  color: #505458;
}
.el-form-item {
  margin-bottom: 15px;
}
.el-form-item label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #606266;
}
.el-input {
  width: 100%;
}
.el-form-item {
  margin-bottom: 15px;
  text-align: center; /* 居中对齐按钮 */
}
.el-button {
  width: 150px;
  /* margin: 0 10px; */
  background: skyblue;
  text-align: center;
  border: none;
}
.button1 {
  margin-left: 30px;
}
</style>
