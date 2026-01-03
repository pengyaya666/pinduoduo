<template>
    <el-container style="margin: 50px">
        <el-row style="margin-top: 20px;" :gutter="20">
        <el-col :span="12">
          <el-select v-model="selectedLocation" placeholder="请选择地点" style="width: 120px;">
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
            title: "职业西药师",
            salary: "6-9K",
            location: "上海",
            fullTime: true,
            remote: false,
            education: "学历不限",
            companyName: "ABC科技有限公司",
            companyType: "医疗健康",
            companyLogo: "https://pic.imgdb.cn/item/666bb3add9c307b7e924eee9.png",
          },
          {
            id: 2,
            title: "啄木鸟家庭维修招聘家电",
            salary: "6-9K",
            location: "北京",
            fullTime: true,
            remote: true,
            education: "本科",
            companyName: "数据研究院",
            companyType: "生活服务（O2O）",
            companyLogo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921fdaf.png",
          },
          {
            id: 3,
            title: "物流环境主管",
            salary: "5-6K",
            location: "广州",
            fullTime: true,
            remote: false,
            education: "硕士",
            companyName: "优软科技有限公司",
            companyType: "物流管理",
            companyLogo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921fc2f.png",
          },
          {
            id: 4,
            title: "出纳/财务助理",
            salary: "4-5K",
            location: "深圳",
            fullTime: true,
            remote: false,
            education: "博士",
            companyName: "创新咨询集团",
            companyType: "房地产开发经营",
            companyLogo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc23e.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e920475d.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e920475d.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc1cb.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb3add9c307b7e924eeb6.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb44ed9c307b7e925e49b.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb44dd9c307b7e925e39b.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb44bd9c307b7e925e070.png",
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
          companyLogo: "https://pic.imgdb.cn/item/666bb44bd9c307b7e925e070.png",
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
  
  <style>
    h3 {
      margin: 0;
    }
    .top {
      display: flex;
      width: 100%;
      justify-content: space-between;
    }
    .el-tag {
      margin-right: 20px;
    }
    .el-select {
      width: 100%;
    }
    .job-card {
  cursor: pointer;
}
  </style>
  