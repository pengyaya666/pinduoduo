<template>
  <div class="container">
    <div class="title">
      <span>修改职位分类</span>
      <span class="back" @click="back">
        <i class="iconfont icon-fanhui"></i> 返回
      </span>
    </div>
    <el-divider></el-divider>
    <div class="wrap">
      <el-row>
        <el-col :lg="16" :md="20" :sm="24" :xs="24">
          <el-form
            :model="form"
            status-icon
            ref="form"
            label-width="100px"
            v-loading="loading"
            @submit.native.prevent
          >
            <el-form-item label="分类名称" prop="name">
              <el-input
                size="medium"
                v-model="form.name"
                placeholder="请输入职位分类名称"
              ></el-input>
            </el-form-item>
            <el-form-item label="分类描述" prop="description">
              <el-input
                size="medium"
                type="textarea"
                :rows="4"
                v-model="form.description"
                placeholder="请输入职位分类描述"
              >
              </el-input>
            </el-form-item>
            <el-form-item class="submit">
              <el-button type="primary" @click="submitForm">保 存</el-button>
              <el-button @click="resetForm('form')">重 置</el-button>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
  
  <script>
export default {
  data() {
    return {
      loading: false,
      form: {
        name: "分类名称示例",
        description: "分类描述示例",
      },
    };
  },
  methods: {
    submitForm() {
      // 模拟保存逻辑
      this.$message.success("保存成功");
      this.$emit("editClose");
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    back() {
      this.$emit("editClose");
    },
  },
};
</script>
  
  <style scoped>
  .el-divider--horizontal {
    margin: 0;
  }
.title {
      height: 59px;
      line-height: 59px;
      color: skyblue;
      font-size: 16px;
      font-weight: 500;
      text-indent: 40px;
  }
.back {
        float: right;
        margin-right: 40px;
        cursor: pointer;
      }
 .wrap {
      padding: 20px;
    }
  
 .submit {
      float: left;
    }
  </style>
  