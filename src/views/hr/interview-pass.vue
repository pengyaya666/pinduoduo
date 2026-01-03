<template>
    <div class="container" v-if="!showDetail">
      <div class="header">
        <div class="title">查看面试名单</div>
      </div>
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>名字</th>
              <th>手机</th>
              <th>邮箱</th>
              <th>申请职位</th>
              <th>面试状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in tableData" :key="index">
              <td>{{ item.nickname }}</td>
              <td>{{ item.tel }}</td>
              <td>{{ item.email }}</td>
              <td>{{ item.title }}</td>
              <td>
                <span v-if="item.status === 0" class="info-tag">未开始</span>
                <span v-if="item.status === 1" class="success-tag">通知面试</span>
                <span v-if="item.status === 2" class="success-tag">面试通过</span>
                <span v-if="item.status === 3" class="danger-tag">面试未通过</span>
              </td>
              <td>
                <button @click="handleDetail(item)" class="detail-button">查看简历</button>
                <button v-if="item.status < 2" @click="onOpen(item)" class="success-button">录入面试结果</button>
                <button v-else @click="onOpen(item)" class="info-button">重新录入结果</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- 录入面试结果 -->
      <div class="dialog-container" v-if="resultshow">
        <div class="dialog">
          <h3 class="dialog-title">录入面试结果</h3>
          <div class="form-container">
            <div class="form-item">
              <label for="status" class="label">面试结果</label>
              <div class="radio-group">
                <input type="radio" id="pass" name="status" value="pass" v-model="resultData.status">
                <label for="pass" class="radio-label">面试通过</label>
                <input type="radio" id="fail" name="status" value="fail" v-model="resultData.status">
                <label for="fail" class="radio-label">面试未通过</label>
              </div>
            </div>
            <div class="form-item">
              <label for="comments" class="label">面试评价</label>
              <textarea id="comments" v-model="resultData.comments" class="text-area" placeholder="请输入面试评价"></textarea>
            </div>
          </div>
          <div class="footer">
            <button @click="close" class="cancel-button">取消</button>
            <button @click="handelConfirm" class="confirm-button">确定</button>
          </div>
        </div>
      </div>
      <div class="pagination">
        <div class="page-container" v-if="refreshPagination">
          <button @click="handleCurrentChange('prev')" class="page-button">上一页</button>
          <span class="page-info">第{{ currentPage }}页 / 共{{ pageCount }}页</span>
          <button @click="handleCurrentChange('next')" class="page-button">下一页</button>
        </div>
      </div>
    </div>
    <!-- 简历详情页 -->
    <resume-detail v-else @detailClose="detailClose" :detailResumeID="detailResumeID" :applicationID="applicationID"
      :applicationState="applicationState"></resume-detail>
  </template>
  
  <script>
  export default {
    data() {
      return {
        showDetail: false,
        loading: false,
        tableData: [
          { nickname: '张三', tel: '13812345678', email: 'zhangsan@example.com', title: '前端工程师', status: 0 },
          { nickname: '李四', tel: '13987654321', email: 'lisi@example.com', title: '后端工程师', status: 1 },
          { nickname: '王五', tel: '13611112222', email: 'wangwu@example.com', title: '产品经理', status: 2 },
          { nickname: '赵六', tel: '13533334444', email: 'zhaoliu@example.com', title: 'UI设计师', status: 3 }
        ],
        resultshow: false,
        resultData: {
          status: '',
          comments: ''
        },
        statusOptions: [
          { label: '面试通过', value: 'pass' },
          { label: '面试未通过', value: 'fail' }
        ],
        rules: {
          status: [
            { required: true, message: '请选择面试结果', trigger: 'blur' }
          ],
          comments: [
            { required: true, message: '请输入面试评价', trigger: 'blur' }
          ]
        },
        currentPage: 1,
        pageCount: 10,
        refreshPagination: true,
        totalNums: 100
      }
    },
    methods: {
      handleDetail(row) {
        // 查看简历详情
      },
      onOpen(row) {
        // 打开录入面试结果对话框
        this.resultshow = true;
        this.resultData = {
          status: '',
          comments: ''
        };
      },
      close() {
        // 关闭录入面试结果对话框
        this.resultshow = false;
      },
      handelConfirm() {
        // 处理确定录入面试结果
      },
      handleCurrentChange(type) {
        if (type === 'prev') {
          // 上一页
        } else if (type === 'next') {
          // 下一页
        }
      },
      detailClose() {
        // 关闭简历详情页
        this.showDetail = false;
      }
    }
  }
  </script>
  
  <style>
  .container {
    padding: 20px;
  }
  .header {
    text-align: center;
    margin-bottom: 20px;
  }
  .table-container {
    overflow-x: auto;
  }
  .table {
    width: 100%;
    border-collapse: collapse;
  }
  .table th,
  .table td {
    padding: 8px 10px;
    text-align: center;
    border: 1px solid #ccc;
  }
  .info-tag {
    color: #409EFF;
  }
  .success-tag {
    color: #67C23A;
  }
  .danger-tag {
    color: #F56C6C;
  }
  .detail-button,
  .success-button,
  .info-button {
    padding: 5px 10px;
    margin: 0 5px;
    border: none;
    cursor: pointer;
  }
  .success-button,
  .info-button {
    display: none;
  }
  .dialog-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999;
    display: none;
  }
  .dialog {
    width: 400px;
    background-color: #fff;
    padding: 20px;
    border-radius: 5px;
  }
  .dialog-title {
    text-align: center;
    margin-bottom: 20px;
  }
  .form-container {
    margin-bottom: 20px;
  }
  .form-item {
    margin-bottom: 10px;
  }
  .label {
    display: block;
    margin-bottom: 5px;
  }
  .radio-group {
    margin-bottom: 10px;
  }
  .radio-label {
    margin-right: 10px;
  }
  .text-area {
    width: 100%;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  .footer {
    text-align: center;
  }
  .cancel-button,
  .confirm-button {
    padding: 8px 20px;
    margin: 0 10px;
    border: none;
    cursor: pointer;
  }
  .pagination {
    text-align: center;
    margin-top: 20px;
  }
  .page-container {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-button {
    padding: 8px 20px;
    margin: 0 10px;
    border: none;
    cursor: pointer;
  }
  .page-info {
    font-size: 14px;
  }
  </style>
  