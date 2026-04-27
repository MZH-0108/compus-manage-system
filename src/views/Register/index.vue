<template>
  <div class="register-container">
    <div class="login-bg">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
    </div>
    <div class="register-box">
      <div class="register-header">
        <div class="logo">
          <el-icon :size="40" color="#409EFF"><School /></el-icon>
        </div>
        <h2 class="title">用户注册</h2>
        <p class="subtitle">User Registration</p>
      </div>
      
      <el-steps :active="step" align-center class="register-steps">
        <el-step title="填写信息" icon="Edit" />
        <el-step title="验证身份" icon="Lock" />
        <el-step title="完成注册" icon="CircleCheck" />
      </el-steps>
      
      <div class="step-content">
        <template v-if="step === 0">
          <el-form
            ref="form1Ref"
            :model="form1"
            :rules="rules1"
            class="register-form"
          >
            <el-form-item prop="username">
              <el-input
                v-model="form1.username"
                placeholder="请设置用户名"
                size="large"
                prefix-icon="User"
              />
            </el-form-item>
            
            <el-form-item prop="name">
              <el-input
                v-model="form1.name"
                placeholder="请输入真实姓名"
                size="large"
                prefix-icon="UserFilled"
              />
            </el-form-item>
            
            <el-form-item prop="userType">
              <el-select v-model="form1.userType" placeholder="请选择用户类型" size="large" style="width: 100%;">
                <el-option label="学生" value="student" />
                <el-option label="教师" value="teacher" />
              </el-select>
            </el-form-item>
            
            <el-form-item prop="password">
              <el-input
                v-model="form1.password"
                type="password"
                placeholder="请设置密码"
                size="large"
                prefix-icon="Lock"
                show-password
              />
            </el-form-item>
            
            <el-form-item prop="confirmPassword">
              <el-input
                v-model="form1.confirmPassword"
                type="password"
                placeholder="请确认密码"
                size="large"
                prefix-icon="Lock"
                show-password
              />
            </el-form-item>
            
            <el-form-item>
              <el-button
                type="primary"
                size="large"
                :loading="loading"
                class="next-btn"
                @click="nextStep1"
              >
                下一步
              </el-button>
            </el-form-item>
          </el-form>
        </template>
        
        <template v-if="step === 1">
          <el-form
            ref="form2Ref"
            :model="form2"
            :rules="rules2"
            class="register-form"
          >
            <el-form-item prop="email">
              <div class="code-row">
                <el-input
                  v-model="form2.email"
                  placeholder="请输入邮箱"
                  size="large"
                  prefix-icon="Message"
                  style="flex: 1; margin-right: 10px;"
                />
                <el-button
                  :disabled="emailCodeDisabled"
                  @click="sendEmailCode"
                >
                  {{ emailCodeText }}
                </el-button>
              </div>
            </el-form-item>
            
            <el-form-item prop="emailCode">
              <el-input
                v-model="form2.emailCode"
                placeholder="请输入邮箱验证码"
                size="large"
                prefix-icon="Key"
              />
            </el-form-item>
            
            <el-form-item prop="phone">
              <div class="code-row">
                <el-input
                  v-model="form2.phone"
                  placeholder="请输入手机号"
                  size="large"
                  prefix-icon="Phone"
                  style="flex: 1; margin-right: 10px;"
                />
                <el-button
                  :disabled="phoneCodeDisabled"
                  @click="sendPhoneCode"
                >
                  {{ phoneCodeText }}
                </el-button>
              </div>
            </el-form-item>
            
            <el-form-item prop="phoneCode">
              <el-input
                v-model="form2.phoneCode"
                placeholder="请输入短信验证码"
                size="large"
                prefix-icon="Key"
              />
            </el-form-item>
            
            <el-form-item>
              <div class="btn-group">
                <el-button size="large" @click="prevStep">上一步</el-button>
                <el-button
                  type="primary"
                  size="large"
                  :loading="loading"
                  @click="nextStep2"
                >
                  下一步
                </el-button>
              </div>
            </el-form-item>
          </el-form>
        </template>
        
        <template v-if="step === 2">
          <div class="success-content">
            <el-result
              icon="success"
              title="注册成功！"
              sub-title="您的账号已成功注册，即将跳转到登录页面..."
            >
              <template #extra>
                <el-button type="primary" @click="goLogin">
                  立即登录
                </el-button>
              </template>
            </el-result>
          </div>
        </template>
      </div>
      
      <div class="register-footer">
        <router-link to="/login" class="login-link">
          <el-icon><ArrowLeft /></el-icon>
          返回登录
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()

