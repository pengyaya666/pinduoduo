<template>
    <div class="container">
      <div class="header">
        <div class="title" :style="{ 'text-align': 'left' }">我的面试</div>
      </div>
      <el-table stripe :data="tableData" :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }">
        <el-table-column label="职位名称" width="300">
          <template v-slot="scope">
            <p>{{ scope.row.title }}</p>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="所属公司" width="250"></el-table-column>
        <el-table-column prop="city" label="工作地点" width="250"></el-table-column>
        <el-table-column label="面试状态">
          <template v-slot="scope">
            <el-tag v-if="scope.row.status === 0" type="info">未开始</el-tag>
            <el-tag v-if="scope.row.status === 1" type="success">通知面试</el-tag>
            <el-tag v-if="scope.row.status === 2" type="success">面试通过</el-tag>
            <el-tag v-if="scope.row.status === 3" type="danger">面试未通过</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <el-dialog :visible="resultshow" title="面试进度">
        <div style="margin:40px">
          <el-steps :space="200" :active="2" finish-status="success" process-status="process" align-center>
            <el-step title="进入面试"></el-step>
            <el-step title="面试中"></el-step>
            <el-step title="等待面试结果"></el-step>
            <el-step title="面试通过"></el-step>
            <el-step title="面试未通过" status="error"></el-step>
          </el-steps>
        </div>
      </el-dialog>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        resultshow: false,
        tableData: [
          { title: '前端开发工程师', name: 'ABC科技有限公司', city: '上海', status: 2 },
          { title: '数据分析师', name: '数据研究院', city: '北京', status: 1 },
          { title: 'Java软件工程师', name: '优软科技有限公司', city: '广州', status: 3 }
        ],
      }
    },
  }
  </script>
  
  <style scoped>
  .container {
    padding: 0 30px;
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .title {
        height: 59px;
        line-height: 59px;
        color: #333; /* 直接给予颜色值 */
        font-size: 16px;
        font-weight: 500;
      }
    }
  }
  </style>
  