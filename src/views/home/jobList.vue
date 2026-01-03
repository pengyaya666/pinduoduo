<template>
    <el-container style="margin: 50px">
        <el-row style="margin-top: 20px;" :gutter="20">
        <el-col :span="12">
          <el-select v-model="selectedLocation" placeholder="请选择地点" style="width: 200px;">
            <el-option
              v-for="(option, index) in locationOptions"
              :key="index"
              :label="option"
              :value="option"
            ></el-option>
          </el-select>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8" v-for="job in filteredJobs" :key="job.id" style="width: 1200px;height: 200px;">
          <el-card style="margin-bottom: 20px"  @click="goToJobDetail">
            <div class="top" style="padding-bottom: 20px">
              <h3 style="color: skyblue">{{ job.title }}</h3>
              <h3 style="color: pink">{{ job.salary }}</h3>
            </div>
            <div>
              <el-tag>{{ job.location }}</el-tag>
              <el-tag type="default" v-if="job.fullTime">全职</el-tag>
              <el-tag type="default" v-if="job.remote">远程</el-tag>
              <el-tag type="default">在校/应届</el-tag>
              <el-tag type="default" v-if="job.education">{{
                job.education
              }}</el-tag>
            </div>
            <div
              style="
                display: flex;
                align-items: center;
                position: relative;
                margin-top: 10px;
              "
            >
              <div style="margin-right: 30px; display: flex">
                <el-image
                  :src="job.companyLogo"
                  alt=""
                  style="width: 50px; height: 50px; border-radius: 50%"
                />
                <div
                  class="companyName"
                  style="
                    width: 120px;
                    height: 50px;
                    line-height: 50px;
                    font-size: 12px;
                  "
                >
                  {{ job.companyName }}
                </div>
              </div>
              <div class="company" style="position: absolute; right: 0">
                <div class="componyDetail">
                  <span>已上市</span> | <span>{{ job.companyType }}</span>
                </div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-container>
  </template>
  
  <script>
  import { ElCard, ElCol, ElContainer, ElRow, ElSelect, ElOption, ElTag } from "element-plus";
  
  export default {
    props: ["job"],
    components: {
      ElCard,
      ElCol,
      ElContainer,
      ElRow,
      ElSelect,
      ElOption,
      ElTag,
    },
    data() {
      return {
        jobs: [
        {
          id: 1,
          title: "前端开发工程师",
          salary: "6-8K",
          location: "上海",
          fullTime: true,
          remote: false,
          education: "学历不限",
          companyName: "ABC科技有限公司",
          companyType: "科技",
          companyLogo: "https://pic.imgdb.cn/item/666bb44bd9c307b7e925e070.png",
        },
        {
          id: 2,
          title: "数据分析师",
          salary: "10-14K",
          location: "北京",
          fullTime: true,
          remote: false,
          education: "本科",
          companyName: "数据研究院",
          companyType: "数据",
          companyLogo: "https://pic.imgdb.cn/item/666bb44dd9c307b7e925e2ac.png",
        },
        {
          id: 3,
          title: "Java软件工程师",
          salary: "8-10K",
          location: "广州",
          fullTime: true,
          remote: false,
          education: "硕士",
          companyName: "优软科技有限公司",
          companyType: "科技",
          companyLogo: "https://pic.imgdb.cn/item/666bb44dd9c307b7e925e39b.png",
        },
        {
          id: 4,
          title: "产品经理",
          salary: "12-15K",
          location: "深圳",
          fullTime: true,
          remote: false,
          education: "博士",
          companyName: "创新咨询集团",
          companyType: "咨询",
          companyLogo: "https://pic.imgdb.cn/item/666bb44ed9c307b7e925e45b.png",
        },
        {
          id: 5,
          title: "人力资源专员",
          salary: "5-7K",
          location: "杭州",
          fullTime: true,
          remote: false,
          education: "大专",
          companyName: "拓才人力资源公司",
          companyType: "人力资源",
          companyLogo: "https://pic.imgdb.cn/item/666bb44ed9c307b7e925e49b.png",
        },
        {
          id: 6,
          title: "网络安全工程师",
          salary: "9-12K",
          location: "成都",
          fullTime: true,
          remote: false,
          education: "硕士",
          companyName: "安全科技集团",
          companyType: "科技",
          companyLogo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e920470d.png",
        },
        {
          id: 7,
          title: "UI/UX设计师",
          salary: "7-9K",
          location: "南京",
          fullTime: true,
          remote: false,
          education: "本科",
          companyName: "创意设计工作室",
          companyType: "设计",
          companyLogo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e920475d.png",
        },
        {
          id: 8,
          title: "销售代表",
          salary: "6-8K",
          location: "重庆",
          fullTime: true,
          remote: false,
          education: "学历不限",
          companyName: "盛世贸易有限公司",
          companyType: "贸易",
          companyLogo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921f976.png",
        },
        {
          id: 9,
          title: "财务分析员",
          salary: "8-10K",
          location: "天津",
          fullTime: true,
          remote: false,
          education: "学历不限",
          companyName: "金融分析咨询公司",
          companyType: "金融",
          companyLogo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc27d.png",
        },
        {
          id: 10,
          title: "游戏开发工程师",
          salary: "10-12K",
          location: "武汉",
          fullTime: true,
          remote: false,
          education: "本科",
          companyName: "游戏创意工作室",
          companyType: "游戏",
          companyLogo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e92046a4.png",
        },
        {
          id: 11,
          title: "人工智能工程师",
          salary: "15-20K",
          location: "上海",
          fullTime: true,
          remote: false,
          education: "硕士",
          companyName: "智能科技股份有限公司",
          companyType: "科技",
          companyLogo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc27d.png",
        },
        {
          id: 12,
          title: "市场营销专员",
          salary: "6-9K",
          location: "广州",
          fullTime: true,
          remote: false,
          education: "本科",
          companyName: "营销传媒集团",
          companyType: "传媒",
          companyLogo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921f976.png",
        },
        {
          id: 13,
          title: "人事经理",
          salary: "10-13K",
          location: "深圳",
          fullTime: true,
          remote: false,
          education: "本科",
          companyName: "人才拓展公司",
          companyType: "人力资源",
          companyLogo: "https://pic.imgdb.cn/item/666bb44ed9c307b7e925e49b.png",
        },
        {
          id: 14,
          title: "物流专员",
          salary: "5-7K",
          location: "成都",
          fullTime: true,
          remote: false,
          education: "大专",
          companyName: "城市物流有限公司",
          companyType: "物流",
          companyLogo: "https://pic.imgdb.cn/item/666bb44ed9c307b7e925e45b.png",
        },
        {
          id: 15,
          title: "电气工程师",
          salary: "8-11K",
          location: "南京",
          fullTime: true,
          remote: false,
          education: "本科",
          companyName: "电力科技集团",
          companyType: "科技",
          companyLogo: "https://pic.imgdb.cn/item/666bb44dd9c307b7e925e39b.png",
        },
    ],
        filteredJobs: [],
        selectedLocation: '',
        locationOptions: ['全部', '北京', '上海', '广州','深圳','南京']
      };
    },
    computed: {
      filteredJobs() {
        if (this.selectedLocation === '' || this.selectedLocation === '全部') {
          return this.jobs;
        } else {
          return this.jobs.filter((job) => job.location === this.selectedLocation);
        }
      },
    },
    methods: {
    goToJobDetail() {
      // 使用Vue Router的编程式导航跳转到工作详情页面，并将该工作的ID作为参数传递
      this.$router.push('/jobDetail');
    },
  },
  };
  </script>
  
  <style scoped>
  .el-container {
    padding: 20px;
    background: #f9f9f9; /* 轻微灰色背景 */
    border-radius: 10px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.1);
    font-family: "SimSun", "宋体", sans-serif; /* 应用宋体字体 */
  }
  
  .el-row {
    margin-bottom: 20px; /* 每行底部间距 */
  }
  
  .el-col {
    display: flex;
    justify-content: center; /* 中心对齐列内容 */
  }
  
  .el-card {
    width: 100%; /* 卡片宽度为100%列宽 */
    transition: transform 0.3s, box-shadow 0.3s; /* 过渡效果 */
    cursor: pointer;
    border-radius: 8px; /* 边框圆角 */
  }
  
  .el-card:hover {
    transform: translateY(-5px); /* 悬停上移效果 */
    box-shadow: 0 4px 20px rgba(0,0,0,0.2); /* 悬停阴影效果 */
  }
  
  .top h3 {
    font-size: 16px; /* 标题字号 */
    margin-bottom: 8px; /* 标题下边距 */
  }
  
  .el-tag {
    margin-right: 5px;
    border-radius: 4px; /* 标签圆角 */
  }
  
  .el-select {
    width: 100%;
    margin-bottom: 20px; /* 下拉选择器下边距 */
  }
  
  .companyName {
    padding-left: 10px; /* 公司名左边距 */
    align-self: center; /* 垂直居中 */
    font-size: 14px; /* 字号 */
    color: #333; /* 字体颜色 */
  }
  
  .componyDetail {
    font-size: 12px;
    color: #666; /* 细节字体颜色 */
  }
  
  .el-image {
    border-radius: 50%; /* 图片圆形 */
    box-shadow: 0 2px 6px rgba(0,0,0,0.1); /* 图片阴影 */
  }
  </style>
  
  