const step = ref(0)
const loading = ref(false)

const form1Ref = ref<FormInstance>()
const form2Ref = ref<FormInstance>()

const form1 = reactive({
  username: '',
  name: '',
  userType: '',
  password: '',
  confirmPassword: ''
})

const form2 = reactive({
  email: '',
  emailCode: '',
  phone: '',
  phoneCode: ''
})

const validatePass2 = (rule: any, value: string, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== form1.password) {
    callback(new Error('两次输入密码不一致!'))
  } else {
    callback()
  }
}

const rules1: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度为3-20个字符', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '请输入真实姓名', trigger: 'blur' }
  ],
  userType: [
    { required: true, message: '请选择用户类型', trigger: 'change' }
  ],
  password: [
    { required: true, message: '请设置密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, validator: validatePass2, trigger: 'blur' }
  ]
}

const rules2: FormRules = {
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  emailCode: [
    { required: true, message: '请输入邮箱验证码', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  phoneCode: [
    { required: true, message: '请输入短信验证码', trigger: 'blur' }
  ]
}

const emailCodeCountdown = ref(0)
const phoneCodeCountdown = ref(0)

const emailCodeText = computed(() => {
  return emailCodeCountdown.value > 0 ? `${emailCodeCountdown.value}s` : '发送验证码'
})

const phoneCodeText = computed(() => {
  return phoneCodeCountdown.value > 0 ? `${phoneCodeCountdown.value}s` : '发送验证码'
})

const emailCodeDisabled = computed(() => emailCodeCountdown.value > 0)
const phoneCodeDisabled = computed(() => phoneCodeCountdown.value > 0)

const sendEmailCode = () => {
  if (!form2.email) {
    ElMessage.warning('请先输入邮箱')
    return
  }
  ElMessage.success('验证码已发送至邮箱：' + form2.email)
  emailCodeCountdown.value = 60
  const timer = setInterval(() => {
    if (emailCodeCountdown.value > 0) {
      emailCodeCountdown.value--
    } else {
      clearInterval(timer)
    }
  }, 1000)
}

const sendPhoneCode = () => {
  if (!form2.phone) {
    ElMessage.warning('请先输入手机号')
    return
  }
  ElMessage.success('验证码已发送至手机：' + form2.phone)
  phoneCodeCountdown.value = 60
  const timer = setInterval(() => {
    if (phoneCodeCountdown.value > 0) {
      phoneCodeCountdown.value--
    } else {
      clearInterval(timer)
    }
  }, 1000)
}

const nextStep1 = async () => {
  if (!form1Ref.value) return
  await form1Ref.value.validate((valid) => {
    if (valid) {
      loading.value = true
      setTimeout(() => {
        step.value = 1
        loading.value = false
        ElMessage.success('信息验证通过')
      }, 800)
    }
  })
}

const nextStep2 = async () => {
  if (!form2Ref.value) return
  await form2Ref.value.validate((valid) => {
    if (valid) {
      if (form2.emailCode !== '1234' || form2.phoneCode !== '1234') {
        ElMessage.warning('验证码错误，请输入 1234 进行测试')
        return
      }
      loading.value = true
      setTimeout(() => {
        step.value = 2
        loading.value = false
        ElMessage.success('注册成功！')
      }, 1000)
    }
  })
}

const prevStep = () => {
  step.value--
}

const goLogin = () => {
  router.push('/login')
}
</script>

<style scoped lang="scss">
.register-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 50%, #3a7ab5 100%);
  
  .login-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    z-index: 0;
    
    &::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: 
        radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
        radial-gradient(circle at 80% 10%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.03) 0%, transparent 40%);
      animation: bgFloat 30s ease-in-out infinite;
    }
    
    .bg-shape {
      position: absolute;
      border-radius: 50%;
      opacity: 0.05;
      animation: float 20s ease-in-out infinite;
      
      &.shape-1 {
        width: 500px;
        height: 500px;
        background: #fff;
        top: -200px;
        left: -150px;
        animation-delay: 0s;
      }
      
      &.shape-2 {
        width: 400px;
        height: 400px;
        background: #fff;
        bottom: -100px;
        right: -100px;
        animation-delay: -8s;
      }
      
      &.shape-3 {
        width: 300px;
        height: 300px;
        background: #fff;
        top: 30%;
        right: 15%;
        animation-delay: -15s;
      }
    }
  }
  
  @keyframes bgFloat {
    0%, 100% { transform: rotate(0deg) scale(1); }
    50% { transform: rotate(180deg) scale(1.05); }
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-40px) rotate(180deg); }
  }
}

