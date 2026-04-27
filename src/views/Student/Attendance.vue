<template>
  <div class="attendance-manage">
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: #67C23A;">
              <el-icon :size="24" color="#fff"><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.normal }}</div>
              <div class="stat-label">正常出勤</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: #E6A23C;">
              <el-icon :size="24" color="#fff"><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.late }}</div>
              <div class="stat-label">迟到</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: #F56C6C;">
              <el-icon :size="24" color="#fff"><CircleClose /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.absent }}</div>
              <div class="stat-label">缺勤</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: #909399;">
              <el-icon :size="24" color="#fff"><ChatDotRound /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.leave }}</div>
              <div class="stat-label">请假</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>考勤记录</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAddRecord">
              <el-icon><Plus /></el-icon>
              新增考勤
            </el-button>
            <el-button type="success" @click="handleExport">
              <el-icon><Download /></el-icon>
              导出报表
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="日期">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="院系">
          <el-select v-model="searchForm.department" placeholder="请选择院系" clearable style="width: 150px">
            <el-option label="计算机学院" value="计算机学院" />
            <el-option label="电子学院" value="电子学院" />
            <el-option label="机械学院" value="机械学院" />
          </el-select>
        </el-form-item>
        <el-form-item label="班级">
          <el-select v-model="searchForm.className" placeholder="请选择班级" clearable style="width: 150px">
            <el-option label="计算机1班" value="计算机1班" />
            <el-option label="计算机2班" value="计算机2班" />
            <el-option label="电子工程1班" value="电子工程1班" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="正常出勤" value="正常出勤" />
            <el-option label="迟到" value="迟到" />
            <el-option label="缺勤" value="缺勤" />
            <el-option label="请假" value="请假" />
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
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="date" label="日期" width="120" />
        <el-table-column prop="studentNo" label="学号" width="120" />
        <el-table-column prop="studentName" label="姓名" width="100" />
        <el-table-column prop="className" label="班级" width="120" />
        <el-table-column prop="department" label="院系" width="120" />
        <el-table-column prop="courseName" label="课程" width="150" />
        <el-table-column prop="section" label="节次" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.section }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="signInTime" label="签到时间" width="160" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" width="150" show-overflow-tooltip />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑考勤' : '新增考勤'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="日期" prop="date">
          <el-date-picker
            v-model="formData.date"
            type="date"
            placeholder="选择日期"
            value-format="YYYY-MM-DD"
            style="width: 100%;"
          />
        </el-form-item>
        <el-form-item label="学生" prop="studentId">
          <el-select v-model="formData.studentId" placeholder="请选择学生" filterable style="width: 100%;">
            <el-option v-for="student in students" :key="student.id" :label="`${student.name} (${student.studentNo})`" :value="student.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="课程" prop="courseId">
          <el-select v-model="formData.courseId" placeholder="请选择课程" style="width: 100%;">
            <el-option v-for="course in courses" :key="course.id" :label="course.name" :value="course.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="节次" prop="section">
          <el-select v-model="formData.section" placeholder="请选择节次" style="width: 100%;">
            <el-option label="第1-2节" value="第1-2节" />
            <el-option label="第3-4节" value="第3-4节" />
            <el-option label="第5-6节" value="第5-6节" />
            <el-option label="第7-8节" value="第7-8节" />
            <el-option label="第9-10节" value="第9-10节" />
          </el-select>
        </el-form-item>
        <el-form-item label="签到时间" prop="signInTime">
          <el-time-picker
            v-model="formData.signInTime"
            placeholder="选择时间"
            value-format="HH:mm:ss"
            style="width: 100%;"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="正常出勤">正常出勤</el-radio>
            <el-radio label="迟到">迟到</el-radio>
            <el-radio label="缺勤">缺勤</el-radio>
            <el-radio label="请假">请假</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useStudentStore, useCourseStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import dayjs from 'dayjs'

const studentStore = useStudentStore()
const courseStore = useCourseStore()

const students = computed(() => studentStore.students)
const courses = computed(() => courseStore.courses)

