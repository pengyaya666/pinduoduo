<template>
    <div>
      <!-- 列表页面 -->
      <div class="container" v-if="!showEdit">
        <div class="header">
          <div class="title" style="text-align: left;">我的关注</div>
        </div>
        <!-- 表格 -->
        <el-table :data="tableData" style="width: 100%">
          <el-table-column prop="name" label="名称"></el-table-column>
          <el-table-column prop="description" label="描述"></el-table-column>
          <el-table-column label="操作">
            <template v-slot="scope">
              <el-button
                @click="handleEdit(scope.row)"
                type="primary"
                plain
                size="small"
                round
              >
                查看
              </el-button>
              <el-button
                @click="handleDelete(scope.row)"
                type="danger"
                size="small"
                round
                plain
              >
                取消收藏
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- 详情页 -->
      <div v-else>
        <!-- 假设这里有一个静态的详情展示，使用v-if控制显示 -->
        <div v-if="showCompanyDetail">
          <h2>公司详情</h2>
          <p>ID: {{ detailCompanyID }}</p>
          <p>名称: {{ detailCompany.name }}</p>
          <p>描述: {{ detailCompany.description }}</p>
          <!-- 其他详情信息 -->
          <el-button @click="detailClose">关闭详情</el-button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref } from 'vue';
  
  export default {
    setup() {
      const showEdit = ref(false);
      const tableData = ref([
        {
          id: 1,
          name: '公司A',
          description: '专注于科技创新的领军企业',
          address: '科技大道100号',
          contact: '张三',
          phoneNumber: '1234567890',
          email: 'companya@example.com'
        },
        {
          id: 2,
          name: '公司B',
          description: '环保领域的先行者，致力于可持续发展',
          address: '环保路88号',
          contact: '李四',
          phoneNumber: '0987654321',
          email: 'companyb@example.com'
        },
        {
          id: 3,
          name: '公司C',
          description: '全球领先的电子商务解决方案提供商',
          address: '电商大厦3楼',
          contact: '王五',
          phoneNumber: '5555555555',
          email: 'companyc@example.com'
        },
        {
  id: 4,
  name: '公司D',
  description: '全球知名的时尚品牌，引领潮流风尚',
  address: '时尚大道666号',
  contact: '赵六',
  phoneNumber: '6666666666',
  email: 'companyd@example.com'
},
{
  id: 5,
  name: '公司E',
  description: '专注于健康科技的研发与推广',
  address: '健康科技园1区',
  contact: '孙七',
  phoneNumber: '7777777777',
  email: 'companye@example.com'
},
{
  id: 6,
  name: '公司F',
  description: '领先的在线教育平台，提供多样化的学习资源',
  address: '教育路18号',
  contact: '周八',
  phoneNumber: '8888888888',
  email: 'companyf@example.com'
},
{
  id: 7,
  name: '公司G',
  description: '专业的金融服务机构，提供全方位的财务解决方案',
  address: '金融中心A座',
  contact: '吴九',
  phoneNumber: '9999999999',
  email: 'companyg@example.com'
},
        // 可以继续添加更多公司数据...
      ]);
      const detailCompanyID = ref('');
      const detailCompany = ref(null);
      const showCompanyDetail = ref(false);
  
      const handleEdit = (row) => {
        detailCompanyID.value = row.id;
        detailCompany.value = { ...row }; // 直接将当前行的数据赋值给detailCompany
        showCompanyDetail.value = true;
        showEdit.value = true;
      };
  
      const handleDelete = (row) => {
        // 从tableData中移除对应的数据项
        const index = tableData.value.findIndex(item => item.id === row.id);
        if (index !== -1) {
          tableData.value.splice(index, 1);
        }
      };
  
      const rowClick = (row) => {
        // 点击表格行时的处理逻辑，这里以编辑为例
        handleEdit(row);
      };
  
      const detailClose = () => {
        // 关闭详情页的处理逻辑
        showCompanyDetail.value = false;
        showEdit.value = false;
      };
  
      return {
        showEdit,
        tableData,
        detailCompanyID,
        detailCompany,
        showCompanyDetail,
        handleEdit,
        handleDelete,
        rowClick,
        detailClose
      };
    }
  };
  </script>
<style scoped>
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