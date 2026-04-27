<template>
  <div class="teacher-list">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>教师列表</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAdd">
              <el-icon><Plus /></el-icon>
              新增教师
            </el-button>
            <el-button type="success" plain @click="handleExport">
              <el-icon><Download /></el-icon>
              导出
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="工号">
          <el-input v-model="searchForm.teacherNo" placeholder="请输入工号" clearable />
        </el-form-item>
        <el-form-item label="姓名">
          <el-input v-model="searchForm.name" placeholder="请输入姓名" clearable />
        </el-form-item>
        <el-form-item label="院系">
          <el-select v-model="searchForm.department" placeholder="请选择院系" clearable style="width: 150px">
            <el-option label="计算机学院" value="计算机学院" />
            <el-option label="电子学院" value="电子学院" />
            <el-option label="机械学院" value="机械学院" />
            <el-option label="管理学院" value="管理学院" />
          </el-select>
        </el-form-item>
        <el-form-item label="职称">
          <el-select v-model="searchForm.title" placeholder="请选择职称" clearable style="width: 120px">
            <el-option label="教授" value="教授" />
            <el-option label="副教授" value="副教授" />
            <el-option label="讲师" value="讲师" />
            <el-option label="助教" value="助教" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="在职" value="在职" />
            <el-option label="离职" value="离职" />
            <el-option label="休假" value="休假" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>

      <el-table
        :data="tableData"
        v-loading="loading"
        stripe
        style="width: 100%"
      >
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="teacherNo" label="工号" width="100" />
        <el-table-column prop="name" label="姓名" width="100">
          <template #default="{ row }">
            <div class="name-cell">
              <el-avatar :size="36" shape="circle">
                {{ row.name.charAt(0) }}
              </el-avatar>
              <div class="info">
                <span class="name">{{ row.name }}</span>
                <span class="title">{{ row.title }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="gender" label="性别" width="70" align="center">
          <template #default="{ row }">
            <el-tag :type="row.gender === '男' ? 'primary' : 'danger'" size="small">
              {{ row.gender }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="age" label="年龄" width="70" align="center" />
        <el-table-column prop="department" label="院系" width="120" />
        <el-table-column prop="position" label="职务" width="100" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">
              查看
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
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="工号" prop="teacherNo">
              <el-input v-model="formData.teacherNo" placeholder="请输入工号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="formData.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="性别" prop="gender">
              <el-radio-group v-model="formData.gender">
                <el-radio label="男">男</el-radio>
                <el-radio label="女">女</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年龄" prop="age">
              <el-input-number v-model="formData.age" :min="22" :max="70" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="院系" prop="department">
              <el-select v-model="formData.department" placeholder="请选择院系" style="width: 100%;">
                <el-option label="计算机学院" value="计算机学院" />
                <el-option label="电子学院" value="电子学院" />
                <el-option label="机械学院" value="机械学院" />
                <el-option label="管理学院" value="管理学院" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="职称" prop="title">
              <el-select v-model="formData.title" placeholder="请选择职称" style="width: 100%;">
                <el-option label="教授" value="教授" />
                <el-option label="副教授" value="副教授" />
                <el-option label="讲师" value="讲师" />
                <el-option label="助教" value="助教" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="职务" prop="position">
              <el-input v-model="formData.position" placeholder="请输入职务" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%;">
                <el-option label="在职" value="在职" />
                <el-option label="离职" value="离职" />
                <el-option label="休假" value="休假" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="formData.phone" placeholder="请输入手机号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="formData.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="入职日期" prop="hireDate">
              <el-date-picker
                v-model="formData.hireDate"
                type="date"
                placeholder="选择入职日期"
                value-format="YYYY-MM-DD"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="地址" prop="address">
          <el-input v-model="formData.address" type="textarea" :rows="2" placeholder="请输入地址" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="viewVisible" title="教师详情" width="600px">
      <div class="teacher-detail">
        <div class="header-info">
          <el-avatar :size="80" shape="circle">
            {{ viewData.name?.charAt(0) }}
          </el-avatar>
          <div class="info">
            <h3>{{ viewData.name }}</h3>
            <p>
              <el-tag :type="statusTagType(viewData.status)" size="small" effect="dark">
                {{ viewData.status }}
              </el-tag>
              <el-tag type="primary" size="small" effect="plain">
                {{ viewData.title }}
              </el-tag>
              <span style="margin-left: 8px; color: #909399;">{{ viewData.position }}</span>
            </p>
            <p style="color: #606266; margin-top: 8px;">
              <el-icon><OfficeBuilding /></el-icon>
              {{ viewData.department }}
            </p>
          </div>
        </div>
        <el-divider />
        <el-descriptions :column="2" border>
          <el-descriptions-item label="工号">{{ viewData.teacherNo }}</el-descriptions-item>
          <el-descriptions-item label="性别">{{ viewData.gender }}</el-descriptions-item>
          <el-descriptions-item label="年龄">{{ viewData.age }}</el-descriptions-item>
          <el-descriptions-item label="入职日期">{{ viewData.hireDate }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ viewData.phone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ viewData.email }}</el-descriptions-item>
          <el-descriptions-item label="地址" :span="2">{{ viewData.address }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useTeacherStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Teacher, FormInstance, FormRules } from 'element-plus'

const teacherStore = useTeacherStore()

const loading = ref(false)
const dialogVisible = ref(false)
const submitLoading = ref(false)
const viewVisible = ref(false)
const isEdit = ref(false)

const formRef = ref<FormInstance>()

const searchForm = reactive({
  teacherNo: '',
  name: '',
  department: '',
  title: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const formData = reactive<Partial<Teacher>>({
  teacherNo: '',
  name: '',
  gender: '男',
  age: 30,
  department: '',
  title: '',
  position: '',
  phone: '',
  email: '',
  status: '在职',
  hireDate: '',
  address: ''
})

const viewData = reactive<Partial<Teacher>>({})

const formRules: FormRules = {
  teacherNo: [{ required: true, message: '请输入工号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  age: [{ required: true, message: '请输入年龄', trigger: 'blur' }],
  department: [{ required: true, message: '请选择院系', trigger: 'change' }],
  title: [{ required: true, message: '请选择职称', trigger: 'change' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  hireDate: [{ required: true, message: '请选择入职日期', trigger: 'change' }]
}

const filteredData = computed(() => {
  let data = [...teacherStore.teachers]
  
  if (searchForm.teacherNo) {
    data = data.filter(item => item.teacherNo.includes(searchForm.teacherNo))
  }
  if (searchForm.name) {
    data = data.filter(item => item.name.includes(searchForm.name))
  }
  if (searchForm.department) {
    data = data.filter(item => item.department === searchForm.department)
  }
  if (searchForm.title) {
    data = data.filter(item => item.title === searchForm.title)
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

const dialogTitle = computed(() => isEdit.value ? '编辑教师' : '新增教师')

const statusTagType = (status?: string) => {
  const map: Record<string, string> = {
    '在职': 'success',
    '离职': 'danger',
    '休假': 'warning'
  }
  return map[status || ''] || 'info'
}

const handleSearch = () => {
  pagination.currentPage = 1
}

const handleReset = () => {
  searchForm.teacherNo = ''
  searchForm.name = ''
  searchForm.department = ''
  searchForm.title = ''
  searchForm.status = ''
  pagination.currentPage = 1
}

const handleAdd = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row: Teacher) => {
  isEdit.value = true
  resetForm()
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleView = (row: Teacher) => {
  Object.assign(viewData, row)
  viewVisible.value = true
}

const handleDelete = (row: Teacher) => {
  ElMessageBox.confirm(`确定要删除教师"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const success = teacherStore.deleteTeacher(row.id)
    if (success) {
      ElMessage.success('删除成功')
    }
  }).catch(() => {})
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      submitLoading.value = true
      setTimeout(() => {
        if (isEdit.value) {
          teacherStore.updateTeacher(formData.id!, formData)
          ElMessage.success('编辑成功')
        } else {
          teacherStore.addTeacher(formData as Omit<Teacher, 'id'>)
          ElMessage.success('新增成功')
        }
        dialogVisible.value = false
        submitLoading.value = false
      }, 500)
    }
  })
}

const handleExport = () => {
  ElMessage.info('导出功能开发中')
}

const handleSizeChange = (val: number) => {
  pagination.pageSize = val
}

const handleCurrentChange = (val: number) => {
  pagination.currentPage = val
}

const resetForm = () => {
  Object.assign(formData, {
    id: '',
    teacherNo: '',
    name: '',
    gender: '男',
    age: 30,
    department: '',
    title: '',
    position: '',
    phone: '',
    email: '',
    status: '在职',
    hireDate: '',
    address: ''
  })
  formRef.value?.resetFields()
}

onMounted(() => {
  pagination.total = teacherStore.teachers.length
})
</script>

<style scoped lang="scss">
.teacher-list {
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
  
  .name-cell {
    display: flex;
    align-items: center;
    gap: 10px;
    
    .info {
      display: flex;
      flex-direction: column;
      
      .name {
        font-weight: 500;
      }
      
      .title {
        font-size: 12px;
        color: #909399;
      }
    }
  }
  
  .teacher-detail {
    .header-info {
      display: flex;
      align-items: center;
      gap: 20px;
      
      .info {
        h3 {
          margin: 0 0 10px;
          font-size: 20px;
        }
        
        p {
          margin: 0;
        }
      }
    }
  }
}
</style>
