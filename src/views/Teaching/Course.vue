<template>
  <div class="course-manage">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>课程管理</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAdd">
              <el-icon><Plus /></el-icon>
              新增课程
            </el-button>
            <el-button type="success" @click="handleImport">
              <el-icon><Upload /></el-icon>
              导入
            </el-button>
            <el-button type="warning" @click="handleExport">
              <el-icon><Download /></el-icon>
              导出
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="课程编号">
          <el-input v-model="searchForm.courseNo" placeholder="请输入课程编号" clearable />
        </el-form-item>
        <el-form-item label="课程名称">
          <el-input v-model="searchForm.name" placeholder="请输入课程名称" clearable />
        </el-form-item>
        <el-form-item label="院系">
          <el-select v-model="searchForm.department" placeholder="请选择院系" clearable style="width: 150px">
            <el-option label="计算机学院" value="计算机学院" />
            <el-option label="电子学院" value="电子学院" />
            <el-option label="机械学院" value="机械学院" />
            <el-option label="管理学院" value="管理学院" />
          </el-select>
        </el-form-item>
        <el-form-item label="学期">
          <el-select v-model="searchForm.semester" placeholder="请选择学期" clearable style="width: 200px">
            <el-option label="2024-2025学年第一学期" value="2024-2025学年第一学期" />
            <el-option label="2023-2024学年第二学期" value="2023-2024学年第二学期" />
            <el-option label="2023-2024学年第一学期" value="2023-2024学年第一学期" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="未开始" value="未开始" />
            <el-option label="进行中" value="进行中" />
            <el-option label="已结束" value="已结束" />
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

      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="courseNo" label="课程编号" width="100" />
        <el-table-column prop="name" label="课程名称" min-width="150">
          <template #default="{ row }">
            <span class="course-name">{{ row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="teacherName" label="授课教师" width="100" />
        <el-table-column prop="department" label="所属院系" width="120" />
        <el-table-column prop="credit" label="学分" width="70" align="center">
          <template #default="{ row }">
            <el-tag type="primary" size="small">{{ row.credit }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="hours" label="学时" width="70" align="center" />
        <el-table-column label="选课情况" width="120" align="center">
          <template #default="{ row }">
            <el-progress 
              :percentage="Math.round((row.currentStudents / row.maxStudents) * 100)" 
              :stroke-width="12"
              :text-inside="true"
              :color="getProgressColor(row)"
            />
            <div class="progress-text">{{ row.currentStudents }}/{{ row.maxStudents }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="semester" label="学期" width="180" show-overflow-tooltip />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">
              详情
            </el-button>
            <el-button type="primary" link size="small" @click="handleEdit(row)">
              编辑
            </el-button>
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑课程' : '新增课程'" width="600px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="课程编号" prop="courseNo">
              <el-input v-model="formData.courseNo" placeholder="请输入课程编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="课程名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入课程名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="授课教师" prop="teacherId">
              <el-select v-model="formData.teacherId" placeholder="请选择教师" filterable style="width: 100%;">
                <el-option v-for="teacher in teachers" :key="teacher.id" :label="teacher.name" :value="teacher.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属院系" prop="department">
              <el-select v-model="formData.department" placeholder="请选择院系" style="width: 100%;">
                <el-option label="计算机学院" value="计算机学院" />
                <el-option label="电子学院" value="电子学院" />
                <el-option label="机械学院" value="机械学院" />
                <el-option label="管理学院" value="管理学院" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学分" prop="credit">
              <el-input-number v-model="formData.credit" :min="1" :max="10" style="width: 100%;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学时" prop="hours">
              <el-input-number v-model="formData.hours" :min="16" :max="128" :step="16" style="width: 100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="最大人数" prop="maxStudents">
              <el-input-number v-model="formData.maxStudents" :min="20" :max="200" style="width: 100%;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="当前人数" prop="currentStudents">
              <el-input-number v-model="formData.currentStudents" :min="0" :max="formData.maxStudents" style="width: 100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学期" prop="semester">
              <el-select v-model="formData.semester" placeholder="请选择学期" style="width: 100%;">
                <el-option label="2024-2025学年第一学期" value="2024-2025学年第一学期" />
                <el-option label="2023-2024学年第二学期" value="2023-2024学年第二学期" />
                <el-option label="2023-2024学年第一学期" value="2023-2024学年第一学期" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%;">
                <el-option label="未开始" value="未开始" />
                <el-option label="进行中" value="进行中" />
                <el-option label="已结束" value="已结束" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="上课时间" prop="schedule">
          <el-input v-model="formData.schedule" type="textarea" :rows="2" placeholder="请输入上课时间安排，如：周一1-2节, 周三3-4节" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="课程详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="课程编号">{{ currentCourse.courseNo }}</el-descriptions-item>
        <el-descriptions-item label="课程名称">{{ currentCourse.name }}</el-descriptions-item>
        <el-descriptions-item label="授课教师">{{ currentCourse.teacherName }}</el-descriptions-item>
        <el-descriptions-item label="所属院系">{{ currentCourse.department }}</el-descriptions-item>
        <el-descriptions-item label="学分">
          <el-tag type="primary">{{ currentCourse.credit }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="学时">{{ currentCourse.hours }}</el-descriptions-item>
        <el-descriptions-item label="最大人数">{{ currentCourse.maxStudents }}</el-descriptions-item>
        <el-descriptions-item label="当前人数">
          <span :style="{ color: currentCourse.currentStudents >= currentCourse.maxStudents ? '#F56C6C' : '#67C23A' }">
            {{ currentCourse.currentStudents }}
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="学期">{{ currentCourse.semester }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentCourse.status)" effect="dark">
            {{ currentCourse.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="上课时间" :span="2">{{ currentCourse.schedule }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useCourseStore, useTeacherStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Course, FormInstance, FormRules } from 'element-plus'

const courseStore = useCourseStore()
const teacherStore = useTeacherStore()

const teachers = computed(() => teacherStore.teachers)

const dialogVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const searchForm = reactive({
  courseNo: '',
  name: '',
  department: '',
  semester: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const formData = reactive<Partial<Course>>({
  courseNo: '',
  name: '',
  teacherId: '',
  teacherName: '',
  department: '',
  credit: 3,
  hours: 48,
  maxStudents: 60,
  currentStudents: 0,
  semester: '',
  status: '未开始',
  schedule: ''
})

const currentCourse = reactive<Partial<Course>>({})

const formRules: FormRules = {
  courseNo: [{ required: true, message: '请输入课程编号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入课程名称', trigger: 'blur' }],
  teacherId: [{ required: true, message: '请选择教师', trigger: 'change' }],
  department: [{ required: true, message: '请选择院系', trigger: 'change' }],
  semester: [{ required: true, message: '请选择学期', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

const filteredData = computed(() => {
  let data = [...courseStore.courses]
  
  if (searchForm.courseNo) {
    data = data.filter(item => item.courseNo.includes(searchForm.courseNo))
  }
  if (searchForm.name) {
    data = data.filter(item => item.name.includes(searchForm.name))
  }
  if (searchForm.department) {
    data = data.filter(item => item.department === searchForm.department)
  }
  if (searchForm.semester) {
    data = data.filter(item => item.semester === searchForm.semester)
  }
  if (searchForm.status) {
    data = data.filter(item => item.status === searchForm.status)
  }
  
  pagination.total = data.length
  return data
})

const tableData = computed(() => {
  const start = (pagination.currentPage - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const getStatusType = (status?: string) => {
  const map: Record<string, string> = {
    '未开始': 'info',
    '进行中': 'success',
    '已结束': 'warning'
  }
  return map[status || ''] || 'info'
}

const getProgressColor = (row: Course) => {
  const percent = (row.currentStudents / row.maxStudents) * 100
  if (percent >= 90) return '#F56C6C'
  if (percent >= 70) return '#E6A23C'
  return '#67C23A'
}

const handleSearch = () => {
  pagination.currentPage = 1
}

const handleReset = () => {
  searchForm.courseNo = ''
  searchForm.name = ''
  searchForm.department = ''
  searchForm.semester = ''
  searchForm.status = ''
  pagination.currentPage = 1
}

const handleAdd = () => {
  isEdit.value = false
  Object.assign(formData, {
    courseNo: '',
    name: '',
    teacherId: '',
    teacherName: '',
    department: '',
    credit: 3,
    hours: 48,
    maxStudents: 60,
    currentStudents: 0,
    semester: '',
    status: '未开始',
    schedule: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: Course) => {
  isEdit.value = true
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleView = (row: Course) => {
  Object.assign(currentCourse, row)
  detailVisible.value = true
}

const handleDelete = (row: Course) => {
  ElMessageBox.confirm(`确定要删除课程"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const success = courseStore.deleteCourse(row.id)
    if (success) {
      ElMessage.success('删除成功')
    }
  }).catch(() => {})
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      const teacher = teachers.value.find(t => t.id === formData.teacherId)
      formData.teacherName = teacher?.name || ''
      
      if (isEdit.value) {
        courseStore.updateCourse(formData.id!, formData)
        ElMessage.success('编辑成功')
      } else {
        courseStore.addCourse(formData as Omit<Course, 'id'>)
        ElMessage.success('新增成功')
      }
      dialogVisible.value = false
    }
  })
}

const handleImport = () => {
  ElMessage.info('导入功能开发中')
}

const handleExport = () => {
  ElMessage.info('导出功能开发中')
}

onMounted(() => {
  pagination.total = courseStore.courses.length
})
</script>

<style scoped lang="scss">
.course-manage {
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
  
  .course-name {
    font-weight: 500;
    color: #409EFF;
  }
  
  .progress-text {
    font-size: 12px;
    color: #909399;
    text-align: center;
    margin-top: 4px;
  }
}
</style>
