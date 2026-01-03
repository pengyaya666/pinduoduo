<template>
    <!-- 发布职位页面 -->
    <div class="container" v-if="!showCreate">
      <div class="title">
        <span>新增职位</span>
      </div>
      <el-divider></el-divider>
      <div class="wrap">
        <el-row>
          <el-col :lg="16" :md="20" :sm="24" :xs="24">
            <el-form :model="form" status-icon ref="form" label-width="100px" v-loading="loading" @submit.native.prevent>
              <el-form-item label="职位名称" prop="title">
                <el-input size="medium" v-model="form.title" placeholder="请填写职位名称"></el-input>
              </el-form-item>
              <el-form-item label="职位分类" prop="category_id">
                <el-input size="medium" v-model="form.category" placeholder="请填写职位所属分类"></el-input>
              </el-form-item>
              <el-form-item label="招聘人数" prop="quantity">
                <el-input size="medium" v-model="form.quantity" placeholder="请填写职位招聘人数"></el-input>
              </el-form-item>
              <el-form-item label="薪资">
                <el-input size="medium" v-model="form.salary_down" style="width: 100%" placeholder="请填写薪资范围"></el-input>
              </el-form-item>
              <el-form-item label="工作地点" prop="city">
                <el-input size="medium" v-model="form.city" placeholder="请填写工作地点"></el-input>
              </el-form-item>
              <el-form-item label="职位要求" prop="requirement">
                <el-input size="medium" type="textarea" :rows="4" v-model="form.requirement" placeholder="请填写职位要求"></el-input>
              </el-form-item>
              <el-form-item label="公司名称">
                <el-input size="medium" v-model="form.company_name" disabled></el-input>
              </el-form-item>
              <el-form-item class="submit">
                <el-button type="primary" @click="submitForm" :disabled="isdisable">保 存</el-button>
                <el-button @click="resetForm">重 置</el-button>
              </el-form-item>
            </el-form>
          </el-col>
        </el-row>
      </div>
    </div>
  
    <!-- 企业认证 -->
    <company-create v-else @createClose="createClose"></company-create>
  </template>
  
  <script>
  export default {
    data() {
      return {
        showCreate: false, // 控制是否显示企业认证组件
        loading: false,
        form: {
          title: '',
          category: '',
          quantity: '',
          salary_down: '',
          city: '',
          requirement: '',
          company_name: '示例公司名称'
        },
        isdisable: false
      }
    },
    methods: {
      submitForm() {
        // 提交表单逻辑，可以根据表单数据进行相应的处理
        this.$message.success('保存成功')
        // 提交成功后的操作
      },
      resetForm() {
        this.form = {
          title: '',
          category: '',
          quantity: '',
          salary_down: '',
          city: '',
          requirement: '',
          company_name: '示例公司名称'
        }
      },
      createClose() {
        this.showCreate = false
      },
    }
  }
  </script>
  
  <style scoped>
.title {
      height: 59px;
      line-height: 59px;
      color: #333;
      font-size: 16px;
      font-weight: 500;
      text-indent: 40px;
    }
  
    .wrap {
      padding: 20px;
    }
  
    .submit {
      float: left;
    }
  </style>
  