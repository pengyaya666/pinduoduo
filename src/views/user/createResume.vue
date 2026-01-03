<template>
  <div class="container">
    <div class="title">
      <span>创建简历</span>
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
            <el-form-item label="专业技能" prop="ability">
              <el-input size="medium" v-model="form.ability" placeholder="请填写专业技能"></el-input>
            </el-form-item>
            <el-form-item label="工作经历" prop="work_experience">
              <el-input size="medium" v-model="form.work_experience" placeholder="请填写工作经历"></el-input>
            </el-form-item>
            <el-form-item label="项目经历" prop="project_experience">
              <el-input size="medium" v-model="form.project_experience" placeholder="请填写项目经历"></el-input>
            </el-form-item>
            <el-form-item label="教育经历" prop="education_experience">
              <el-input size="medium" v-model="form.education_experience" placeholder="请填写教育经历"></el-input>
            </el-form-item>
            <el-form-item label="个人总结" prop="personal_summary">
              <el-input size="medium" v-model="form.personal_summary" placeholder="请填写个人总结"></el-input>
            </el-form-item>
            <el-form-item class="submit">
              <el-button type="primary" @click="submitForm('form')">保 存</el-button>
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
        components: {},
        data() {
            return {
                loading: false,
                form: {},
            }
        },
        async mounted() {},
        methods: {
            // 制作简历
            async submitForm(formName) {
                try {
                    this.loading = true;
                    // TODO: 添加表单验证和数据提交逻辑
                    // 例如: 使用 this.$refs[formName].validate() 来验证表单
                    // 然后调用 Resume 模型的相应方法来保存数据

                    // 假设提交成功，关闭加载状态
                    this.loading = false;
                    this.$message({
                        message: '简历保存成功',
                        type: 'success'
                    });
                } catch (error) {
                    // 处理错误，例如显示错误消息
                    this.loading = false;
                    this.$message.error('保存简历时出错');
                    console.error(error);
                }
            },
            resetForm(formName) {
                this.$refs[formName].resetFields();
            }
        }
    }
</script>

<style scoped>
.el-divider--horizontal {
    margin: 0;
}

.container {
    background-color: #f8f8f9;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
}

.container .title {
    height: 59px;
    line-height: 59px;
    color: #3478f6; /* Light blue color */
    font-size: 16px;
    font-weight: 500;
    text-indent: 40px;
    background-color: #ffffff;
    border-bottom: 1px solid #ececec;
    font-family: "SimSun", "宋体", serif; /* 设置字体为宋体 */
}

.container .wrap {
    padding: 20px;
    font-family: "SimSun", "宋体", serif; /* 设置字体为宋体 */
}

.container .submit {
    margin-top: 20px;
}

.el-button {
    margin-right: 10px;
}
</style>
