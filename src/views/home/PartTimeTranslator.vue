<template>
  <el-container style="margin: 50px">
    <el-row style="margin-top: 20px" :gutter="20">
      <el-col :span="12">
        <el-select
          v-model="selectedLocation"
          placeholder="请选择地点"
          style="width: 120px"
        >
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
      <el-col
        :span="8"
        v-for="job in filteredJobs"
        :key="job.id"
        style="width: 1200px; height: 200px"
      >
        <el-card style="margin-bottom: 20px" @click="goToJobDetail(job)">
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
import {
  ElCard,
  ElCol,
  ElContainer,
  ElRow,
  ElSelect,
  ElOption,
  ElTag,
} from "element-plus";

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
          title: "社交媒体运营助理",
          salary: "150-180元/天",
          location: "北京",
          fullTime: false,
          remote: false,
          education: "大专",
          companyName: "数字营销公司",
          companyType: "数字营销",
          companyLogo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921f976.png",
        },
        {
          id: 2,
          title: "英语教学助理",
          salary: "120-150元/小时",
          location: "上海",
          fullTime: false,
          remote: false,
          education: "本科",
          companyName: "语言培训学校",
          companyType: "教育",
          companyLogo: "https://pic.imgdb.cn/item/666bb3add9c307b7e924ee7e.png",
        },
        {
          id: 3,
          title: "网页设计师",
          salary: "200-250元/天",
          location: "广州",
          fullTime: false,
          remote: false,
          education: "本科",
          companyName: "互联网公司",
          companyType: "技术",
          companyLogo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921fc2f.png",
        },
        {
          id: 4,
          title: "市场调研员",
          salary: "160-200元/天",
          location: "深圳",
          fullTime: false,
          remote: false,
          education: "硕士",
          companyName: "市场研究机构",
          companyType: "研究",
          companyLogo: "https://pic.imgdb.cn/item/666bb136d9c307b7e91fc27d.png",
        },
        {
          id: 5,
          title: "客户服务代表",
          salary: "130-160元/天",
          location: "成都",
          fullTime: false,
          remote: false,
          education: "大专",
          companyName: "在线零售平台",
          companyType: "电商",
          companyLogo: "https://pic.imgdb.cn/item/666bb19ed9c307b7e920475d.png",
        },
        {
          id: 6,
          title: "财务助理",
          salary: "180-220元/天",
          location: "杭州",
          fullTime: false,
          remote: false,
          education: "本科",
          companyName: "会计事务所",
          companyType: "财务",
          companyLogo: "https://pic.imgdb.cn/item/666bb22bd9c307b7e921fdaf.png",
        },
        {
          id: 7,
          title: "国际营销专员",
          salary: "200-220元/天",
          location: "南京",
          fullTime: false, // 将 fullTime 修改为 false，表示兼职
          remote: false,
          education: "本科",
          companyName: "创意设计工作室",
          companyType: "设计",
          companyLogo: "https://pic.imgdb.cn/item/666bb44ed9c307b7e925e49b.png",
        },
      ],
      filteredJobs: [],
      selectedLocation: "",
      locationOptions: ["全部", "北京", "上海", "广州", "深圳", "南京"],
    };
  },
  computed: {
    filteredJobs() {
      if (this.selectedLocation === "" || this.selectedLocation === "全部") {
        return this.jobs;
      } else {
        return this.jobs.filter(
          (job) => job.location === this.selectedLocation
        );
      }
    },
  },
  methods: {
    goToJobDetail(job) {
      // 使用Vue Router的编程式导航跳转到工作详情页面，并将该工作的ID和头像信息作为参数传递
      this.$router.push({
        path: '/jobDetail',
        query: {
          jobId: job.id,
          companyLogo: job.companyLogo,
        },
      });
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
  