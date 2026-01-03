<template>
  <div class="container" v-if="!showDetail">
    <div class="header">
      <div class="title">查看面试名单</div>
    </div>
    <el-table stripe :data="tableData">
      <el-table-column prop="nickname" label="名字"></el-table-column>
      <el-table-column prop="tel" label="手机"></el-table-column>
      <el-table-column prop="email" label="邮箱"></el-table-column>
      <el-table-column prop="title" label="申请职位"></el-table-column>
      <el-table-column label="面试状态">
        <template #default="{ row }">
          <el-tag v-if="row.status == 0" type="info" plain size="small" round
            >未开始</el-tag
          >
          <el-tag v-if="row.status == 1" type="success" plain size="small" round
            >通知面试</el-tag
          >
          <el-tag v-if="row.status == 2" type="success" plain size="small" round
            >面试通过</el-tag
          >
          <el-tag v-if="row.status == 3" type="danger" plain size="small" round
            >面试未通过</el-tag
          >
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" width="400">
        <template #default="{ row }">
          <el-button
            @click.prevent="handleDetail(row)"
            type="success"
            plain
            size="small"
            round
            >查看简历</el-button
          >
          <el-button
            @click.prevent="onOpen(row)"
            type="primary"
            plain
            size="small"
            v-if="row.status < 1"
            round
            >发送面试通知</el-button
          >
          <el-button
            @click.prevent="onOpen(row)"
            type="info"
            plain
            size="small"
            v-if="row.status === 1"
            round
            >重新发送通知</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="发送面试通知">
      <!-- Form elements -->
    </el-dialog>
    <div class="pagination">
      <!-- Pagination -->
    </div>
    <!-- Resume detail component -->
    <!-- <ResumeDetail></ResumeDetail> -->
  </div>
</template>
  
  <script>
import ResumeDetail from "@/views/user/resumeDetail";

export default {
  data() {
    return {
      showDetail: false,
      loading: false,
      tableData: [
        // Static data for table rendering
        // Replace this with your static data
        {
          nickname: "John Doe",
          tel: "123456789",
          email: "john@example.com",
          title: "Software Engineer",
          status: 0,
        },
        {
          nickname: "Jane Smith",
          tel: "987654321",
          email: "jane@example.com",
          title: "Product Manager",
          status: 1,
        },
        // Add more static data as needed
      ],
      dialogVisible: false,
      formData: {
        interviewdate: null,
        interviewTime: null,
        address: null,
        memo: null,
      },
      rules: {
        interviewdate: [
          { required: true, message: "请选择面试日期", trigger: "blur" },
        ],
        interviewTime: [
          { required: true, message: "请选择面试时间", trigger: "blur" },
        ],
        address: [
          { required: true, message: "请输入面试地点", trigger: "blur" },
        ],
        memo: [{ required: true, message: "请输入备注", trigger: "blur" }],
      },
      pageCount: 10,
      currentPage: 1,
      refreshPagination: true,
      totalNums: 0,
    };
  },
  components: {
    ResumeDetail,
  },
  methods: {
    handleDetail(row) {
      // Handle detail logic
    },
    onOpen(row) {
      // Handle open logic
    },
    close() {
      // Handle close logic
      this.dialogVisible = false;
    },
    handelConfirm() {
      // Handle confirm logic
    },
    handleCurrentChange(currentPage) {
      // Handle current page change logic
      this.currentPage = currentPage;
      // Fetch data for the new page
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
  color: skyblue;
  font-size: 16px;
  font-weight: 500;
  float: left;
}
.pagination {
  display: flex;
  justify-content: flex-end;
  margin: 20px;
}
</style>