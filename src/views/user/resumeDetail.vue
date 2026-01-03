<template>
    <div>
      <el-button round style="float:right" type="success" @click="exportPDF()" :loading="downloading">导出简历</el-button>
      <div class="index" id="downResume">
        <div class="resume">
          <!-- 基本信息 -->
          <div class="info">
            <div class="info_left_img">
              <img :src="avatar" :size="100" class="aa">
            </div>
            <div class="info-right">
              <div class="info_name">
                <h1>姓名：{{ name }}</h1>
                <span>应聘岗位：{{ jobIntention }}</span>
              </div>
              <div class="info_other">
                <el-row :gutter="15">
                  <el-col :span="8">
                    <el-form-item label-width="0">
                      <i class="el-icon-s-custom"></i>
                     性别： {{ sex }} | 年龄：{{ age }}
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label-width="0">
                      <i class="el-icon-star-off"></i>
                      英语水平：{{ englishLevel }}
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label-width="0">
                      <i class="el-icon-phone"></i>
                      电话号码：{{ phoneNumber }}
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label-width="0">
                      <i class="el-icon-message"></i>
                      邮箱：{{ email }}
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label-width="0">
                      <i class="el-icon-s-home"></i>
                      家庭地址：{{ address }}
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
          </div>
          <!-- 其他信息，比如工作经验、教育背景等，可以根据需要继续添加 -->
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        downloading: false,
        avatar: 'https://img2.imgtp.com/2024/05/21/rb3iTNJn.png', // 替换为实际的头像图片路径
        name: '张三',
        jobIntention: '前端开发',
        sex: '男',
        age: '28',
        englishLevel: 'CET-6',
        phoneNumber: '13800138000',
        email: 'zhangsan@example.com',
        address: '北京市朝阳区某街道某号'
        // 这里可以继续添加其他数据属性
      };
    },
    methods: {
      exportPDF() {
        // 导出PDF的逻辑
        this.downloading = true;
        // 假设有一些异步操作，比如生成PDF
        // 模拟异步操作完成
        setTimeout(() => {
          this.downloading = false;
          // PDF导出完成的后续操作
        }, 2000);
      }
    }
  };
  </script>
  
  <style scoped>
.aa {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
}

.aa img {
  position: relative;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  margin: 0 auto;
  height: 100%;
}

.index {
  margin: 20px auto;
}

.index .resume {
  width: 1000px;
  margin: 0 auto;
  padding: 20px 20px;
  box-shadow: 0px 3px 10px 5px #e9e9e9;
  border-radius: 10px;
  line-height: 28px;
}

.index .resume .weight {
  font-weight: 500;
}

.index .resume .main {
  padding: 20px 12px 30px 12px;
}

.index .resume .time span {
  color: #a8a8a8;
}

.index .resume .info {
  margin-bottom: 0px;
  display: flex;
  align-items: center;
}

.index .resume .info .info_left_img img {
  width: 100%;
}

.index .resume .info .info-right {
  margin-left: 50px;
}

.index .resume .info_name {
  line-height: 80px;
  display: flex;
}

.index .resume .info_name h1 {
  font-size: 32px;
}

.index .resume .info_name span {
  margin-left: 15px;
  font-size: 14px;
}

.index .resume .info_other .el-descriptions__cell {
  padding-right: 35px;
}

.index .resume .info_other i {
  color: #c0c4cc;
  font-size: 15px;
  margin-right: 10px;
}

.index .resume .project .project_name {
  letter-spacing: 1px;
  font-size: 16px;
}
  </style>