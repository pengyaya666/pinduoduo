<template>
    <div class="container" v-if="!showDetail">
      <div class="header">
        <div class="title" style="text-align: left;">未审核企业</div>
      </div>
      <el-table stripe :data="tableData">
        <el-table-column prop="name" label="公司名称" width="180"></el-table-column>
        <el-table-column prop="logo" label="公司logo" width="220">
          <template #default="{ row }">
            <el-image v-if="row.logo" :src="row.logo" style="max-height: 50px; max-width: 100px;"></el-image>
          </template>
        </el-table-column>
        <el-table-column prop="foreign_name" label="公司外文名" width="200"></el-table-column>
        <el-table-column prop="city" label="总部地点" width="200"></el-table-column>
        <el-table-column prop="mission" label="公司使命" width="200" show-overflow-tooltip></el-table-column>
        <el-table-column fixed="right" label="操作" width="360">
          <template #default="{ row }">
            <el-button @click="handleDetail(row)" type="primary" plain size="mini">查看</el-button>
            <el-button @click="handlePass(row)" type="success" plain size="mini">通过</el-button>
            <el-button @click="handleFail(row)" type="warning" plain size="mini">不通过</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <!-- 详情页 -->
    <company-detail v-else @detailClose="detailClose" :detailCompanyID="detailCompanyID"></company-detail>
  </template>
  
  <script>
  export default {
    data() {
      return {
        showDetail: false,
        detailCompanyID: null,
        tableData: [
          { name: '公司A', logo: 'https://img2.imgtp.com/2024/05/20/5PiyAhtu.png', foreign_name: 'Company A', city: 'City A', mission: 'Mission A' },
          { name: '公司B', logo: 'https://img2.imgtp.com/2024/05/20/C3ki9SDV.png', foreign_name: 'Company B', city: 'City B', mission: 'Mission B' },
          { name: '公司C', logo: 'https://img2.imgtp.com/2024/05/20/2Fh3QOwG.png', foreign_name: 'Company C', city: 'City C', mission: 'Mission C' },
          // 添加更多静态数据
        ]
      };
    },
    methods: {
      handleDetail(row) {
        this.showDetail = true;
        this.detailCompanyID = row.id; // 假设每个公司有唯一的 id
      },
      handlePass(row) {
        // 处理通过操作
      },
      handleFail(row) {
        // 处理不通过操作
      },
      detailClose() {
        this.showDetail = false;
        this.detailCompanyID = null;
      }
    }
  };
  </script>
  <style lang="css" scoped>
  .container {
    padding: 0 30px;
  }
  
  .container .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .container .header .title {
    height: 59px;
    line-height: 59px;
    color: skyblue;
    font-size: 16px;
    font-weight: 500;
  }
  
  .container .pagination {
    display: flex;
    justify-content: flex-end;
    margin: 20px;
  }
  </style>