const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const stats = reactive({
  normal: 1256,
  late: 85,
  absent: 23,
  leave: 42
})

const searchForm = reactive({
  dateRange: [] as string[],
  department: '',
  className: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const formData = reactive({
  date: '',
  studentId: '',
  courseId: '',
  section: '',
  signInTime: '',
  status: '正常出勤',
  remark: ''
})

const formRules: FormRules = {
  date: [{ required: true, message: '请选择日期', trigger: 'change' }],
  studentId: [{ required: true, message: '请选择学生', trigger: 'change' }],
  courseId: [{ required: true, message: '请选择课程', trigger: 'change' }],
  section: [{ required: true, message: '请选择节次', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

const mockAttendanceData = [
  { id: '1', date: '2024-08-26', studentNo: '2021001', studentName: '张三', className: '计算机1班', department: '计算机学院', courseName: '数据结构', section: '第1-2节', signInTime: '08:05:30', status: '正常出勤', remark: '' },
  { id: '2', date: '2024-08-26', studentNo: '2021002', studentName: '李四', className: '计算机1班', department: '计算机学院', courseName: '数据结构', section: '第1-2节', signInTime: '08:25:15', status: '迟到', remark: '迟到25分钟' },
  { id: '3', date: '2024-08-26', studentNo: '2021003', studentName: '王五', className: '计算机2班', department: '计算机学院', courseName: '数据结构', section: '第1-2节', signInTime: '-', status: '缺勤', remark: '未签到' },
  { id: '4', date: '2024-08-26', studentNo: '2020001', studentName: '赵六', className: '电子工程1班', department: '电子学院', courseName: '电路原理', section: '第3-4节', signInTime: '-', status: '请假', remark: '病假' },
  { id: '5', date: '2024-08-27', studentNo: '2021001', studentName: '张三', className: '计算机1班', department: '计算机学院', courseName: '算法设计与分析', section: '第5-6节', signInTime: '14:02:45', status: '正常出勤', remark: '' },
  { id: '6', date: '2024-08-27', studentNo: '2021002', studentName: '李四', className: '计算机1班', department: '计算机学院', courseName: '算法设计与分析', section: '第5-6节', signInTime: '14:10:20', status: '迟到', remark: '迟到10分钟' },
]

const tableData = computed(() => {
  let data = [...mockAttendanceData]
  
  if (searchForm.department) {
    data = data.filter(item => item.department === searchForm.department)
  }
  if (searchForm.className) {
    data = data.filter(item => item.className === searchForm.className)
  }
  if (searchForm.status) {
    data = data.filter(item => item.status === searchForm.status)
  }
  
  pagination.total = data.length
  return data
})

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    '正常出勤': 'success',
    '迟到': 'warning',
    '缺勤': 'danger',
    '请假': 'info'
  }
  return map[status] || 'info'
}

const handleSearch = () => {
  pagination.currentPage = 1
}

const handleReset = () => {
  searchForm.dateRange = []
  searchForm.department = ''
  searchForm.className = ''
  searchForm.status = ''
  pagination.currentPage = 1
}

const handleAddRecord = () => {
  isEdit.value = false
  Object.assign(formData, {
    date: dayjs().format('YYYY-MM-DD'),
    studentId: '',
    courseId: '',
    section: '',
    signInTime: '',
    status: '正常出勤',
    remark: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  isEdit.value = true
  Object.assign(formData, {
    date: row.date,
    studentId: row.studentName,
    courseId: row.courseName,
    section: row.section,
    signInTime: row.signInTime === '-' ? '' : row.signInTime,
    status: row.status,
    remark: row.remark
  })
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除这条考勤记录吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
      dialogVisible.value = false
    }
  })
}

const handleExport = () => {
  ElMessage.info('导出功能开发中')
}

onMounted(() => {
  pagination.total = mockAttendanceData.length
})
</script>

<style scoped lang="scss">
.attendance-manage {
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
        font-size: 28px;
        font-weight: bold;
        color: #333;
      }
      
      .stat-label {
        font-size: 14px;
        color: #909399;
      }
    }
  }
  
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
}
</style>
