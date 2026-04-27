<template>
  <div class="department-manage">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>院系管理</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAdd">
              <el-icon><Plus /></el-icon>
              新增院系
            </el-button>
          </div>
        </div>
      </template>

      <el-row :gutter="20" style="margin-bottom: 20px;">
        <el-col :span="6" v-for="dept in departmentStore.departments" :key="dept.id">
          <el-card shadow="hover" class="dept-card" @click="handleView(dept)">
            <div class="dept-header" :style="{ background: getDeptColor(dept.name) }">
              <el-icon :size="40" color="#fff"><OfficeBuilding /></el-icon>
            </div>
            <div class="dept-body">
              <h3 class="dept-name">{{ dept.name }}</h3>
              <div class="dept-stats">
                <div class="stat-item">
                  <span class="stat-value">{{ dept.studentCount }}</span>
                  <span class="stat-label">学生数</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <span class="stat-value">{{ dept.teacherCount }}</span>
                  <span class="stat-label">教师数</span>
                </div>
              </div>
              <div class="dept-info">
                <span>负责人：{{ dept.manager }}</span>
                <el-tag :type="dept.status === '启用' ? 'success' : 'danger'" size="small" effect="dark">
                  {{ dept.status }}
                </el-tag>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-table :data="departmentStore.departments" stripe style="width: 100%">
        <el-table-column prop="name" label="院系名称" min-width="180">
          <template #default="{ row }">
            <span class="dept-name-text">{{ row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="manager" label="负责人" width="120" />
        <el-table-column prop="description" label="院系简介" min-width="250" show-overflow-tooltip />
        <el-table-column prop="studentCount" label="学生人数" width="100" align="center">
          <template #default="{ row }">
            <el-tag type="primary" size="small">{{ row.studentCount }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="teacherCount" label="教师人数" width="100" align="center">
          <template #default="{ row }">
            <el-tag type="success" size="small">{{ row.teacherCount }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button :type="row.status === '启用' ? 'warning' : 'success'" link size="small" @click="handleToggleStatus(row)">
              {{ row.status === '启用' ? '禁用' : '启用' }}
            </el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑院系' : '新增院系'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="院系名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入院系名称" />
        </el-form-item>
        <el-form-item label="负责人" prop="manager">
          <el-input v-model="formData.manager" placeholder="请输入负责人姓名" />
        </el-form-item>
        <el-form-item label="学生人数" prop="studentCount">
          <el-input-number v-model="formData.studentCount" :min="0" :max="5000" style="width: 100%;" />
        </el-form-item>
        <el-form-item label="教师人数" prop="teacherCount">
          <el-input-number v-model="formData.teacherCount" :min="0" :max="500" style="width: 100%;" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="启用">启用</el-radio>
            <el-radio label="禁用">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="院系简介" prop="description">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="请输入院系简介" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" :title="currentDept.name" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="院系名称">{{ currentDept.name }}</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ currentDept.manager }}</el-descriptions-item>
        <el-descriptions-item label="学生人数">
          <el-tag type="primary">{{ currentDept.studentCount }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="教师人数">
          <el-tag type="success">{{ currentDept.teacherCount }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentDept.status === '启用' ? 'success' : 'danger'" effect="dark">
            {{ currentDept.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="院系简介" :span="2">{{ currentDept.description }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useDepartmentStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Department, FormInstance, FormRules } from 'element-plus'

const departmentStore = useDepartmentStore()

const dialogVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const formData = reactive<Partial<Department>>({
  name: '',
  manager: '',
  studentCount: 0,
  teacherCount: 0,
  status: '启用',
  description: ''
})

const currentDept = reactive<Partial<Department>>({})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入院系名称', trigger: 'blur' }],
  manager: [{ required: true, message: '请输入负责人', trigger: 'blur' }]
}

const getDeptColor = (name: string) => {
  const colors = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  ]
  const index = departmentStore.departments.findIndex(d => d.name === name)
  return colors[index % colors.length]
}

const handleAdd = () => {
  isEdit.value = false
  Object.assign(formData, {
    name: '',
    manager: '',
    studentCount: 0,
    teacherCount: 0,
    status: '启用',
    description: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: Department) => {
  isEdit.value = true
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleView = (row: Department) => {
  Object.assign(currentDept, row)
  detailVisible.value = true
}

const handleDelete = (row: Department) => {
  ElMessageBox.confirm(`确定要删除院系"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleToggleStatus = (row: Department) => {
  const newStatus = row.status === '启用' ? '禁用' : '启用'
  ElMessageBox.confirm(`确定要${newStatus}院系"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    row.status = newStatus
    ElMessage.success(`${newStatus}成功`)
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
</script>

<style scoped lang="scss">
.department-manage {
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
  
  .dept-card {
    cursor: pointer;
    transition: all 0.3s;
    
    &:hover {
      transform: translateY(-4px);
    }
    
    .dept-header {
      height: 80px;
      margin: -20px -20px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px 4px 0 0;
    }
    
    .dept-body {
      .dept-name {
        margin: 0 0 15px;
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }
      
      .dept-stats {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
        
        .stat-item {
          flex: 1;
          text-align: center;
          
          .stat-value {
            display: block;
            font-size: 24px;
            font-weight: bold;
            color: #409EFF;
          }
          
          .stat-label {
            font-size: 12px;
            color: #909399;
          }
        }
        
        .stat-divider {
          width: 1px;
          height: 40px;
          background-color: #ebeef5;
        }
      }
      
      .dept-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 13px;
        color: #909399;
        padding-top: 15px;
        border-top: 1px solid #ebeef5;
      }
    }
  }
  
  .dept-name-text {
    font-weight: 500;
    color: #409EFF;
  }
}
</style>