.register-box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 40px 50px;
  background-color: #fff;
  border-radius: 16px;
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(0, 0, 0, 0.05);
  position: relative;
  z-index: 10;
  
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(135deg, #2d5a87, #3a7ab5, #2d5a87);
    background-size: 200% 200%;
    border-radius: 17px;
    z-index: -1;
    animation: gradientShift 15s ease infinite;
  }
  
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  .register-header {
    text-align: center;
    margin-bottom: 20px;
    
    .logo {
      width: 60px;
      height: 60px;
      margin: 0 auto 10px;
      background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 15px rgba(30, 58, 95, 0.3);
      
      :deep(svg) {
        color: #fff !important;
      }
    }
    
    .title {
      font-size: 20px;
      font-weight: bold;
      color: #333;
      margin: 0 0 5px;
    }
    
    .subtitle {
      font-size: 12px;
      color: #999;
      margin: 0;
    }
  }
  
  .register-steps {
    margin-bottom: 25px;
    
    :deep(.el-step__icon) {
      width: 44px;
      height: 44px;
      font-size: 18px;
      background: #f0f2f5;
      border: none;
      
      &.is-finish {
        background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
        
        .el-step__icon-inner {
          color: #fff;
        }
      }
      
      &.is-process {
        background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
        
        .el-step__icon-inner {
          color: #fff;
        }
      }
    }
    
    :deep(.el-step__title) {
      font-size: 13px;
      font-weight: 500;
      
      &.is-process {
        color: #1e3a5f;
      }
      
      &.is-finish {
        color: #1e3a5f;
      }
    }
    
    :deep(.el-step__line-inner) {
      border-width: 2px;
      
      &.is-finish {
        background: linear-gradient(90deg, #1e3a5f, #2d5a87);
      }
    }
  }
  
  .step-content {
    min-height: 300px;
    
    .register-form {
      .code-row {
        display: flex;
        align-items: center;
        
        .el-button {
          white-space: nowrap;
          background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
          border: none;
          color: #fff;
          
          &:hover {
            background: linear-gradient(135deg, #2d5a87 0%, #3a7ab5 100%);
          }
          
          &.is-disabled {
            background: #f0f2f5;
            color: #999;
          }
        }
      }
      
      .btn-group {
        display: flex;
        justify-content: space-between;
        
        .el-button {
          flex: 1;
          margin: 0 5px;
          height: 44px;
          border-radius: 8px;
          font-size: 15px;
          
          &:first-child {
            background: #f0f2f5;
            border: none;
            color: #666;
            
            &:hover {
              background: #e8eaed;
            }
          }
          
          &:last-child {
            background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
            border: none;
            color: #fff;
            box-shadow: 0 4px 15px rgba(30, 58, 95, 0.3);
            
            &:hover {
              background: linear-gradient(135deg, #2d5a87 0%, #3a7ab5 100%);
            }
          }
        }
      }
      
      .next-btn {
        width: 100%;
        height: 44px;
        border-radius: 8px;
        font-size: 15px;
        background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
        border: none;
        color: #fff;
        box-shadow: 0 4px 15px rgba(30, 58, 95, 0.3);
        
        &:hover {
          background: linear-gradient(135deg, #2d5a87 0%, #3a7ab5 100%);
        }
      }
    }
  }
  
  .register-footer {
    text-align: center;
    margin-top: 20px;
    
    .login-link {
      color: #1e3a5f;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
}
</style>
