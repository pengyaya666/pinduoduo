<template>
  <div class="company-details">
    <div class="company-info">
      <div class="company-logo">
        <img :src="companyLogo" alt="公司Logo" />
      </div>
      <div class="company-text">
        <div class="company-name">{{ companyName }}</div>
        <div class="company-type">{{ companyType }}</div>
        <div class="company-location">{{ location }}</div>
        <div class="company-size">{{ companySize }}</div>
        <div class="company-industry">{{ industry }}</div>
        <div class="company-website"><a :href="website" target="_blank">{{ website }}</a></div>
      </div>
    </div>
    <div class="company-description">{{ description }}</div>
    <div class="company-benefits">
      <h3 class="company-benefits-title">公司福利</h3>
      <ul class="company-benefits-list">
        <li v-for="(benefit, index) in benefits" :key="index">{{ benefit }}</li>
      </ul>
    </div>
    <div class="return-home">
      <a href="/">返回首页</a>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      companyName: "ABC科技有限公司",
      companyType: "科技",
      location: "上海徐汇区",
      companySize: "100-200人",
      industry: "计算机/互联网/通信",
      website: "https://www.abc.com",
      companyLogo: "https://pic.imgdb.cn/item/666bb3add9c307b7e924eee9.png",
      description:
        "ABC科技有限公司成立于2010年，拥有一支技术精湛、经验丰富的研发团队，致力于为客户提供全面的IT解决方案。公司秉承“开放、共享、创新、合作”的理念，不断探索并引入最新的技术，努力成为全球领先的软件服务提供商之一。",
      benefits: [
        "五险一金，包括医疗、养老、失业、工伤、生育及公积金",
        "带薪年假、带薪病假、调休等",
        "专业培训及晋升机会",
        "节日福利及生日礼物",
        "团体旅游及健身活动",
        "优越的工作环境和良好的团队氛围"
      ]
    };
  }
};
</script>

<style scoped>
.company-details {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.company-info {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.company-logo {
  width: 80px;
  height: 80px;
  margin-right: 20px;
}

.company-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.company-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.company-name {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

.company-type,
.company-location,
.company-size,
.company-industry {
  font-size: 18px;
  margin-right: 20px;
}

.company-website {
  font-size: 18px;
  color: #409eff;
  margin-top: 5px;
}

.company-description {
  font-size: 16px;
  line-height: 1.5;
  margin-bottom: 20px;
}

.company-benefits {
  margin-top: 20px;
}

.company-benefits-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 10px;
}

.company-benefits-list {
  list-style-type: disc;
  margin-left: 20px;
  font-size: 16px;
  line-height: 1.5;
}

.return-home {
  margin-top: 20px;
}

.return-home a {
  font-size: 16px;
  color: #409eff;
  text-decoration: none;
}

.return-home a:hover {
  text-decoration: underline;
}
</style>
