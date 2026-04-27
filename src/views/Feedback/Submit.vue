<template>
  <div class="feedback-submit">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>提交反馈</span>
          <div class="header-actions">
            <el-button @click="handleBack">
              <el-icon><ArrowLeft /></el-icon>
              返回列表
            </el-button>
          </div>
        </div>
      </template>

      <el-row>
        <el-col :span="14" :offset="5">
          <div class="submit-header">
            <div class="header-icon">
              <el-icon :size="40" color="#409EFF"><ChatDotRound /></el-icon>
            </div>
            <div class="header-text">
              <h3>欢迎提交反馈</h3>
              <p>您的意见和建议是我们进步的动力，请如实填写以下信息</p>
            </div>
          </div>

          <el-divider />

          <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px" class="submit-form">
            <el-form-item label="反馈类型" prop="type">
              <el-radio-group v-model="formData.type">
                <el-radio label="建议">
                  <el-icon><Bulb /></el-icon>
                  建议
                </el-radio>
                <el-radio label="投诉">
                  <el-icon><Warning /></el-icon>
                  投诉
                </el-radio>
                <el-radio label="咨询">
                  <el-icon><QuestionFilled /></el-icon>
                  咨询
                </el-radio>
                <el-radio label="其他">
                  <el-icon><MoreFilled /></el-icon>
                  其他
                </el-radio>
              </el-radio-group>
            </el-form-item>
            
            <el-form-item label="反馈标题" prop="title">
              <el-input 
                v-model="formData.title" 
                placeholder="请简要描述您的反馈（不超过50字）" 
                maxlength="50" 
                show-word-limit
              />
            </el-form-item>
            
            <el-form-item label="反馈内容" prop="content">
              <el-input
                v-model="formData.content"
                type="textarea"
                :rows="6"
                placeholder="请详细描述您的反馈内容，以便我们更好地为您服务"
                maxlength="1000"
                show-word-limit
              />
            </el-form-item>
            
            <el-form-item label="联系方式">
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item prop="phone">
                    <el-input v-model="formData.phone" placeholder="请输入手机号">
                      <template #prefix>
                        <el-icon><Phone /></el-icon>
                      </template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item prop="email">
                    <el-input v-model="formData.email" placeholder="请输入邮箱">
                      <template #prefix>
                        <el-icon><Message /></el-icon>
                      </template>
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            
            <el-form-item label="是否匿名">
              <el-switch v-model="formData.isAnonymous" active-text="是" inactive-text="否" />
              <el-text type="info" size="small" style="margin-left: 10px;">
                选择匿名后，您的个人信息将不会被显示
              </el-text>
            </el-form-item>
            
            <el-form-item label="附件上传">
              <el-upload
                class="upload-demo"
                :action="uploadUrl"
                :on-change="handleFileChange"
                :auto-upload="false"
                multiple
                :limit="3"
              >
                <el-button type="primary" size="small">
                  <el-icon><Upload /></el-icon>
                  上传附件
                </el-button>
                <template #tip>
                  <div class="el-upload__tip">支持 jpg、png、pdf 格式，单个文件不超过 10MB</div>
                </template>
              </el-upload>
            </el-form-item>
            
            <el-form-item>
              <div class="form-actions">
                <el-button size="large" @click="handleBack">取消</el-button>
                <el-button size="large" type="primary" :loading="loading" @click="handleSubmit">
                  提交反馈
                </el-button>
              </div>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
    </el-card>

    <el-card shadow="never" style="margin-top: 20px;">
      <template #header>
        <span>历史反馈记录</span>
      </template>
      
      <el-timeline>
        <el-timeline-item
          v-for="(item, index) in historyList"
          :key="index"
          :timestamp="item.createTime"
          placement="top"
          :type="item.status === '已处理' ? 'success' : item.status === '处理中' ? 'warning' : 'danger'"
        >
          <el-card shadow="hover" class="history-card">
            <div class="history-header">
              <div class="history-title">
                <el-tag :type="getTypeTagType(item.type)" size="small" effect="plain">
                  {{ item.type }}
                </el-tag>
                <span>{{ item.title }}</span>
              </div>
              <el-tag :type="getStatusTagType(item.status)" size="small" effect="dark">
                {{ item.status }}
              </el-tag>
            </div>
            <div class="history-content">
              {{ item.content }}
            </div>
            <div v-if="item.reply" class="history-reply">
              <div class="reply-label">
                <el-icon><ChatLineRound /></el-icon>
                回复：
              </div>
              <div class="reply-content">{{ item.reply }}</div>
            </div>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFeedbackStore, useAppStore } from '@/store'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import dayjs from 'dayjs'

