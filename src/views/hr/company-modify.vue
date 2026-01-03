<template>
    <!-- 我的企业信息页面 -->
    <div class="container" v-if="!showCreate">
      <div class="title">
        <span>我的企业信息</span>
      </div>
      <el-divider></el-divider>
      <div class="wrap">
        <div class="form-wrapper">
          <div class="form-item">
            <label>公司名称</label>
            <input type="text" v-model="form.name" disabled>
          </div>
          <div class="form-item">
            <label>公司外文名</label>
            <input type="text" v-model="form.foreign_name">
          </div>
          <div class="form-item">
            <label>总部地点</label>
            <input type="text" v-model="form.city">
          </div>
          <div class="form-item">
            <label>公司logo</label>
            <input type="file" accept="image/*">
          </div>
          <div class="form-item">
            <label>公司使命</label>
            <textarea v-model="form.mission"></textarea>
          </div>
          <div class="form-item" >
            <label>公司简介</label>
            <textarea v-model="form.description" style="height: 100px;"></textarea>
          </div>
          <div class="form-item">
            <label>认证状态</label>
            <span v-if="form.state" style="color:green">审核通过</span>
            <span v-else style="color:brown">待审核</span>
          </div>
          <div class="form-item submit">
            <button @click="submitForm">保 存</button>
            <button @click="resetForm">重 置</button>
          </div>
        </div>
      </div>
    </div>
  
    <!-- 企业认证 -->
    <company-create v-else @createClose="createClose"></company-create>
  </template>
  
  <script>
  export default {
    data() {
      return {
        showCreate: false,
        form: {
          name: '阿里巴巴',
          foreign_name: 'Alibaba',
          city: '中国杭州1',
          mission: '让天下没有难做的生意',
          description: '阿里巴巴集团经营多项业务，另外也从关联公司的业务和服务中取得经营商业生态系统上的支援。业务和关联公司的业务包括：淘宝网、天猫、聚划算、全球速卖通、阿里巴巴国际交易市场、1688、阿里妈妈、阿里云、蚂蚁金服、菜鸟网络等',
          state: false,
        }
      };
    },
    methods: {
      submitForm() {
        // 提交表单的逻辑，可以在这里进行一些前端验证
        console.log('保存表单数据:', this.form);
      },
      resetForm() {
        // 重置表单的逻辑
        this.form = {
          name: '公司名称示例',
          foreign_name: '',
          city: '',
          mission: '',
          description: '',
          state: false,
        };
      },
      createClose() {
        // 关闭企业认证弹窗的逻辑
        this.showCreate = false;
      }
    }
  };
  </script>
  
  <style>
  .container {
    padding: 20px;
  }
  
  .title {
    text-align: left;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 20px;
  }
  
  .wrap {
    background-color: #f5f7fa;
    padding: 20px;
  }
  
  .form-wrapper {
    max-width: 600px;
    margin: 0 auto;
  }
  
  .form-item {
    margin-bottom: 20px;
  }
  
  .form-item label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
  }
  
  .form-item input,
  .form-item textarea {
    width: 100%;
    padding: 10px;
    box-sizing: border-box;
  }
  
  .form-item.submit {
    text-align: center;
  }
  </style>
  