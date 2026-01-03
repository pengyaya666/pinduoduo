<template>
  <el-container id="container">
    <el-aside width="250px">
      <el-container id="top">
        <img src="../views/images/touxiang.png" alt="" style="width: 50px;height: 50px;margin: auto; margin-right: 0;">
        <div style="margin: auto;margin-left: 10px;color: #ffffff;font-size: 17px;">招聘系统后台管理</div>
      </el-container>
      <el-menu
        :default-active="$route.path"
        style="height: 500px"
        background-color="skyblue"
        text-color="#fff"
        active-text-color="#ffd04b"
        active-background-color="lightblue"
        :unique-opened="true"
        :router="true"
        @select="selectItem"
      >
        <el-sub-menu index="1">
          <template #title>
            <el-icon><list></list></el-icon>
            <span>（企业）职位</span>
          </template>
          <el-menu-item index="/about/positionCreate" @click="handleMenuItemClick('/about/positionCreate')">发布职位</el-menu-item>
          <el-menu-item index="/about/positionList" @click="handleMenuItemClick('/about/positionList')">已发布职位</el-menu-item>
          <el-menu-item index="/about/applcation" @click="handleMenuItemClick('/about/applcation')">职位申请管理(未处理)</el-menu-item>
          <el-menu-item index="/about/applicationPass" @click="handleMenuItemClick('/about/applicationPass')">职位申请管理(已通过)</el-menu-item>
          <el-menu-item index="/about/applicationFail" @click="handleMenuItemClick('/about/applicationFail')">职位申请管理(未通过)</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="2">
          <template #title>
            <el-icon><shop></shop></el-icon>
            <span>我的企业</span>
          </template>
          <el-menu-item index="/about/companyModify" @click="handleMenuItemClick('/about/companyModify')">我的企业</el-menu-item>
          <el-menu-item index="/about/interviewManage" @click="handleMenuItemClick('/about/interviewManage')">查看面试名单</el-menu-item>
          <el-menu-item index="/about/interviewPass" @click="handleMenuItemClick('/about/interviewPass')">面试结果</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="3">
          <template #title>
            <el-icon><avatar></avatar></el-icon>
            <span>（管理员）职位</span>
          </template>
          <el-menu-item index="/about/companyExamine" @click="handleMenuItemClick('/about/companyExamine')">企业认证审核(未审核)</el-menu-item>
          <el-menu-item index="/about/companyExaminePass" @click="handleMenuItemClick('/about/companyExaminePass')">企业认证审核(审核通过)</el-menu-item>
          <el-menu-item index="/about/companyExamineFail" @click="handleMenuItemClick('/about/companyExamineFail')">企业认证审核(审核未通过)</el-menu-item>
          <el-menu-item index="/about/categoryAdd" @click="handleMenuItemClick('/about/categoryAdd')">职业分类管理-新增分类</el-menu-item>
          <el-menu-item index="/about/categoryList" @click="handleMenuItemClick('/about/categoryList')">职业分类管理-分类列表</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="4">
          <template #title>
            <el-icon><ticker></ticker></el-icon>
            <span>（用户）职位</span>
          </template>
          <el-menu-item index="/about/job" @click="handleMenuItemClick('/about/job')">职位</el-menu-item>
          <el-menu-item index="/about/follow" @click="handleMenuItemClick('/about/follow')">我的关注</el-menu-item>
          <el-menu-item index="/about/collection" @click="handleMenuItemClick('/about/collection')">我的收藏</el-menu-item>
          <el-menu-item index="/about/createResume" @click="handleMenuItemClick('/about/createResume')">我的简历</el-menu-item>
          <el-menu-item index="/about/resumeDetail" @click="handleMenuItemClick('/about/resumeDetail')">投递箱（简历投递）</el-menu-item>
          <el-menu-item index="/about/myInterview" @click="handleMenuItemClick('/about/myInterview')">我的面试（查看我的面试）</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    <el-main style="padding: 0;">
      <!-- 添加一个通用的头部 -->
      <el-header style="margin: 0;padding: 0;height: 80px;">
        <el-container style="background-color: lightskyblue;margin: 0;padding: 0;height: 80px;">
          <div style="display: flex;width: 100%;margin: auto;margin-left: 100px;position: relative;">
            <h1>欢迎您登录后台管理系统</h1>
            <div style="margin: auto;margin-right: 50px;position: absolute;right: 0;top: 13px;">
              <el-button type="primary" @click="logout">注销</el-button>
            </div>
          </div>
        </el-container>
      </el-header>
      <!-- 这里用来渲染具体的功能模块 -->
      <!-- <myInterview/> -->
      <router-view></router-view>
    </el-main>
  </el-container>
</template>

<script>
import collection from '@/views/user/collection.vue'
import followVue from './user/follow.vue';
import resumeDetailVue from './user/resumeDetail.vue';
import createResume from './user/createResume.vue';
import myInterview from './user/myInterview.vue';
export default {
    name:"HomePage",
    methods: {
      logout() {
        this.$store.commit('clearUserInfo');
        this.$router.push({name:'login'})
      },
      handleMenuItemClick(path) {
        this.$router.push({ path });
      }
    },
    components:{
      collection,
      followVue,
      resumeDetailVue,
      createResume,
      myInterview
    }
}
</script>

<style>
  #top{
    background-color: skyblue;
  }
</style>
