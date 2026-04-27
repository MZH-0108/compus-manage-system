<template>
  <div class="news-publish">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>{{ isEdit ? '编辑公告' : '发布公告' }}</span>
          <div class="header-actions">
            <el-button @click="handleBack">
              <el-icon><ArrowLeft /></el-icon>
              返回列表
            </el-button>
          </div>
        </div>
      </template>

      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px" class="publish-form">
        <el-form-item label="公告标题" prop="title">
          <el-input v-model="formData.title" placeholder="请输入公告标题" maxlength="100" show-word-limit />
        </el-form-item>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="公告分类" prop="category">
              <el-select v-model="formData.category" placeholder="请选择公告分类" style="width: 100%;">
                <el-option label="通知公告" value="通知公告" />
                <el-option label="校园新闻" value="校园新闻" />
                <el-option label="活动通知" value="活动通知" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发布状态" prop="status">
              <el-radio-group v-model="formData.status">
                <el-radio value="已发布">立即发布</el-radio>
                <el-radio value="草稿">存为草稿</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item label="封面图片">
          <el-upload
            class="cover-uploader"
            :action="uploadUrl"
            :show-file-list="false"
            :on-success="handleCoverSuccess"
            :before-upload="beforeCoverUpload"
          >
            <div v-if="formData.coverImage" class="cover-preview">
              <img :src="formData.coverImage" class="cover-image" />
              <div class="cover-mask">
                <el-icon class="cover-icon"><Plus /></el-icon>
              </div>
            </div>
            <div v-else class="cover-placeholder">
              <el-icon class="cover-icon"><Plus /></el-icon>
              <div class="cover-text">上传封面图片</div>
            </div>
          </el-upload>
          <div class="upload-tip">
            支持 jpg、png 格式，建议尺寸 800*400，不超过 2MB
          </div>
        </el-form-item>
        
        <el-form-item label="公告内容" prop="content">
          <div class="editor-container">
            <div class="editor-toolbar">
              <el-button-group>
                <el-button size="small" @click="execCommand('bold')">
                  <el-icon><Bold /></el-icon>
                </el-button>
                <el-button size="small" @click="execCommand('italic')">
                  <el-icon><Italic /></el-icon>
                </el-button>
                <el-button size="small" @click="execCommand('underline')">
                  <el-icon><Underline /></el-icon>
                </el-button>
              </el-button-group>
              <el-divider direction="vertical" />
              <el-button-group>
                <el-button size="small" @click="execCommand('insertUnorderedList')">
                  <el-icon><List /></el-icon>
                </el-button>
                <el-button size="small" @click="execCommand('insertOrderedList')">
                  <el-icon><Document /></el-icon>
                </el-button>
              </el-button-group>
              <el-divider direction="vertical" />
              <el-button-group>
                <el-button size="small" @click="insertLink">
                  <el-icon><Link /></el-icon>
                </el-button>
                <el-button size="small" @click="insertImage">
                  <el-icon><Picture /></el-icon>
                </el-button>
              </el-button-group>
              <el-divider direction="vertical" />
              <el-button-group>
                <el-button size="small" @click="execCommand('justifyLeft')">
                  <el-icon><AlignLeft /></el-icon>
                </el-button>
                <el-button size="small" @click="execCommand('justifyCenter')">
                  <el-icon><AlignCenter /></el-icon>
                </el-button>
                <el-button size="small" @click="execCommand('justifyRight')">
                  <el-icon><AlignRight /></el-icon>
                </el-button>
              </el-button-group>
            </div>
            <div
              ref="editorRef"
              class="editor-content"
              contenteditable="true"
              placeholder="请输入公告内容..."
              @input="handleEditorInput"
            ></div>
            <div class="editor-tip">
              字数：{{ contentLength }} / 10000
            </div>
          </div>
        </el-form-item>
        
        <el-form-item>
          <div class="form-actions">
            <el-button size="large" @click="handleBack">取消</el-button>
            <el-button size="large" type="primary" :loading="loading" @click="handleSave">
              保存
            </el-button>
            <el-button size="large" type="success" :loading="loading" @click="handleSaveAndPublish">
              保存并发布
            </el-button>
          </div>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useNewsStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules, UploadFile, UploadProps } from 'element-plus'
import dayjs from 'dayjs'

const router = useRouter()
const route = useRoute()
const newsStore = useNewsStore()

const loading = ref(false)
const formRef = ref<FormInstance>()
const editorRef = ref<HTMLElement>()

const uploadUrl = 'https://example.com/api/upload'

const isEdit = computed(() => !!route.query.id)

