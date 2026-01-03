<template>
    <div class="container" v-if="!showDetail && !showHot">
      <div class="header">
        <div class="title">欢迎使用聘多多</div>
      </div>
      <!-- 搜索框 -->
      <div class="box">
        <div class="left">
          <input v-model="keyword" placeholder="请输入职位名称" />
          <button @click="onSearch">搜索</button>
        </div>
        <div class="right" @click.prevent="handleHot">热门职位推荐</div>
      </div>
      <transition name="fade">
        <div class="search" v-if="keyword">
          <p class="search-tip">
            搜索“
            <span class="search-keyword">{{ keyword }}</span>”, 找到
            <span class="search-num">{{ totalNums }}</span> 条职位信息
          </p>
          <button class="search-back" @click="clearKeyword">返回全部职位</button>
        </div>
      </transition>
      <!-- 职位列表 -->
      <el-table stripe :data="tableData">
        <el-table-column prop="title" label="职位名称" width="250"></el-table-column>
        <el-table-column prop="city" label="工作地点" width="250"></el-table-column>
        <el-table-column label="薪资" width="250">
          <template #default="{ row }">{{ row.salary_down }}-{{ row.salary_up }}</template>
        </el-table-column>
        <el-table-column prop="quantity" label="招聘人数" width="250"></el-table-column>
        <el-table-column label="操作" width="360">
          <template #default="{ row }">
            <el-button @click="viewDetail(row)" type="primary" plain size="mini">查看</el-button>
            <el-button @click="deliverResume(row)" type="success" plain size="mini">投递简历</el-button>
            <el-button @click="collectPosition(row)" type="info" plain size="mini">收藏职位</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页器 -->
      <el-pagination @current-change="handleCurrentChange" :background="true" :page-size="pageCount"
        :current-page="currentPage" :total="totalNums">
      </el-pagination>
    </div>
    <!-- 职位详情 -->
    <jobDetail v-if="showDetail" @detailClose="detailClose" :detailPositionID="detailPositionID"></jobDetail>
    <!-- 热招职位 -->
    <hotCompany v-if="showHot" @hotClose="hotClose"></hotCompany>
  </template>
  
  <script>
  import jobDetail from './home/jobDetail.vue' // 导入职位详情组件
  import hotCompany from './home/hotCompany.vue'// 导入热招职位组件
  
  export default {
    data() {
      return {
        showDetail: false,
        showHot: false,
        keyword: '',
        tableData: [
        { id: 1, title: '前端工程师', city: '上海', salary_down: 10000, salary_up: 15000, quantity: 3 },
        { id: 2, title: 'Java开发工程师', city: '北京', salary_down: 12000, salary_up: 18000, quantity: 5 },
        { id: 3, title: '数据分析师', city: '广州', salary_down: 11000, salary_up: 16000, quantity: 4 },
        { id: 4, title: '网络工程师', city: '深圳', salary_down: 13000, salary_up: 19000, quantity: 6 },
        { id: 5, title: 'UI/UX设计师', city: '杭州', salary_down: 12000, salary_up: 17000, quantity: 4 },
        { id: 6, title: '产品经理', city: '成都', salary_down: 15000, salary_up: 20000, quantity: 7 },
        { id: 7, title: '软件测试工程师', city: '南京', salary_down: 10000, salary_up: 15000, quantity: 3 },
        { id: 8, title: '系统架构师', city: '武汉', salary_down: 14000, salary_up: 20000, quantity: 6 },
        { id: 9, title: '运维工程师', city: '重庆', salary_down: 11000, salary_up: 16000, quantity: 4 },
        { id: 10, title: '大数据工程师', city: '天津', salary_down: 13000, salary_up: 18000, quantity: 5 },
        { id: 11, title: '人工智能工程师', city: '苏州', salary_down: 15000, salary_up: 20000, quantity: 7 },
        { id: 12, title: '电气工程师', city: '西安', salary_down: 12000, salary_up: 17000, quantity: 4 },
        ], // 假数据，请根据实际情况替换
        totalNums: 100, // 假数据，请根据实际情况替换
        pageCount: 10, // 假数据，请根据实际情况替换
        currentPage: 1, // 假数据，请根据实际情况替换
        detailPositionID: null, // 假数据，请根据实际情况替换
      }
    },
    methods: {
      onSearch() {
        // 根据关键字进行搜索
        // 实现搜索功能的逻辑
      },
      clearKeyword() {
        this.keyword = ''
      },
      viewDetail(row) {
        this.showDetail = true
        this.detailPositionID = row.id // 假设每个职位有一个唯一的id
      },
      deliverResume(row) {
        // 实现投递简历功能的逻辑
      },
      collectPosition(row) {
        // 实现收藏职位功能的逻辑
      },
      handleCurrentChange(page) {
        this.currentPage = page
        // 实现分页加载数据的逻辑
      },
      detailClose() {
        this.showDetail = false
        // 实现关闭职位详情的逻辑
      },
      handleHot() {
        this.showHot = true
        // 加载热招职位数据的逻辑
      },
      hotClose() {
        this.showHot = false
        // 实现关闭热招职位的逻辑
      },
    },
    components: {
      jobDetail,
      hotCompany
    },
  }
  </script>
  <style>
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
  color:skyblue;
  font-size: 25px;
  font-weight: 500;
  margin-left: 450px;
}

.container .search {
  height: 52px;
  width: 100%;
  background: rgba(57, 99, 188, 0.1);
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-top: 24px;
  margin-bottom: 24px;
}

.container .search .search-tip {
  margin-left: 40px;
  height: 52px;
  line-height: 52px;
  color: #354058;
  font-size: 14px;
}

.container .search .search-tip .search-keyword {
  color: blue;
}

.container .search .search-tip .search-num {
  color: #f4516c;
}

.container .search .search-back {
  margin: 8px 20px;
  height: 32px;
  background: #f4516c;
  border: none;
  border-radius: 2px;
  color: #fff;
  padding: 0 13px;
  font-size: 14px;
  cursor: pointer;
}

.container .box {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.container .box .left {
  margin-left: 280px;
}

.container .box .right {
  height: 59px;
  line-height: 59px;
  color: skyblue;
  font-size: 18px;
  font-weight: 400;
  margin-left: 50px;
  cursor: pointer;
}

.container .pagination {
  display: flex;
  justify-content: flex-end;
  margin: 30px;
}

</style>
  