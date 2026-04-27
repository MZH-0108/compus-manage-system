<template>
  <div class="news-list">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>公告列表</span>
          <div class="header-actions">
            <el-button type="primary" @click="$router.push('/news/publish')">
              <el-icon><Plus /></el-icon>
              发布公告
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="标题">
          <el-input v-model="searchForm.title" placeholder="请输入标题关键词" clearable style="width: 200px;" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="searchForm.category" placeholder="请选择分类" clearable style="width: 150px">
            <el-option label="通知公告" value="通知公告" />
            <el-option label="校园新闻" value="校园新闻" />
            <el-option label="活动通知" value="活动通知" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="已发布" value="已发布" />
            <el-option label="草稿" value="草稿" />
            <el-option label="下架" value="下架" />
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

      <el-table :data="newsList" stripe style="width: 100%">
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="title" label="标题" min-width="250">
          <template #default="{ row }">
            <div class="title-cell">
              <el-tag :type="getCategoryType(row.category)" size="small" effect="plain">
                {{ row.category }}
              </el-tag>
              <span class="title-text" @click="handleView(row)">{{ row.title }}</span>
              <el-tag v-if="row.status === '草稿'" type="info" size="small">草稿</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="author" label="发布人" width="100" />
        <el-table-column prop="viewCount" label="浏览量" width="100" align="center">
          <template #default="{ row }">
            <span class="view-count">
              <el-icon><View /></el-icon>
              {{ row.viewCount }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="publishTime" label="发布时间" width="180" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">
              查看
            </el-button>
            <el-button type="primary" link size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <template v-if="row.status === '已发布'">
              <el-button type="warning" link size="small" @click="handleUnpublish(row)">
                下架
              </el-button>
            </template>
            <template v-else-if="row.status === '草稿'">
              <el-button type="success" link size="small" @click="handlePublish(row)">
                发布
              </el-button>
            </template>
            <template v-else>
              <el-button type="success" link size="small" @click="handleRepublish(row)">
                重新发布
              </el-button>
            </template>
            <el-button type="danger" link size="small" @click="handleDelete(row)">
              删除
            </el-button>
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

    <el-dialog v-model="detailVisible" :title="currentNews.title" width="700px">
      <div class="news-detail">
        <div class="news-header">
          <div class="news-meta">
            <el-tag :type="getCategoryType(currentNews.category)" size="small">
              {{ currentNews.category }}
            </el-tag>
            <span class="author">发布人：{{ currentNews.author }}</span>
            <span class="time">{{ currentNews.publishTime }}</span>
            <span class="view-count">
              <el-icon><View /></el-icon>
              {{ currentNews.viewCount }} 次浏览
            </span>
          </div>
        </div>
        <el-divider />
        <div class="news-content">
          <p v-if="currentNews.coverImage" style="text-align: center; margin-bottom: 20px;">
            <el-image 
              :src="currentNews.coverImage" 
              fit="contain"
              style="max-width: 100%; max-height: 300px;"
            />
          </p>
          <p v-html="currentNews.content"></p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useNewsStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { News } from '@/types'

const router = useRouter()
const newsStore = useNewsStore()

const detailVisible = ref(false)

const searchForm = reactive({
  title: '',
  category: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const currentNews = reactive<Partial<News>>({
  id: '',
  title: '',
  content: '',
  category: '',
  author: '',
  publishTime: '',
  viewCount: 0,
  status: '',
  coverImage: ''
})

const newsList = computed(() => {
  let data = [...newsStore.newsList]
  
  if (searchForm.title) {
    data = data.filter(item => item.title.includes(searchForm.title))
  }
  if (searchForm.category) {
    data = data.filter(item => item.category === searchForm.category)
  }
  if (searchForm.status) {
    data = data.filter(item => item.status === searchForm.status)
  }
  
  pagination.total = data.length
  return data
})

const getCategoryType = (category: string) => {
  const map: Record<string, string> = {
    '通知公告': 'primary',
    '校园新闻': 'success',
    '活动通知': 'warning'
  }
  return map[category] || 'info'
}

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    '已发布': 'success',
    '草稿': 'info',
    '下架': 'danger'
  }
  return map[status] || 'info'
}

const handleSearch = () => {
  pagination.currentPage = 1
}

const handleReset = () => {
  searchForm.title = ''
  searchForm.category = ''
  searchForm.status = ''
  pagination.currentPage = 1
}

const handleView = (row: News) => {
  Object.assign(currentNews, row)
  detailVisible.value = true
}

const handleEdit = (row: News) => {
  router.push({ path: '/news/publish', query: { id: row.id } })
}

const handleDelete = (row: News) => {
  ElMessageBox.confirm(`确定要删除公告"${row.title}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const success = newsStore.deleteNews(row.id)
    if (success) {
      ElMessage.success('删除成功')
    }
  }).catch(() => {})
}

const handlePublish = (row: News) => {
  ElMessageBox.confirm(`确定要发布公告"${row.title}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    newsStore.updateNews(row.id, { status: '已发布' })
    ElMessage.success('发布成功')
  }).catch(() => {})
}

const handleUnpublish = (row: News) => {
  ElMessageBox.confirm(`确定要下架公告"${row.title}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    newsStore.updateNews(row.id, { status: '下架' })
    ElMessage.success('下架成功')
  }).catch(() => {})
}

const handleRepublish = (row: News) => {
  ElMessageBox.confirm(`确定要重新发布公告"${row.title}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    newsStore.updateNews(row.id, { status: '已发布' })
    ElMessage.success('重新发布成功')
  }).catch(() => {})
}
</script>

<style scoped lang="scss">
.news-list {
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
  
  .view-count {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #909399;
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
  
  .news-detail {
    .news-header {
      .news-meta {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 15px;
        font-size: 13px;
        color: #909399;
        
        .author, .time, .view-count {
          display: flex;
          align-items: center;
          gap: 4px;
        }
      }
    }
    
    .news-content {
      font-size: 15px;
      line-height: 1.8;
      color: #303133;
      
      p {
        text-indent: 2em;
        margin-bottom: 15px;
      }
    }
  }
}
</style>