const formData = reactive({
  id: '',
  title: '',
  category: '通知公告',
  status: '已发布',
  coverImage: '',
  content: '',
  author: '系统管理员',
  publishTime: '',
  viewCount: 0
})

const formRules: FormRules = {
  title: [
    { required: true, message: '请输入公告标题', trigger: 'blur' },
    { min: 2, max: 100, message: '标题长度为2-100个字符', trigger: 'blur' }
  ],
  category: [
    { required: true, message: '请选择公告分类', trigger: 'change' }
  ],
  content: [
    { required: true, message: '请输入公告内容', trigger: 'blur' }
  ]
}

const contentLength = computed(() => {
  return formData.content.length
})

const handleEditorInput = () => {
  if (editorRef.value) {
    formData.content = editorRef.value.innerHTML
  }
}

const execCommand = (command: string) => {
  document.execCommand(command)
  editorRef.value?.focus()
}

const insertLink = () => {
  ElMessageBox.prompt('请输入链接地址', '插入链接', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPattern: /^https?:\/\//,
    inputErrorMessage: '请输入有效的URL地址'
  }).then(({ value }) => {
    const html = `<a href="${value}" target="_blank">${value}</a>`
    document.execCommand('insertHTML', false, html)
  }).catch(() => {})
}

const insertImage = () => {
  ElMessageBox.prompt('请输入图片地址', '插入图片', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPattern: /^https?:\/\//,
    inputErrorMessage: '请输入有效的URL地址'
  }).then(({ value }) => {
    const html = `<img src="${value}" style="max-width: 100%;" />`
    document.execCommand('insertHTML', false, html)
  }).catch(() => {})
}

const handleCoverSuccess: UploadProps['onSuccess'] = (response) => {
  ElMessage.success('封面上传成功')
}

const beforeCoverUpload: UploadProps['beforeUpload'] = (file) => {
  const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJPG) {
    ElMessage.error('封面图片只能是 JPG 或 PNG 格式!')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('封面图片大小不能超过 2MB!')
    return false
  }
  
  formData.coverImage = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=news%20cover%20image%20university%20campus&image_size=landscape_16_9'
  ElMessage.success('封面上传成功')
  return false
}

const handleSave = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      setTimeout(() => {
        if (isEdit.value) {
          newsStore.updateNews(formData.id, formData)
          ElMessage.success('保存成功')
        } else {
          formData.publishTime = dayjs().format('YYYY-MM-DD HH:mm:ss')
          newsStore.addNews(formData as any)
          ElMessage.success('保存成功')
        }
        loading.value = false
        router.push('/news/list')
      }, 500)
    }
  })
}

const handleSaveAndPublish = async () => {
  formData.status = '已发布'
  await handleSave()
}

const handleBack = () => {
  router.push('/news/list')
}

onMounted(() => {
  if (route.query.id) {
    const news = newsStore.newsList.find(n => n.id === route.query.id)
    if (news) {
      Object.assign(formData, news)
      if (editorRef.value) {
        editorRef.value.innerHTML = news.content
      }
    }
  }
})
</script>

<style scoped lang="scss">
.news-publish {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
  }
  
  .publish-form {
    max-width: 900px;
    margin: 0 auto;
  }
  
  .cover-uploader {
    :deep(.el-upload) {
      display: block;
    }
    
    .cover-preview {
      position: relative;
      width: 300px;
      height: 150px;
      border-radius: 4px;
      overflow: hidden;
      
      .cover-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      
      .cover-mask {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: none;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      
      &:hover .cover-mask {
        display: flex;
      }
    }
    
    .cover-placeholder {
      width: 300px;
      height: 150px;
      border: 1px dashed #d9d9d9;
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s;
      
      &:hover {
        border-color: #409EFF;
      }
    }
    
    .cover-icon {
      font-size: 28px;
      color: #8c939d;
    }
    
    .cover-text {
      font-size: 14px;
      color: #8c939d;
      margin-top: 8px;
    }
  }
  
  .upload-tip {
    font-size: 12px;
    color: #909399;
    margin-top: 8px;
  }
  
  .editor-container {
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    
    .editor-toolbar {
      padding: 10px;
      border-bottom: 1px solid #dcdfe6;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
    
    .editor-content {
      min-height: 300px;
      padding: 15px;
      line-height: 1.8;
      outline: none;
      
      &:empty:before {
        content: attr(placeholder);
        color: #c0c4cc;
      }
    }
    
    .editor-tip {
      padding: 8px 15px;
      border-top: 1px solid #dcdfe6;
      text-align: right;
      font-size: 12px;
      color: #909399;
    }
  }
  
  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 15px;
    margin-top: 30px;
  }
}
</style>
