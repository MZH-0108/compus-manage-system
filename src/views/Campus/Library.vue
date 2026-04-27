<template>
  <div class="library-manage">
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <el-icon :size="24" color="#fff"><Reading /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">125,680</div>
              <div class="stat-label">藏书总量</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
              <el-icon :size="24" color="#fff"><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">8,520</div>
              <div class="stat-label">读者人数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
              <el-icon :size="24" color="#fff"><Share /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">3,420</div>
              <div class="stat-label">借出图书</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
              <el-icon :size="24" color="#fff"><Warning /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">128</div>
              <div class="stat-label">超期未还</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never">
      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane label="图书查询" name="search">
          <el-form :model="searchForm" inline class="search-form">
            <el-form-item label="书名">
              <el-input v-model="searchForm.bookName" placeholder="请输入书名" clearable style="width: 200px;" />
            </el-form-item>
            <el-form-item label="作者">
              <el-input v-model="searchForm.author" placeholder="请输入作者" clearable />
            </el-form-item>
            <el-form-item label="分类">
              <el-select v-model="searchForm.category" placeholder="请选择分类" clearable style="width: 150px">
                <el-option label="计算机" value="计算机" />
                <el-option label="文学" value="文学" />
                <el-option label="历史" value="历史" />
                <el-option label="科技" value="科技" />
                <el-option label="经济" value="经济" />
              </el-select>
            </el-form-item>
            <el-form-item label="状态">
              <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
                <el-option label="可借" value="可借" />
                <el-option label="已借出" value="已借出" />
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

          <el-table :data="bookList" stripe style="width: 100%">
            <el-table-column type="selection" width="50" align="center" />
            <el-table-column prop="bookNo" label="书号" width="100" />
            <el-table-column prop="bookName" label="书名" min-width="180">
              <template #default="{ row }">
                <div class="book-cell">
                  <el-image 
                    :src="row.cover" 
                    fit="cover"
                    style="width: 50px; height: 70px; border-radius: 4px;"
                    :preview-src-list="[row.cover]"
                  >
                    <template #error>
                      <div class="image-slot">
                        <el-icon :size="30"><Picture /></el-icon>
                      </div>
                    </template>
                  </el-image>
                  <div class="book-info">
                    <div class="book-name">{{ row.bookName }}</div>
                    <div class="book-meta">
                      <span>作者：{{ row.author }}</span>
                      <span>出版社：{{ row.publisher }}</span>
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="author" label="作者" width="100" show-overflow-tooltip />
            <el-table-column prop="category" label="分类" width="100">
              <template #default="{ row }">
                <el-tag size="small" type="info">{{ row.category }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="totalCopies" label="总藏量" width="80" align="center" />
            <el-table-column prop="availableCopies" label="可借" width="80" align="center">
              <template #default="{ row }">
                <span :class="{ 'text-red': row.availableCopies === 0 }">
                  {{ row.availableCopies }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.availableCopies > 0 ? 'success' : 'danger'" size="small" effect="dark">
                  {{ row.availableCopies > 0 ? '可借' : '已借出' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleViewBook(row)">
                  详情
                </el-button>
                <el-button type="success" link size="small" @click="handleBorrow(row)" :disabled="row.availableCopies === 0">
                  借阅
                </el-button>
                <el-button type="warning" link size="small" @click="handleReserve(row)">
                  预约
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
        </el-tab-pane>
        
        <el-tab-pane label="我的借阅" name="myBorrow">
          <el-form :model="borrowSearchForm" inline class="search-form" style="margin-bottom: 20px;">
            <el-form-item label="借阅状态">
              <el-select v-model="borrowSearchForm.status" placeholder="请选择状态" clearable style="width: 120px">
                <el-option label="借阅中" value="借阅中" />
                <el-option label="已归还" value="已归还" />
                <el-option label="已超期" value="已超期" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSearch">查询</el-button>
            </el-form-item>
          </el-form>

          <el-table :data="borrowList" stripe style="width: 100%">
            <el-table-column prop="bookNo" label="书号" width="100" />
            <el-table-column prop="bookName" label="书名" min-width="180" />
            <el-table-column prop="author" label="作者" width="100" />
            <el-table-column prop="borrowDate" label="借阅日期" width="120" />
            <el-table-column prop="dueDate" label="应还日期" width="120" />
            <el-table-column prop="returnDate" label="实际归还" width="120">
              <template #default="{ row }">
                {{ row.returnDate || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="getBorrowStatusType(row.status)" size="small" effect="dark">
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" v-if="row.status === '借阅中'" @click="handleRenew(row)">
                  续借
                </el-button>
                <el-button type="success" link size="small" v-if="row.status === '借阅中'" @click="handleReturn(row)">
                  归还
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination-container">
            <el-pagination
              v-model:current-page="pagination.currentPage"
              v-model:page-size="pagination.pageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="borrowPagination.total"
              layout="total, sizes, prev, pager, next, jumper"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <el-dialog v-model="bookDetailVisible" title="图书详情" width="600px">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-image 
            :src="currentBook.cover" 
            fit="cover"
            style="width: 100%; height: 200px; border-radius: 4px;"
          >
            <template #error>
              <div class="image-slot" style="height: 200px;">
                <el-icon :size="50"><Picture /></el-icon>
              </div>
            </template>
          </el-image>
        </el-col>
        <el-col :span="16">
          <h3 style="margin: 0 0 15px; font-size: 20px;">{{ currentBook.bookName }}</h3>
          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="作者">{{ currentBook.author }}</el-descriptions-item>
            <el-descriptions-item label="出版社">{{ currentBook.publisher }}</el-descriptions-item>
            <el-descriptions-item label="出版日期">{{ currentBook.publishDate }}</el-descriptions-item>
            <el-descriptions-item label="ISBN">{{ currentBook.isbn }}</el-descriptions-item>
            <el-descriptions-item label="分类">
              <el-tag type="info">{{ currentBook.category }}</el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </el-col>
      </el-row>
      <el-divider />
      <div>
        <h4 style="margin: 0 0 10px;">内容简介</h4>
        <p style="color: #606266; line-height: 1.8;">{{ currentBook.description }}</p>
      </div>
      <el-divider />
      <div>
        <h4 style="margin: 0 0 10px;">馆藏信息</h4>
        <el-descriptions :column="3" border size="small">
          <el-descriptions-item label="总藏量">{{ currentBook.totalCopies }}册</el-descriptions-item>
          <el-descriptions-item label="可借">{{ currentBook.availableCopies }}册</el-descriptions-item>
          <el-descriptions-item label="已借出">{{ currentBook.totalCopies - currentBook.availableCopies }}册</el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <el-button type="primary" @click="handleBorrow(currentBook)" :disabled="currentBook.availableCopies === 0">
          立即借阅
        </el-button>
        <el-button type="success" @click="handleReserve(currentBook)">
          预约图书
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'

const activeTab = ref('search')
const bookDetailVisible = ref(false)

const searchForm = reactive({
  bookName: '',
  author: '',
  category: '',
  status: ''
})

const borrowSearchForm = reactive({
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const borrowPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const mockBooks = ref([
  { id: '1', bookNo: 'TP311.12/123', bookName: '数据结构与算法分析', author: 'Mark Allen Weiss', publisher: '机械工业出版社', publishDate: '2020-01-01', isbn: '978-7-111-55555-5', category: '计算机', totalCopies: 20, availableCopies: 5, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20structures%20and%20algorithm%20analysis%20book%20cover&image_size=square', description: '本书是数据结构与算法分析领域的经典教材，全面系统地介绍了数据结构和算法分析的基本概念、方法和技术。' },
  { id: '2', bookNo: 'TP311.5/456', bookName: '深入理解计算机系统', author: 'Randal E. Bryant', publisher: '机械工业出版社', publishDate: '2019-05-01', isbn: '978-7-111-54444-4', category: '计算机', totalCopies: 15, availableCopies: 0, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=computer%20system%20book%20cover&image_size=square', description: '本书从程序员的视角详细阐述计算机系统的本质概念，包括程序是如何映射到系统上，程序是如何执行的，以及程序的性能如何才能更好。' },
  { id: '3', bookNo: 'I247.5/789', bookName: '活着', author: '余华', publisher: '作家出版社', publishDate: '2012-08-01', isbn: '978-7-5063-3022-2', category: '文学', totalCopies: 30, availableCopies: 12, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20literature%20book%20cover&image_size=square', description: '《活着》是作家余华的代表作之一，讲诉了在大时代背景下，随着内战、三反五反，大跃进，文化大革命等社会变革，徐福贵的人生和家庭不断经受着苦难。' },
  { id: '4', bookNo: 'K109/012', bookName: '万历十五年', author: '黄仁宇', publisher: '中华书局', publishDate: '2014-08-01', isbn: '978-7-101-09553-6', category: '历史', totalCopies: 25, availableCopies: 8, cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=history%20book%20cover&image_size=square', description: '万历十五年，亦即公元1587年，在西欧历史上为西班牙舰队全部出动征英的前一年；而在中国，这平平淡淡的一年中，发生了若干为历史学家所易于忽视的事件。' },
])

const bookList = computed(() => mockBooks.value)

const mockBorrowList = ref([
  { id: '1', bookNo: 'TP311.12/123', bookName: '数据结构与算法分析', author: 'Mark Allen Weiss', borrowDate: '2024-08-01', dueDate: '2024-09-01', returnDate: '', status: '借阅中' },
  { id: '2', bookNo: 'TP311.5/456', bookName: '深入理解计算机系统', author: 'Randal E. Bryant', borrowDate: '2024-07-15', dueDate: '2024-08-15', returnDate: '', status: '已超期' },
  { id: '3', bookNo: 'I247.5/789', bookName: '活着', author: '余华', borrowDate: '2024-06-01', dueDate: '2024-07-01', returnDate: '2024-06-28', status: '已归还' },
])

const borrowList = computed(() => mockBorrowList.value)

const currentBook = reactive({
  id: '',
  bookNo: '',
  bookName: '',
  author: '',
  publisher: '',
  publishDate: '',
  isbn: '',
  category: '',
  totalCopies: 0,
  availableCopies: 0,
  cover: '',
  description: ''
})

const getBorrowStatusType = (status: string) => {
  const map: Record<string, string> = {
    '借阅中': 'primary',
    '已归还': 'success',
    '已超期': 'danger'
  }
  return map[status] || 'info'
}

const handleSearch = () => {
  ElMessage.success('查询成功')
}

const handleReset = () => {
  searchForm.bookName = ''
  searchForm.author = ''
  searchForm.category = ''
  searchForm.status = ''
}

const handleViewBook = (row: any) => {
  Object.assign(currentBook, row)
  bookDetailVisible.value = true
}

const handleBorrow = (row: any) => {
  ElMessageBox.confirm(`确定要借阅图书"${row.bookName}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const book = mockBooks.value.find(b => b.id === row.id)
    if (book && book.availableCopies > 0) {
      book.availableCopies--
      const today = dayjs()
      mockBorrowList.value.unshift({
        id: String(Date.now()),
        bookNo: book.bookNo,
        bookName: book.bookName,
        author: book.author,
        borrowDate: today.format('YYYY-MM-DD'),
        dueDate: today.add(30, 'day').format('YYYY-MM-DD'),
        returnDate: '',
        status: '借阅中'
      })
      ElMessage.success('借阅成功')
    }
  }).catch(() => {})
}

const handleReserve = (row: any) => {
  ElMessageBox.confirm(`确定要预约图书"${row.bookName}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    ElMessage.success('预约成功，请等待通知')
  }).catch(() => {})
}

const handleRenew = (row: any) => {
  ElMessageBox.confirm(`确定要续借图书"${row.bookName}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const borrow = mockBorrowList.value.find(b => b.id === row.id)
    if (borrow) {
      const dueDate = dayjs(borrow.dueDate)
      borrow.dueDate = dueDate.add(30, 'day').format('YYYY-MM-DD')
      ElMessage.success('续借成功，到期日期已延长30天')
    }
  }).catch(() => {})
}

const handleReturn = (row: any) => {
  ElMessageBox.confirm(`确定要归还图书"${row.bookName}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const borrow = mockBorrowList.value.find(b => b.id === row.id)
    if (borrow) {
      borrow.status = '已归还'
      borrow.returnDate = dayjs().format('YYYY-MM-DD')
      const book = mockBooks.value.find(b => b.bookNo === borrow.bookNo)
      if (book) {
        book.availableCopies++
      }
      ElMessage.success('归还成功')
    }
  }).catch(() => {})
}
</script>

<style scoped lang="scss">
.library-manage {
  .stat-item {
    display: flex;
    align-items: center;
    gap: 15px;
    
    .stat-icon {
      width: 50px;
      height: 50px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .stat-info {
      .stat-value {
        font-size: 24px;
        font-weight: bold;
        color: #333;
      }
      
      .stat-label {
        font-size: 14px;
        color: #909399;
      }
    }
  }
  
  .search-form {
    margin-bottom: 20px;
  }
  
  .book-cell {
    display: flex;
    gap: 12px;
    
    .image-slot {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
      background: #f5f7fa;
      color: #909399;
      font-size: 28px;
    }
    
    .book-info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      
      .book-name {
        font-weight: 500;
        color: #409EFF;
        margin-bottom: 6px;
        cursor: pointer;
        
        &:hover {
          text-decoration: underline;
        }
      }
      
      .book-meta {
        font-size: 12px;
        color: #909399;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
    }
  }
  
  .text-red {
    color: #F56C6C;
    font-weight: bold;
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>
