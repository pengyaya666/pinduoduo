<template>
  <div>
    <!-- 列表页面 -->
    <div class="container" v-if="!showEdit">
      <div class="header">
        <div class="title" style="text-align: left">我的收藏</div>
      </div>
      <!-- 表格 -->
      <el-table stripe :data="tableData">
        <el-table-column
          prop="title"
          label="职位名称"
          width="250"
        ></el-table-column>
        <el-table-column
          prop="city"
          label="工作地点"
          width="250"
        ></el-table-column>
        <el-table-column
          prop="salary_down"
          label="最低薪资"
          width="250"
        ></el-table-column>
        <el-table-column
          prop="salary_up"
          label="最高薪资"
          width="250"
        ></el-table-column>
        <el-table-column
          prop="quantity"
          label="招聘人数"
          width="250"
        ></el-table-column>
        <el-table-column fixed="right" label="操作" width="200px">
          <template v-slot="scope">
            <el-button
              @click.prevent="handleDetail(scope.row)"
              type="primary"
              plain
              size="small"
              round
              >查看</el-button
            >
            <el-button
              @click.prevent="handleDelete(scope.row)"
              type="danger"
              size="small"
              round
              plain
              >取消收藏</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </div>
    <!-- 详情页 -->
    <position-detail
      v-else
      @detailClose="detailClose"
      :detailPositionID="detailPositionID"
      :flag="false"
    >
    </position-detail>
  </div>
</template>
  <script>
export default {
  data() {
    return {
      showEdit: false,
      detailPositionID: "",
      tableData: [
        {
          id: 1,
          title: "前端开发工程师",
          city: "上海",
          salary_down: 10000,
          salary_up: 20000,
          quantity: 5,
        },
        {
          id: 2,
          title: "后端开发工程师",
          city: "北京",
          salary_down: 15000,
          salary_up: 25000,
          quantity: 3,
        },
        {
          id: 3,
          title: "UI设计师",
          city: "深圳",
          salary_down: 8000,
          salary_up: 15000,
          quantity: 2,
        },
        {
          id: 4,
          title: "测试工程师",
          city: "广州",
          salary_down: 9000,
          salary_up: 18000,
          quantity: 4,
        },
        {
          id: 5,
          title: "产品经理",
          city: "杭州",
          salary_down: 18000,
          salary_up: 30000,
          quantity: 2,
        },
        {
          id: 6,
          title: "数据分析师",
          city: "成都",
          salary_down: 12000,
          salary_up: 22000,
          quantity: 3,
        },
        {
          id: 7,
          title: "Android开发工程师",
          city: "武汉",
          salary_down: 13000,
          salary_up: 24000,
          quantity: 4,
        },
        {
          id: 8,
          title: "iOS开发工程师",
          city: "南京",
          salary_down: 14000,
          salary_up: 26000,
          quantity: 3,
        },
        {
          id: 9,
          title: "运维工程师",
          city: "西安",
          salary_down: 11000,
          salary_up: 20000,
          quantity: 2,
        },
        {
          id: 10,
          title: "市场营销专员",
          city: "重庆",
          salary_down: 8000,
          salary_up: 16000,
          quantity: 5,
        },
      ],
    };
  },
  methods: {
  handleDetail(row) {
    this.showEdit = true;
    this.detailPositionID = row.id;
  },
  detailClose() {
    this.showEdit = false;
    this.detailPositionID = "";
  },
  handleDelete(row) {
    // 找到并移除所点击行的数据对象
    const index = this.tableData.findIndex(item => item.id === row.id);
    if (index !== -1) {
      this.tableData.splice(index, 1);
      // 如果需要，可以在这里添加额外的逻辑，比如发送请求到服务器删除收藏
    }
  },
  handleDetail(row) {
    this.showEdit = true;
    this.detailPositionID = row.id;
    // 假设您有一个名为 jobDetail 的路由
    this.$router.push({ name: 'jobDetail', params: { id: row.id } });
  },
},
};
</script>
  <style  scoped>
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
