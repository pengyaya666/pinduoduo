<template>
    <div>
    <!-- 列表页面 -->
    <div class="container" v-if="!showEdit">
    <div class="header">
    <div class="title">职位分类列表</div>
    </div>
    <el-table :data="tableData" border style="width: 120%">
    <el-table-column prop="id" label="分类id" width="100"></el-table-column>
    <el-table-column prop="name" label="分类名称" width="300"></el-table-column>
    <el-table-column prop="description" label="分类描述" :show-overflow-tooltip="true" width="450"></el-table-column>
    <el-table-column label="操作">
    <template #default="{ row }">
    <el-button @click.prevent="handleEdit(row)" type="primary" plain size="mini">编辑</el-button>
    <el-button @click.prevent="handleDelete(row)" type="danger" plain size="mini">删除</el-button>
    </template>
    </el-table-column>
    </el-table>
    <div class="pagination">
    <el-pagination @current-change="handleCurrentChange" :background="true" :page-size="pageCount"
    :current-page="currentPage" layout="prev, pager, next, jumper" :total="totalNums"></el-pagination>
    </div>
    </div>
    <!-- 编辑页面 -->
    <category-edit v-else @edit-close="editClose" :edit-category-id="editCategoryID"></category-edit>
    </div>
    </template>
    
    <script>
    import CategoryEdit from '@/views/admin/category-edit'
    
    export default {
    components: {
    CategoryEdit,
    },
    data() {
    return {
    showEdit: false,
    tableData: [
    { id: 1, name: '分类1', description: '描述1' },
    { id: 2, name: '分类2', description: '描述2' },
    { id: 3, name: '分类3', description: '描述3' },
    // 添加更多静态数据
    ],
    totalNums: 3, // 静态数据的总数
    currentPage: 1,
    pageCount: 10,
    editCategoryID: 0,
    }
    },
    methods: {
    handleCurrentChange(val) {
    this.currentPage = val
    // 处理分页逻辑
    },
    handleEdit(val) {
    this.showEdit = true
    this.editCategoryID = val.id
    },
    handleDelete(val) {
    this.$confirm('是否删除该职位分类?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    }).then(() => {
    // 处理删除逻辑
    })
    },
    editClose() {
    this.showEdit = false
    // 处理编辑页面关闭后的逻辑
    },
    },
    }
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
    }
    .pagination {
    display: flex;
    justify-content: flex-end;
    margin: 20px;
    }
    </style>