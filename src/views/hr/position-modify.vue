<template>
    <div class="container">
      <div class="title">
        <span>修改职位信息</span>
        <span class="back" @click="back">
          <i class="iconfont icon-fanhui"></i> 返回
        </span>
      </div>
      <el-divider></el-divider>
      <div class="wrap">
        <el-row>
          <el-col :lg="16" :md="20" :sm="24" :xs="24">
            <el-form :model="form" status-icon ref="form" label-width="100px" v-loading="loading" @submit.native.prevent>
              <el-form-item label="职位名称" prop="title">
                <el-input size="medium" v-model="form.title"></el-input>
              </el-form-item>
  
              <el-form-item label="职位分类" prop="category_id">
                <el-input size="medium" v-model="form.category_id"></el-input>
              </el-form-item>
  
              <el-form-item label="职位浏览量">
                <el-input size="medium" v-model="form.hits" disabled></el-input>
              </el-form-item>
              <el-form-item label="招聘人数" prop="quantity">
                <el-input size="medium" v-model="form.quantity"></el-input>
              </el-form-item>
              <el-form-item label="薪资">
                <el-input size="medium" v-model="form.salary"></el-input>
              </el-form-item>
              <el-form-item label="工作地点" prop="city">
                <el-input size="medium" v-model="form.city"></el-input>
              </el-form-item>
              <el-form-item label="职位要求" prop="requirement">
                <el-input size="medium" type="textarea" :rows="4" v-model="form.requirement">
                </el-input>
              </el-form-item>
              <el-form-item label="公司名称">
                <el-input size="medium" v-model="form.company_name" disabled></el-input>
              </el-form-item>
              <el-form-item label="公司简介">
                <el-input size="medium" type="textarea" :rows="4" v-model="form.company_desc" disabled>
                </el-input>
              </el-form-item>
              <el-form-item class="submit">
                <el-button type="primary" @click="submitForm">保 存</el-button>
                <el-button @click="resetForm">重 置</el-button>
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
          title: '',
          category_id: '',
          hits: 0,
          quantity: 0,
          salary: '',
          city: '',
          requirement: '',
          company_name: '',
          company_desc: '',
        },
      };
    },
    methods: {
      back() {
        // 返回上一页的逻辑
      },
      submitForm() {
        // 提交表单的逻辑
      },
      resetForm() {
        // 重置表单的逻辑
      },
    },
  };
  </script>
  
  <style scoped>
  .container {
    padding: 20px;
  }
  
  .title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 10px;
  }
  
  .wrap {
    background-color: #f5f7fa;
    padding: 20px;
  }
  
  .el-form-item__content {
    display: flex;
    align-items: center;
  }
  
  .submit {
    text-align: center;
    margin-top: 20px;
  }
  </style>
  