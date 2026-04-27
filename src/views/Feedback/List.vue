<template>
  <div class="feedback-list">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>反馈列表</span>
          <div class="header-actions">
            <el-button type="primary" @click="$router.push('/feedback/submit')">
              <el-icon><Plus /></el-icon>
              提交反馈
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="标题">
          <el-input v-model="searchForm.title" placeholder="请输入标题关键词" clearable style="width: 200px;" />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="searchForm.type" placeholder="请选择类型" clearable style="width: 120px">
            <el-option label="建议" value="建议" />
            <el-option label="投诉" value="投诉" />
            <el-option label="咨询" value="咨询" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="待处理" value="待处理" />
            <el-option label="处理中" value="处理中" />
            <el-option label="已处理" value="已处理" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            查询
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>

      <el-table :data="feedbackList" stripe style="width: 100%">
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="title" label="标题" min-width="200">
          <template #default="{ row }">
            <div class="title-cell">
              <el-tag :type="getTypeTagType(row.type)" size="small" effect="plain">
                {{ row.type }}
              </el-tag>
              <span class="title-text" @click="handleView(row)">{{ row.title }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="userName" label="提交人" width="100" />
        <el-table-column prop="userType" label="用户类型" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.userType === '学生' ? 'success' : 'primary'" size="small">
              {{ row.userType }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="提交时间" width="180" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="replyUser" label="处理人" width="100">
          <template #default="{ row }">
            {{ row.replyUser || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">
              详情
            </el-button>
            <template v-if="row.status !== '已处理'">
              <el-button type="success" link size="small" @click="handleReply(row)">
                回复
              </el-button>
              <el-button type="warning" link size="small" @click="handleStartProcess(row)" v-if="row.status === '待处理'">
                开始处理
              </el-button>
            </template>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </el-card>

    <el-dialog v-model="detailVisible" title="反馈详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="反馈标题">{{ currentFeedback.title }}</el-descriptions-item>
        <el-descriptions-item label="反馈类型">
          <el-tag :type="getTypeTagType(currentFeedback.type)" size="small">
            {{ currentFeedback.type }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="提交人">{{ currentFeedback.userName }}</el-descriptions-item>
        <el-descriptions-item label="用户类型">
          <el-tag :type="currentFeedback.userType === '学生' ? 'success' : 'primary'" size="small">
            {{ currentFeedback.userType }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="提交时间">{{ currentFeedback.createTime }}</el-descriptions-item>
        <el-descriptions-item label="当前状态">
          <el-tag :type="getStatusTagType(currentFeedback.status)" effect="dark">
            {{ currentFeedback.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="反馈内容" :span="2">
          {{ currentFeedback.content }}
        </el-descriptions-item>
      </el-descriptions>
      
      <el-divider v-if="currentFeedback.reply" content-position="left">
        <span style="color: #409EFF; font-weight: bold;">回复内容</span>
      </el-divider>
      
      <div v-if="currentFeedback.reply" class="reply-content">
        <div class="reply-header">
          <span class="reply-user">
            <el-icon><User /></el-icon>
            {{ currentFeedback.replyUser }}
          </span>
          <span class="reply-time">{{ currentFeedback.replyTime }}</span>
        </div>
        <div class="reply-text">{{ currentFeedback.reply }}</div>
      </div>
      
      <template #footer>
        <template v-if="currentFeedback.status !== '已处理'">
          <el-button type="primary" @click="handleReply(currentFeedback)">
            回复
          </el-button>
          <el-button v-if="currentFeedback.status === '待处理'" type="success" @click="handleStartProcess(currentFeedback)">
            开始处理
          </el-button>
        </template>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="replyVisible" title="回复反馈" width="500px">
      <el-form ref="replyFormRef" :model="replyForm" :rules="replyRules" label-width="80px">
        <el-form-item label="回复内容" prop="reply">
          <el-input
            v-model="replyForm.reply"
            type="textarea"
            :rows="4"
            placeholder="请输入回复内容"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="处理人">
          <el-input v-model="replyForm.replyUser" placeholder="请输入处理人姓名" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="replyVisible = false">取消</el-button>
        <el-button type="primary" :loading="replyLoading" @click="handleSubmitReply">
          提交回复
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useFeedbackStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Feedback, FormInstance, FormRules } from '@/types'

const feedbackStore = useFeedbackStore()

const detailVisible = ref(false)
const replyVisible = ref(false)
const replyLoading = ref(false)
const replyFormRef = ref<FormInstance>()

const searchForm = reactive({
  title: '',
  type: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const replyForm = reactive({
  reply: '',
  replyUser: ''
})

const replyRules: FormRules = {
  reply: [{ required: true, message: '请输入回复内容', trigger: 'blur' }]
}

const currentFeedback = reactive<Partial<Feedback>>({
  id: '',
  title: '',
  content: '',
  type: '',
  userId: '',
  userName: '',
  userType: '',
  createTime: '',
  status: '',
  reply: '',
  replyTime: '',
  replyUser: ''
})

const feedbackList = computed(() => {
  let data = [...feedbackStore.feedbacks]
  
  if (searchForm.title) {
    data = data.filter(item => item.title.includes(searchForm.title))
  }
  if (searchForm.type) {
    data = data.filter(item => item.type === searchForm.type)
  }
  if (searchForm.status) {
    data = data.filter(item => item.status === searchForm.status)
  }
  
  pagination.total = data.length
  return data
})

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

const handleSearch = () => {
  pagination.currentPage = 1
}

const handleReset = () => {
  searchForm.title = ''
  searchForm.type = ''
  searchForm.status = ''
  pagination.currentPage = 1
}

const handleView = (row: Feedback) => {
  Object.assign(currentFeedback, row)
  detailVisible.value = true
}

const handleReply = (row: Feedback) => {
  replyForm.reply = row.reply || ''
  replyForm.replyUser = '管理员'
  Object.assign(currentFeedback, row)
  replyVisible.value = true
}

const handleStartProcess = (row: Feedback) => {
  ElMessageBox.confirm(`确定要开始处理这条反馈吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    feedbackStore.updateStatus(row.id, '处理中')
    ElMessage.success('已标记为处理中')
    if (currentFeedback.id === row.id) {
      currentFeedback.status = '处理中'
    }
  }).catch(() => {})
}

const handleSubmitReply = async () => {
  if (!replyFormRef.value) return
  
  await replyFormRef.value.validate((valid) => {
    if (valid) {
      replyLoading.value = true
      setTimeout(() => {
        feedbackStore.replyFeedback(currentFeedback.id!, replyForm.reply, replyForm.replyUser)
        ElMessage.success('回复成功')
        replyVisible.value = false
        detailVisible.value = false
        replyLoading.value = false
      }, 500)
    }
  })
}
</script>

<style scoped lang="scss">
.feedback-list {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    
    .header-actions {
      display: flex;
      gap: 10px;
    }
  }
  
  .search-form {
    margin-bottom: 20px;
  }
  
  .title-cell {
    display: flex;
    align-items: center;
    gap: 8px;
    
    .title-text {
      flex: 1;
      color: #409EFF;
      cursor: pointer;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
  
  .reply-content {
    padding: 15px;
    background-color: #f5f7fa;
    border-radius: 4px;
    
    .reply-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      
      .reply-user {
        display: flex;
        align-items: center;
        gap: 4px;
        font-weight: 500;
        color: #409EFF;
      }
      
      .reply-time {
        font-size: 12px;
        color: #909399;
      }
    }
    
    .reply-text {
      line-height: 1.8;
      color: #303133;
      text-indent: 2em;
    }
  }
}
</style>
