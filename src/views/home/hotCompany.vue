<template>
  <el-container style="margin: 50px">
    <el-row style="margin-top: 20px" :gutter="20">
      <el-col :span="12">
        <el-select
          v-model="selectedCompanyType"
          placeholder="请选择公司类型"
          style="width: 200px"
        >
          <el-option
            v-for="(type, index) in companyTypes"
            :key="index"
            :label="type"
            :value="type"
          ></el-option>
        </el-select>
      </el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="8" v-for="company in filteredCompanies" :key="company.id">
        <el-card class="company-card" @click="goToCompanyDetail(company.id)">
          <div
            class="company-header"
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <h3>{{ company.name }}</h3>
            <el-tag>{{ company.type }}</el-tag>
          </div>
          <el-image
            :src="company.logo"
            style="height: 50px; border-radius: 5px"
          ></el-image>
          <p>{{ company.description }}</p>
        </el-card>
      </el-col>
    </el-row>
  </el-container>
</template>
<script>
import {
  ElCard,
  ElCol,
  ElContainer,
  ElRow,
  ElSelect,
  ElOption,
  ElTag,
  ElImage,
} from "element-plus";

export default {
  components: {
    ElCard,
    ElCol,
    ElContainer,
    ElRow,
    ElSelect,
    ElOption,
    ElTag,
    ElImage,
  },
  data() {
    return {
      selectedCompanyType: "",
      companies: [
        {
          id: 1,
          name: "ABC科技有限公司",
          type: "科技",
          logo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc1cb.png",
          description: "领先的AI技术公司",
        },
        {
          id: 2,
          name: "数据研究院",
          type: "数据",
          logo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc21b.png",
          description: "专注于数据分析与研究",
        },
        {
          id: 3,
          name: "优软科技有限公司",
          type: "科技",
          logo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc23e.png",
          description: "软件开发与咨询服务",
        },
        {
          id: 4,
          name: "创新设计工作室",
          type: "设计",
          logo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc27d.png",
          description: "提供创新的UI/UX设计服务",
        },
        {
          id: 5,
          name: "动力金融",
          type: "金融",
          logo: "https://pic.imgdb.cn/item/666bb19dd9c307b7e9204677.png",
          description: "提供创新的金融解决方案",
        },
        {
          id: 6,
          name: "云端媒体集团",
          type: "媒体",
          logo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e92046a4.png",
          description: "前沿的媒体与广告服务",
        },
        {
          id: 7,
          name: "生物科技研究所",
          type: "生物科技",
          logo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e92046d0.png",
          description: "专注于生物科技和药物研发",
        },
        {
          id: 8,
          name: "环球物流有限公司",
          type: "物流",
          logo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e920475d.png",
          description: "高效的国际物流与供应链服务",
        },
        {
          id: 9,
          name: "超级教育集团",
          type: "教育",
          logo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e920470d.png",
          description: "提供优质的在线教育和培训",
        },
        {
          id: 10,
          name: "健康医疗服务",
          type: "医疗",
          logo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921f976.png",
          description: "先进的医疗设备和患者护理",
        },
      ],
      companyTypes: ["全部", "科技", "数据", "设计", "金融", "咨询"],
    };
  },
  computed: {
    filteredCompanies() {
      if (
        this.selectedCompanyType === "" ||
        this.selectedCompanyType === "全部"
      ) {
        return this.companies;
      } else {
        return this.companies.filter(
          (company) => company.type === this.selectedCompanyType
        );
      }
    },
  },
  methods: {
    goToCompanyDetail(id) {
      // 导航到公司详情页面，并传递公司ID
      this.$router.push(`/companyDetail/${id}`);
    },
  },
};
</script>
<style scoped>
.company-card {
  cursor: pointer;
  width: 300px;
  transition: transform 0.3s;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 10px;
  font-family: "SimSun", "宋体", sans-serif; /* 应用宋体字体 */
}

.company-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.company-header h3 {
  margin: 0;
  color: #3478f6; /* 为标题添加颜色 */
  font-size: 16px;
}

.el-tag {
  margin-left: 10px;
  background-color: #f0f0f0;
  border: none;
  color: #666;
}

.el-image {
  margin-top: 15px;
  margin-bottom: 10px;
}

.el-container {
  padding: 20px;
  background-color: #ffffff; /* 添加背景色 */
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
}

.el-row {
  margin-top: 10px;
}

.el-select {
  font-family: "SimSun", "宋体", sans-serif; /* 确保下拉菜单也应用宋体字体 */
}

p {
  color: #555; /* 设置段落文字颜色 */
  margin: 0;
  line-height: 1.6;
  font-size: 14px;
}
</style>

  