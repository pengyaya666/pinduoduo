<template>
  <div class="container" v-if="!showDetail">
    <div class="header">
      <div class="title">人才库简历</div>
    </div>
    <el-table stripe :data="tableData">
      <el-table-column prop="nickname" label="人才名称"></el-table-column>
      <el-table-column prop="email" label="邮箱"></el-table-column>
      <el-table-column prop="tel" label="联系电话"></el-table-column>
      <el-table-column prop="title" label="曾应聘职位"></el-table-column>
      <el-table-column fixed="right" label="操作">
        <template #default="{ row }">
          <el-button
            @click="handleDetail(row)"
            type="primary"
            plain
            size="small"
            round
            >查看简历</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination">
      <el-pagination
        @current-change="handleCurrentChange"
        :background="true"
        :page-size="pageCount"
        :current-page="currentPage"
        v-if="refreshPagination"
        layout="prev, pager, next, jumper"
        :total="totalNums"
      >
      </el-pagination>
    </div>
  </div>
  <!-- 简历详情页 -->
  <resume-detail
    v-else
    @detailClose="detailClose"
    :detailResumeID="detailResumeID"
    :applicationID="applicationID"
    :applicationState="applicationState"
  ></resume-detail>
</template>
  
  <script>
import ResumeDetail from "@/views/user/resumeDetail";

export default {
  components: {
    ResumeDetail,
  },
  data() {
    return {
      showDetail: false,
      tableData: [
        {
          nickname: "张三",
          email: "zhangsan@example.com",
          tel: "1234567890",
          title: "前端工程师",
        },
        {
          nickname: "李四",
          email: "lisi@example.com",
          tel: "9876543210",
          title: "后端工程师",
        },
      ],
      totalNums: 2,
      currentPage: 1,
      pageCount: 10,
      refreshPagination: true,
      detailResumeID: 0,
      applicationID: 0,
      applicationState: 0,
    };
  },
  methods: {
    handleCurrentChange(val) {
      this.currentPage = val;
    },
    handleDetail(row) {
      this.showDetail = true;
      this.detailResumeID = row.resume_id;
      this.applicationID = row.id;
      this.applicationState = row.state;
    },
    detailClose() {
      this.showDetail = false;
    },
  },
};
</script>
  
  <style scoped>
.container {
  padding: 0 30px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.title {
  height: 59px;
  line-height: 59px;
  font-size: 16px;
  font-weight: 500;
}
.pagination {
  display: flex;
  justify-content: flex-end;
  margin: 20px;
}
</style>
  