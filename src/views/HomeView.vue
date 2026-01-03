<template>
  <div class="container">
    <H1
      style="
        color: #69c0ff;
        position: absolute;
        top: 100px;
        left: 10px;
        font-family: '宋体', SimSun;
      "
      >聘多多</H1
    >
    <el-image
      :src="require('../views/images/touxiang.png')"
      style="
        width: 200px;
        height: 200px;
        position: absolute;
        top: 0;
        left: 180px;
      "
    ></el-image>
    <el-row class="navSelect" justify="center">
      <el-col :span="10" class="navSelectOptions">
        <el-menu
          mode="horizontal"
          @select="handleNavSelect"
          :default-active="currentPage"
        >
          <el-menu-item index="校招">校招</el-menu-item>
          <el-menu-item index="实习">实习</el-menu-item>
          <el-menu-item index="社招">社招</el-menu-item>
          <el-menu-item index="兼职">兼职</el-menu-item>
        </el-menu>
      </el-col>
      <el-col :span="14">
        <div class="searchBar">
          <el-input
            v-model="keyword"
            placeholder="搜索职位、公司"
            style="width: 80%; border-color: skyblue; height: 60px"
          ></el-input>
          <el-button
            @click="search"
            style="
              background-color: #69c0ff;
              border-color: #69c0ff;
              height: 60px;
              width: 90px;
            "
            >搜索</el-button
          >
        </div>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6" class="filterOptions">
        <el-select
          v-model="selectedMajor"
          placeholder="按专业筛选"
          style="width: 90%; margin-left: 20px; margin-bottom: 80px"
          class="select"
        >
          <el-option label="农学" value="农学"></el-option>
          <el-option label="医学" value="医学"></el-option>
          <el-option label="教育学" value="教育学"></el-option>
          <el-option label="文学" value="文学"></el-option>
          <el-option label="艺术学" value="艺术学"></el-option>
          <el-option label="工学" value="工学"></el-option>
          <el-option label="法学" value="法学"></el-option>
          <el-option label="历史学" value="历史学"></el-option>
          <el-option label="哲学" value="哲学"></el-option>
          <el-option label="理学" value="理学"></el-option>
          <el-option label="经济学" value="经济学"></el-option>
          <el-option label="管理学" value="管理学"></el-option>
        </el-select>
        <el-select
          v-model="selectedMajor"
          placeholder="按职业筛选"
          style="width: 90%; margin-left: 20px"
        >
          <el-option
            label="互联网技术/运行产品"
            value="互联网技术/运行产品"
          ></el-option>
          <el-option
            label="设计/销售/房地产"
            value="设计/销售/房地产"
          ></el-option>
          <el-option label="人力/法律" value="人力/法律"></el-option>
        </el-select>
      </el-col>
      <el-col :span="17" class="carouselContainer">
        <!-- 轮播图内容 -->
        <el-carousel indicator-position="outside" :interval="7000">
          <el-carousel-item>
            <div class="carousel-item">
              <img src="./images/实习.png" alt="" />
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="carousel-item">
              <img src="./images/招聘.png" alt="" />
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="carousel-item">
              <img src="./images/追梦.png" alt="" />
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="carousel-item">
              <img src="./images/dream.png" alt="" />
            </div>
          </el-carousel-item>
        </el-carousel>
      </el-col>
    </el-row>
    <el-row v-if="currentPage === '校招'">
      <!-- 校招相关页面内容 -->
      <h1>校招页面</h1>
    </el-row>
    <el-row v-if="currentPage === '校招'">
      <jobList />
    </el-row>
    <el-row v-else-if="currentPage === '实习'">
      <!-- 实习相关页面内容 -->
      <h1>实习页面</h1>
    </el-row>
    <el-row v-if="currentPage === '实习'">
      <Internship />
    </el-row>
    <el-row v-else-if="currentPage === '社招'">
      <!-- 社招相关页面内容 -->
      <h1>社招页面</h1>
    </el-row>
    <el-row v-if="currentPage === '社招'">
      <RecruitmentVue />
    </el-row>
    <el-row v-else-if="currentPage === '兼职'">
      <!-- 兼职相关页面内容 -->
      <h1>兼职页面</h1>
    </el-row>
    <el-row v-if="currentPage === '兼职'">
      <PartTimeTranslatorVue />
    </el-row>
    <el-row :gutter="20">
    <el-col :span="24">
      <h1 class="header-title">求职工具</h1>
    </el-col>

    <el-col :span="24" class="tool-section">
      <div class="tool-image">
        <a href="http://www.zhipin.com/wage">
          <el-image src="https://pic.imgdb.cn/item/666bb679d9c307b7e92952b6.png" alt="工资查询"></el-image>
        </a>
      </div>
      <div class="tool-image">
        <a href="http://www.zhipin.com/web/evaluation/entry">
          <el-image src="https://pic.imgdb.cn/item/666bb679d9c307b7e92952c5.png" alt="职业评估"></el-image>
        </a>
      </div>
    </el-col>
    <el-col :offset="5" :span="14" class="tool-section-large">
      <a href="#">
        <el-image src="https://pic.imgdb.cn/item/666bb679d9c307b7e92952d8.png" alt="其他工具"></el-image>
      </a>
    </el-col>
  </el-row>
    <el-row :gutter="20">
    <h1>热门公司</h1>
      <hotCompany/>
    </el-row>
    <el-footer style="background-color: #333; color: #fff; padding: 20px 50px;height: 200px;margin-top: 50px;">
    <el-row>
      <el-col :span="6">
        <h3>企业服务</h3>
        <ul>
          <li>员工登录</li>
          <li>新闻资讯</li>
          <li>聘多多</li>
        </ul>
      </el-col>
      <el-col :span="6">
        <h3>使用帮助</h3>
        <ul>
          <li>投诉与建议</li>
          <li>隐私政策</li>
          <li>使用帮助</li>
        </ul>
      </el-col>
      <el-col :span="6">
        <h3>联系聘多多</h3>
        <ul>
          <li>公司地址：[具体地址]</li>
          <li>全国客服电话：400 XXXX XXX</li>
          <li>法律事务联系邮箱：[邮箱地址]</li>
        </ul>
      </el-col>
      <el-col :span="6">
        <h3>全国客户热线</h3>
        <ul>
          <li>全国客户热线：400 XXXX XXX</li>
          <li>客户服务时间：8:00 - 22:00</li>
        </ul>
      </el-col>
    </el-row>
    <p>Copyright © 2024 聘多多 All rights reserved. 京ICP备XXXX号</p >
  </el-footer>
  </div>
