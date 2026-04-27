<template>
  <div class="class-manage">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>班级管理</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAdd">
              <el-icon><Plus /></el-icon>
              新增班级
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="班级编号">
          <el-input v-model="searchForm.classNo" placeholder="请输入班级编号" clearable />
        </el-form-item>
        <el-form-item label="班级名称">
          <el-input v-model="searchForm.name" placeholder="请输入班级名称" clearable />
        </el-form-item>
        <el-form-item label="年级">
          <el-select v-model="searchForm.grade" placeholder="请选择年级" clearable style="width: 120px">
            <el-option label="2024级" value="2024级" />
            <el-option label="2023级" value="2023级" />
            <el-option label="2022级" value="2022级" />
            <el-option label="2021级" value="2021级" />
            <el-option label="2020级" value="2020级" />
            <el-option label="2019级" value="2019级" />
          </el-select>
        </el-form-item>
        <el-form-item label="院系">
          <el-select v-model="searchForm.department" placeholder="请选择院系" clearable style="width: 150px">
            <el-option label="计算机学院" value="计算机学院" />
            <el-option label="电子学院" value="电子学院" />
            <el-option label="机械学院" value="机械学院" />
            <el-option label="管理学院" value="管理学院" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="正常" value="正常" />
            <el-option label="已结业" value="已结业" />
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
        <el-table-column prop="classNo" label="班级编号" width="100" />
        <el-table-column prop="name" label="班级名称" min-width="120">
          <template #default="{ row }">
            <span class="class-name">{{ row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="grade" label="年级" width="100" align="center" />
        <el-table-column prop="department" label="所属院系" width="120" />
        <el-table-column prop="monitor" label="班长" width="100" />
        <el-table-column prop="counselor" label="辅导员" width="100" />
        <el-table-column label="学生人数" width="120" align="center">
          <template #default="{ row }">
            <div class="student-count">
              <el-progress 
                type="dashboard" 
                :percentage="Math.min(Math.round((row.studentCount / 60) * 100), 100)" 
                :width="60"
                :stroke-width="8"
              >
                <template #default="{ percentage }">
                  <span class="percentage-value">{{ row.studentCount }}</span>
                  <span class="percentage-label">人</span>
                </template>
              </el-progress>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '正常' ? 'success' : 'info'" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑班级' : '新增班级'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="班级编号" prop="classNo">
          <el-input v-model="formData.classNo" placeholder="请输入班级编号" />
        </el-form-item>
        <el-form-item label="班级名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入班级名称" />
        </el-form-item>
        <el-form-item label="年级" prop="grade">
          <el-select v-model="formData.grade" placeholder="请选择年级" style="width: 100%;">
            <el-option label="2024级" value="2024级" />
            <el-option label="2023级" value="2023级" />
            <el-option label="2022级" value="2022级" />
            <el-option label="2021级" value="2021级" />
            <el-option label="2020级" value="2020级" />
            <el-option label="2019级" value="2019级" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属院系" prop="department">
          <el-select v-model="formData.department" placeholder="请选择院系" style="width: 100%;">
            <el-option label="计算机学院" value="计算机学院" />
            <el-option label="电子学院" value="电子学院" />
            <el-option label="机械学院" value="机械学院" />
            <el-option label="管理学院" value="管理学院" />
          </el-select>
        </el-form-item>
        <el-form-item label="班长" prop="monitor">
          <el-input v-model="formData.monitor" placeholder="请输入班长姓名" />
        </el-form-item>
        <el-form-item label="辅导员" prop="counselor">
          <el-input v-model="formData.counselor" placeholder="请输入辅导员姓名" />
        </el-form-item>
        <el-form-item label="学生人数" prop="studentCount">
          <el-input-number v-model="formData.studentCount" :min="0" :max="100" style="width: 100%;" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="正常">正常</el-radio>
            <el-radio label="已结业">已结业</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="班级详情" width="500px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="班级编号">{{ currentClass.classNo }}</el-descriptions-item>
        <el-descriptions-item label="班级名称">{{ currentClass.name }}</el-descriptions-item>
        <el-descriptions-item label="年级">{{ currentClass.grade }}</el-descriptions-item>
        <el-descriptions-item label="所属院系">{{ currentClass.department }}</el-descriptions-item>
        <el-descriptions-item label="班长">{{ currentClass.monitor }}</el-descriptions-item>
        <el-descriptions-item label="辅导员">{{ currentClass.counselor }}</el-descriptions-item>
        <el-descriptions-item label="学生人数">{{ currentClass.studentCount }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentClass.status === '正常' ? 'success' : 'info'" effect="dark">
            {{ currentClass.status }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useDepartmentStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Class, FormInstance, FormRules } from 'element-plus'

const departmentStore = useDepartmentStore()

const dialogVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const searchForm = reactive({
  classNo: '',
  name: '',
  grade: '',
  department: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const formData = reactive<Partial<Class>>({
  classNo: '',
  name: '',
  grade: '',
  department: '',
  monitor: '',
  counselor: '',
  studentCount: 0,
  status: '正常'
})

const currentClass = reactive<Partial<Class>>({})

const formRules: FormRules = {
  classNo: [{ required: true, message: '请输入班级编号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入班级名称', trigger: 'blur' }],
  grade: [{ required: true, message: '请选择年级', trigger: 'change' }],
  department: [{ required: true, message: '请选择院系', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

const filteredData = computed(() => {
  let data = [...departmentStore.classes]
  
  if (searchForm.classNo) {
    data = data.filter(item => item.classNo.includes(searchForm.classNo))
  }
  if (searchForm.name) {
    data = data.filter(item => item.name.includes(searchForm.name))
  }
  if (searchForm.grade) {
    data = data.filter(item => item.grade === searchForm.grade)
  }
  if (searchForm.department) {
    data = data.filter(item => item.department === searchForm.department)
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

const handleSearch = () => {
  pagination.currentPage = 1
}

const handleReset = () => {
  searchForm.classNo = ''
  searchForm.name = ''
  searchForm.grade = ''
  searchForm.department = ''
  searchForm.status = ''
  pagination.currentPage = 1
}

const handleAdd = () => {
  isEdit.value = false
  Object.assign(formData, {
    classNo: '',
    name: '',
    grade: '',
    department: '',
    monitor: '',
    counselor: '',
    studentCount: 0,
    status: '正常'
  })
  dialogVisible.value = true
}

const handleEdit = (row: Class) => {
  isEdit.value = true
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleView = (row: Class) => {
  Object.assign(currentClass, row)
  detailVisible.value = true
}

const handleDelete = (row: Class) => {
  ElMessageBox.confirm(`确定要删除班级"${row.name}"吗？`, '提示', {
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

onMounted(() => {
  pagination.total = departmentStore.classes.length
})
</script>

<style scoped lang="scss">
.class-manage {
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
  
  .class-name {
    font-weight: 500;
    color: #409EFF;
  }
  
  .student-count {
    display: flex;
    justify-content: center;
    
    .percentage-value {
      display: block;
      font-size: 18px;
      font-weight: bold;
      color: #606266;
    }
    
    .percentage-label {
      font-size: 12px;
      color: #909399;
    }
  }
}
</style>
