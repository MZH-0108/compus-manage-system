<template>
  <div class="score-manage">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>成绩管理</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAddScore">
              <el-icon><Plus /></el-icon>
              录入成绩
            </el-button>
            <el-button type="success" @click="handleImport">
              <el-icon><Upload /></el-icon>
              导入成绩
            </el-button>
            <el-button type="warning" @click="handleExport">
              <el-icon><Download /></el-icon>
              导出成绩
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="学期">
          <el-select v-model="searchForm.semester" placeholder="请选择学期" clearable style="width: 200px">
            <el-option label="2024-2025学年第一学期" value="2024-2025学年第一学期" />
            <el-option label="2023-2024学年第二学期" value="2023-2024学年第二学期" />
            <el-option label="2023-2024学年第一学期" value="2023-2024学年第一学期" />
          </el-select>
        </el-form-item>
        <el-form-item label="院系">
          <el-select v-model="searchForm.department" placeholder="请选择院系" clearable style="width: 150px">
            <el-option label="计算机学院" value="计算机学院" />
            <el-option label="电子学院" value="电子学院" />
            <el-option label="机械学院" value="机械学院" />
          </el-select>
        </el-form-item>
        <el-form-item label="课程">
          <el-select v-model="searchForm.courseId" placeholder="请选择课程" clearable style="width: 150px">
            <el-option v-for="course in courses" :key="course.id" :label="course.name" :value="course.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="学生">
          <el-input v-model="searchForm.studentName" placeholder="请输入学生姓名/学号" clearable />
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

      <el-table :data="tableData" stripe style="width: 100%" :summary-method="getSummary" show-summary>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="studentNo" label="学号" width="120" />
        <el-table-column prop="studentName" label="姓名" width="100" />
        <el-table-column prop="className" label="班级" width="120" />
        <el-table-column prop="courseName" label="课程" width="150" />
        <el-table-column prop="teacherName" label="授课教师" width="100" />
        <el-table-column prop="usualScore" label="平时成绩" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getScoreType(row.usualScore)" size="small">
              {{ row.usualScore }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="examScore" label="考试成绩" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getScoreType(row.examScore)" size="small">
              {{ row.examScore }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalScore" label="总成绩" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getScoreType(row.totalScore)" size="small" effect="dark">
              {{ row.totalScore }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="grade" label="绩点" width="80" align="center">
          <template #default="{ row }">
            <span :class="row.grade >= 3.0 ? 'good-grade' : ''">{{ row.grade }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '及格' ? 'success' : 'danger'" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="warning" link size="small" @click="handleView(row)">
              详情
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

    <el-dialog v-model="scoreDialogVisible" :title="isEdit ? '编辑成绩' : '录入成绩'" width="600px">
      <el-form ref="scoreFormRef" :model="scoreForm" :rules="scoreRules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学期" prop="semester">
              <el-select v-model="scoreForm.semester" placeholder="请选择学期" style="width: 100%;">
                <el-option label="2024-2025学年第一学期" value="2024-2025学年第一学期" />
                <el-option label="2023-2024学年第二学期" value="2023-2024学年第二学期" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="课程" prop="courseId">
              <el-select v-model="scoreForm.courseId" placeholder="请选择课程" style="width: 100%;">
                <el-option v-for="course in courses" :key="course.id" :label="course.name" :value="course.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学生" prop="studentId">
              <el-select v-model="scoreForm.studentId" placeholder="请选择学生" filterable style="width: 100%;">
                <el-option v-for="student in students" :key="student.id" :label="`${student.name} (${student.studentNo})`" :value="student.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="平时成绩" prop="usualScore">
              <el-input-number v-model="scoreForm.usualScore" :min="0" :max="100" :precision="1" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="考试成绩" prop="examScore">
              <el-input-number v-model="scoreForm.examScore" :min="0" :max="100" :precision="1" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="平时占比" prop="usualRatio">
              <el-slider v-model="scoreForm.usualRatio" :min="0" :max="100" show-input>
                <template #default="{ value }">
                  <span>{{ value }}%</span>
                </template>
              </el-slider>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注">
          <el-input v-model="scoreForm.remark" type="textarea" :rows="2" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="scoreDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveScore">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="成绩详情" width="500px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="学期">{{ currentScore.semester }}</el-descriptions-item>
        <el-descriptions-item label="课程">{{ currentScore.courseName }}</el-descriptions-item>
        <el-descriptions-item label="授课教师">{{ currentScore.teacherName }}</el-descriptions-item>
        <el-descriptions-item label="学生">{{ currentScore.studentName }} ({{ currentScore.studentNo }})</el-descriptions-item>
        <el-descriptions-item label="班级">{{ currentScore.className }}</el-descriptions-item>
        <el-descriptions-item label="平时成绩">
          <el-tag :type="getScoreType(currentScore.usualScore)" size="small">
            {{ currentScore.usualScore }}分 (占比{{ currentScore.usualRatio }}%)
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="考试成绩">
          <el-tag :type="getScoreType(currentScore.examScore)" size="small">
            {{ currentScore.examScore }}分 (占比{{ 100 - currentScore.usualRatio }}%)
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="总成绩">
          <el-tag :type="getScoreType(currentScore.totalScore)" size="small" effect="dark">
            {{ currentScore.totalScore }}分
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="绩点">
          <span :class="currentScore.grade >= 3.0 ? 'good-grade' : ''">{{ currentScore.grade }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentScore.status === '及格' ? 'success' : 'danger'" size="small" effect="dark">
            {{ currentScore.status }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useStudentStore, useCourseStore } from '@/store'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const studentStore = useStudentStore()
const courseStore = useCourseStore()

const courses = computed(() => courseStore.courses)
const students = computed(() => studentStore.students)

const scoreDialogVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const scoreFormRef = ref<FormInstance>()

const searchForm = reactive({
  semester: '',
  department: '',
  courseId: '',
  studentName: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const scoreForm = reactive({
  semester: '',
  courseId: '',
  studentId: '',
  usualScore: 0,
  examScore: 0,
  usualRatio: 30,
  remark: ''
})

const currentScore = reactive({
  semester: '',
  courseName: '',
  teacherName: '',
  studentName: '',
  studentNo: '',
  className: '',
  usualScore: 0,
  examScore: 0,
  totalScore: 0,
  usualRatio: 30,
  grade: 0,
  status: ''
})

const scoreRules: FormRules = {
  semester: [{ required: true, message: '请选择学期', trigger: 'change' }],
  courseId: [{ required: true, message: '请选择课程', trigger: 'change' }],
  studentId: [{ required: true, message: '请选择学生', trigger: 'change' }]
}

const mockScoreData = [
  { id: '1', studentNo: '2021001', studentName: '张三', className: '计算机1班', courseName: '数据结构', teacherName: '陈教授', usualScore: 85, examScore: 92, usualRatio: 30, totalScore: 90, grade: 4.0, status: '及格' },
  { id: '2', studentNo: '2021002', studentName: '李四', className: '计算机1班', courseName: '数据结构', teacherName: '陈教授', usualScore: 78, examScore: 82, usualRatio: 30, totalScore: 81, grade: 3.0, status: '及格' },
  { id: '3', studentNo: '2021003', studentName: '王五', className: '计算机2班', courseName: '数据结构', teacherName: '陈教授', usualScore: 92, examScore: 95, usualRatio: 30, totalScore: 94, grade: 4.0, status: '及格' },
  { id: '4', studentNo: '2020001', studentName: '赵六', className: '电子工程1班', courseName: '电路原理', teacherName: '张教授', usualScore: 65, examScore: 58, usualRatio: 30, totalScore: 60, grade: 1.0, status: '及格' },
  { id: '5', studentNo: '2021001', studentName: '张三', className: '计算机1班', courseName: '算法设计与分析', teacherName: '李副教授', usualScore: 88, examScore: 85, usualRatio: 30, totalScore: 86, grade: 3.5, status: '及格' },
  { id: '6', studentNo: '2021002', studentName: '李四', className: '计算机1班', courseName: '算法设计与分析', teacherName: '李副教授', usualScore: 55, examScore: 48, usualRatio: 30, totalScore: 50, grade: 0, status: '不及格' },
]

const tableData = computed(() => {
  let data = [...mockScoreData]
  
  if (searchForm.semester) {
    data = data.filter(item => item.studentNo.includes(searchForm.semester))
  }
  if (searchForm.courseId) {
    data = data.filter(item => item.courseName.includes(searchForm.courseId))
  }
  if (searchForm.studentName) {
    data = data.filter(item => 
      item.studentName.includes(searchForm.studentName) || 
      item.studentNo.includes(searchForm.studentName)
    )
  }
  
  pagination.total = data.length
  return data
})

const getScoreType = (score: number) => {
  if (score >= 90) return 'success'
  if (score >= 60) return 'primary'
  return 'danger'
}

const getSummary = (param: { columns: any[], data: any[] }) => {
  const { columns, data } = param
  const sums: any[] = []
  
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '平均成绩'
      return
    }
    
    const usualScores = data.map(item => item.usualScore)
    const examScores = data.map(item => item.examScore)
    const totalScores = data.map(item => item.totalScore)
    const grades = data.map(item => item.grade)
    
    const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length
    
    if (column.property === 'usualScore') {
      sums[index] = avg(usualScores).toFixed(1)
    } else if (column.property === 'examScore') {
      sums[index] = avg(examScores).toFixed(1)
    } else if (column.property === 'totalScore') {
      sums[index] = avg(totalScores).toFixed(1)
    } else if (column.property === 'grade') {
      sums[index] = avg(grades).toFixed(2)
    } else {
      sums[index] = ''
    }
  })
  
  return sums
}

const handleSearch = () => {
  pagination.currentPage = 1
}

const handleReset = () => {
  searchForm.semester = ''
  searchForm.department = ''
  searchForm.courseId = ''
  searchForm.studentName = ''
  pagination.currentPage = 1
}

const handleAddScore = () => {
  isEdit.value = false
  Object.assign(scoreForm, {
    semester: '',
    courseId: '',
    studentId: '',
    usualScore: 0,
    examScore: 0,
    usualRatio: 30,
    remark: ''
  })
  scoreDialogVisible.value = true
}

const handleEdit = (row: any) => {
  isEdit.value = true
  Object.assign(scoreForm, {
    semester: row.semester,
    courseId: row.courseName,
    studentId: row.studentName,
    usualScore: row.usualScore,
    examScore: row.examScore,
    usualRatio: row.usualRatio,
    remark: ''
  })
  scoreDialogVisible.value = true
}

const handleView = (row: any) => {
  Object.assign(currentScore, row)
  detailVisible.value = true
}

const handleSaveScore = () => {
  ElMessage.success('成绩保存成功')
  scoreDialogVisible.value = false
}

const handleImport = () => {
  ElMessage.info('导入功能开发中')
}

const handleExport = () => {
  ElMessage.info('导出功能开发中')
}

onMounted(() => {
  pagination.total = mockScoreData.length
})
</script>

<style scoped lang="scss">
.score-manage {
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
  
  .good-grade {
    color: #67C23A;
    font-weight: bold;
  }
}
</style>
