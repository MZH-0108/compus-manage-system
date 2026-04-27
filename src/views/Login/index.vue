<template>
  <div class="login-container">
    <div class="login-bg"></div>
    <div class="login-box">
      <div class="login-header">
        <div class="logo">
          <el-icon :size="40" color="#409EFF"><School /></el-icon>
        </div>
        <h2 class="title">智慧校园综合管理平台</h2>
        <p class="subtitle">Smart Campus Integrated Management Platform</p>
      </div>
      
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        @submit.prevent="handleLogin"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          >
          </el-input>
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleLogin"
          >
          </el-input>
        </el-form-item>
        
        <el-form-item v-if="showCaptcha" prop="captcha">
          <div class="captcha-row">
            <el-input
              v-model="loginForm.captcha"
              placeholder="请输入验证码"
              size="large"
              prefix-icon="Picture"
              style="flex: 1; margin-right: 10px;"
            >
            </el-input>
            <div class="captcha-img" @click="refreshCaptcha">
              <img :src="captchaImage" alt="验证码" />
            </div>
          </div>
        </el-form-item>
        
        <el-form-item>
          <el-checkbox v-model="loginForm.remember">记住密码</el-checkbox>
          <router-link to="/register" class="register-link">没有账号？立即注册</router-link>
        </el-form-item>
        
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            class="login-btn"
            @click="handleLogin"
          >
            登 录
          </el-button>
        </el-form-item>
      </el-form>
      
      <div class="login-footer">
        <el-divider>快捷登录</el-divider>
        <div class="quick-login">
          <el-tag type="info" effect="plain" @click="quickLogin('admin')" class="quick-tag">
            <el-icon><User /></el-icon>
            管理员 (admin)
          </el-tag>
          <el-tag type="primary" effect="plain" @click="quickLogin('teacher')" class="quick-tag">
            <el-icon><Avatar /></el-icon>
            教师 (teacher)
          </el-tag>
          <el-tag type="success" effect="plain" @click="quickLogin('student')" class="quick-tag">
            <el-icon><UserFilled /></el-icon>
            学生 (student)
          </el-tag>
        </div>
        <p class="tips">提示：任意密码均可登录，仅作演示使用</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/store'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const appStore = useAppStore()

const loginFormRef = ref<FormInstance>()
const loading = ref(false)
const showCaptcha = ref(false)
const captchaImage = ref('')

const loginForm = reactive({
  username: '',
  password: '',
  captcha: '',
  remember: false
})

const loginRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 4, message: '密码长度不能少于4位', trigger: 'blur' }
  ],
  captcha: [
    { required: true, message: '请输入验证码', trigger: 'blur' }
  ]
}

const refreshCaptcha = () => {
  captchaImage.value = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent('captcha verification code with numbers and letters')}&image_size=square`
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  await loginFormRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      setTimeout(() => {
        const success = appStore.login(loginForm.username, loginForm.password)
        if (success) {
          ElMessage.success('登录成功！')
          router.push('/dashboard')
        } else {
          ElMessage.error('登录失败，请检查用户名和密码')
        }
        loading.value = false
      }, 1000)
    }
  })
}

const quickLogin = (role: string) => {
  loginForm.username = role
  loginForm.password = '123456'
  handleLogin()
}

onMounted(() => {
  refreshCaptcha()
})
</script>

<style scoped lang="scss">
.login-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  
  .login-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20university%20campus%20landscape%20with%20buildings%20and%20green%20trees%20blurred%20background&image_size=landscape_16_9');
    background-size: cover;
    background-position: center;
    opacity: 0.3;
    filter: blur(8px);
  }
}

.login-box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 450px;
  padding: 40px;
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  
  .login-header {
    text-align: center;
    margin-bottom: 30px;
    
    .logo {
      width: 70px;
      height: 70px;
      margin: 0 auto 15px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      
      :deep(svg) {
        color: #fff !important;
      }
    }
    
    .title {
      font-size: 24px;
      font-weight: bold;
      color: #333;
      margin: 0 0 8px;
    }
    
    .subtitle {
      font-size: 14px;
      color: #999;
      margin: 0;
    }
  }
  
  .login-form {
    .captcha-row {
      display: flex;
      align-items: center;
      
      .captcha-img {
        width: 120px;
        height: 40px;
        border-radius: 4px;
        overflow: hidden;
        cursor: pointer;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
    }
    
    :deep(.el-form-item) {
      .el-checkbox {
        flex: 1;
      }
      
      .register-link {
        color: #409EFF;
        text-decoration: none;
        font-size: 14px;
        
        &:hover {
          text-decoration: underline;
        }
      }
    }
    
    .login-btn {
      width: 100%;
      font-size: 16px;
      letter-spacing: 4px;
    }
  }
  
  .login-footer {
    margin-top: 20px;
    
    :deep(.el-divider__text) {
      color: #999;
      font-size: 13px;
    }
    
    .quick-login {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
      margin-bottom: 15px;
      
      .quick-tag {
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 4px;
        transition: all 0.3s;
        
        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
      }
    }
    
    .tips {
      text-align: center;
      font-size: 12px;
      color: #999;
      margin: 0;
    }
  }
}
</style>