</template>

<script>
import { defineComponent, ref } from "vue";
import jobList from "./home/jobList.vue";
import Internship from "./home/Internship.vue";
import RecruitmentVue from "./home/Recruitment.vue";
import PartTimeTranslatorVue from "./home/PartTimeTranslator.vue";
import hotCompany from "./home/hotCompany.vue";
export default defineComponent({
  data() {
    return {
      keyword: "",
      currentPage: "校招",
      selectedMajor: "", // 选中的专业
    };
  },
  methods: {
    search() {
      // 根据关键词进行搜索
      console.log("搜索关键词:", this.keyword);
      // 进行搜索操作
    },
    handleNavSelect(index) {
      // 处理导航栏选中事件
      this.currentPage = index;
    },
  },
  components: {
    jobList,
    Internship,
    RecruitmentVue,
    PartTimeTranslatorVue,
    hotCompany
  },
});
</script>


<style scoped>
* {
  padding: 0;
  margin: 0;
}
.container {
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, white, #e4f2f8);
}
h1 {
  margin-left: 40px;
}
.navSelect {
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: end;
  margin: 0 auto; /* 水平居中对齐 */
  padding-left: 40%;
}

.searchBar {
  display: flex;
  align-items: center;
  margin-left: 39px;
  margin-bottom: 20px;
}
.navSelectOptions {
  width: 360px;
  height: 80px;
  margin-left: 39px;
}
.navSelectOptions .el-menu {
  border-radius: 10px 10px 0 0;
}
.el-menu-horizontal {
  background-color: #69c0ff;
  border: none;
}
.el-menu-horizontal .el-menu-item {
  color: #fff;
}
.carousel-item img {
  width: 800px;
  height: 400px;
}
.select {
  margin-bottom: 20px;
}
.select .el-option {
  width: 300px;
  height: 150px;
  border-color: #a6e4ff;
}
.header-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin-bottom: 40px;
  font-family: "SimSun", "宋体", sans-serif;
}

.tool-section {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  margin-top: 20px;
}

.tool-section-large {
  display: flex;
  justify-content: center;
  align-items: center;
}

.tool-image a {
  display: block;
}

.tool-image el-image {
  width: 100%;
  transition: transform 0.3s ease;
}

.tool-image:hover el-image {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}


.menu {
  background-color: transparent;
  width: 500px;
  margin-left: 100px;
}

.filteredData div {
  display: block;
  clear: both;
}
h3 {
  color: #fff;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  margin: 8px 0;
}
p {
  margin-top: 20px;
  text-align: center;
}
</style>
