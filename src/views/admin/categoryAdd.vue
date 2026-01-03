<template>
  <div class="container">
    <div class="title">新建职位分类</div>
    <div class="wrap">
      <el-row>
        <el-col :lg="16" :md="20" :sm="24" :xs="24">
          <el-form
            :model="form"
            status-icon
            label-width="100px"
            @submit.native.prevent
          >
            <el-form-item label="分类名称" prop="name">
              <el-input
                size="medium"
                v-model="form.name"
                placeholder="请填写职位分类名称"
              ></el-input>
            </el-form-item>
            <el-form-item label="分类描述" prop="description">
              <el-input
                size="medium"
                type="textarea"
                :autosize="{ minRows: 4, maxRows: 8 }"
                placeholder="请输入职位分类描述"
                v-model="form.description"
              ></el-input>
            </el-form-item>

            <el-form-item class="submit">
              <el-button type="primary" @click="saveCategory" :loading="loading"
                >保存</el-button
              >
              <el-button @click="resetForm">重置</el-button>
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
      form: {
        name: "",
        description: "",
      },
      loading: false,
    };
  },
  methods: {
    saveCategory() {
      // 模拟保存数据
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
        this.$message.success("保存成功");
        this.resetForm();
      }, 1000);
    },
    resetForm() {
      this.form.name = "";
      this.form.description = "";
    },
  },
};
</script>
  
  <style scoped>
.title {
    height: 59px;
    line-height: 59px;
    color: #333;
    font-size: 16px;
    font-weight: 500;
    text-indent: 40px;
    border-bottom: 1px solid #dae1ec;
  }
  .wrap {
    padding: 20px;
  }

  .submit {
    float: left;
  }
</style>
  