const router = useRouter()
const feedbackStore = useFeedbackStore()
const appStore = useAppStore()

const loading = ref(false)
const formRef = ref<FormInstance>()
const uploadUrl = 'https://example.com/api/upload'

const formData = reactive({
  type: '建议',
  title: '',
  content: '',
  phone: '',
  email: '',
  isAnonymous: false,
  files: [] as any[]
})

const formRules: FormRules = {
  type: [
    { required: true, message: '请选择反馈类型', trigger: 'change' }
  ],
  title: [
    { required: true, message: '请输入反馈标题', trigger: 'blur' },
    { min: 2, max: 50, message: '标题长度为2-50个字符', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入反馈内容', trigger: 'blur' },
    { min: 10, message: '反馈内容不能少于10个字符', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ]
}

const historyList = computed(() => feedbackStore.feedbacks)

const getTypeTagType = (type: string) => {
  const map: Record<string, string> = {
    '建议': 'primary',
    '投诉': 'danger',
    '咨询': 'success',
    '其他': 'info'
  }
  return map[type] || 'info'
}

const getStatusTagType = (status: string) => {
  const map: Record<string, string> = {
    '待处理': 'danger',
    '处理中': 'warning',
    '已处理': 'success'
  }
  return map[status] || 'info'
}

const handleFileChange = (file: any) => {
  formData.files.push(file)
}

const handleBack = () => {
  router.push('/feedback/list')
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      setTimeout(() => {
        feedbackStore.addFeedback({
          title: formData.title,
          content: formData.content,
          type: formData.type as any,
          userId: appStore.currentUser?.id || '',
          userName: formData.isAnonymous ? '匿名用户' : (appStore.currentUser?.name || '未知用户'),
          userType: '学生'
        })
        
        ElMessage.success('反馈提交成功！我们会尽快处理您的反馈。')
        formData.type = '建议'
        formData.title = ''
        formData.content = ''
        formData.phone = ''
        formData.email = ''
        formData.isAnonymous = false
        formData.files = []
        loading.value = false
      }, 1000)
    }
  })
}
</script>

<style scoped lang="scss">
.feedback-submit {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
  }
  
  .submit-header {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;
    
    .header-icon {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background-color: #ecf5ff;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .header-text {
      h3 {
        margin: 0 0 8px;
        font-size: 20px;
        color: #303133;
      }
      
      p {
        margin: 0;
        font-size: 14px;
        color: #909399;
      }
    }
  }
  
  .submit-form {
    :deep(.el-radio) {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-right: 20px;
    }
    
    .form-actions {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 30px;
    }
  }
  
  .history-card {
    .history-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      
      .history-title {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }
    
    .history-content {
      color: #606266;
      line-height: 1.6;
    }
    
    .history-reply {
      margin-top: 15px;
      padding: 12px;
      background-color: #f5f7fa;
      border-radius: 4px;
      
      .reply-label {
        display: flex;
        align-items: center;
        gap: 4px;
        color: #409EFF;
        font-weight: 500;
        margin-bottom: 8px;
      }
      
      .reply-content {
        color: #303133;
        line-height: 1.6;
        text-indent: 2em;
      }
    }
  }
}
</style>
