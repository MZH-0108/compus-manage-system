<template>
  <div class="equipment-manage">
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <el-icon :size="24" color="#fff"><Box /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">1,250</div>
              <div class="stat-label">设备总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
              <el-icon :size="24" color="#fff"><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">1,080</div>
              <div class="stat-label">正常使用</div>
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
              <div class="stat-value">280</div>
              <div class="stat-label">已借出</div>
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
              <div class="stat-value">23</div>
              <div class="stat-label">待维修</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>设备管理</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAdd">
              <el-icon><Plus /></el-icon>
              新增设备
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="设备名称">
          <el-input v-model="searchForm.name" placeholder="请输入设备名称" clearable />
        </el-form-item>
        <el-form-item label="设备编号">
          <el-input v-model="searchForm.equipmentNo" placeholder="请输入设备编号" clearable />
        </el-form-item>
        <el-form-item label="设备类型">
          <el-select v-model="searchForm.type" placeholder="请选择类型" clearable style="width: 120px">
            <el-option label="计算机" value="计算机" />
            <el-option label="投影仪" value="投影仪" />
            <el-option label="实验设备" value="实验设备" />
            <el-option label="办公设备" value="办公设备" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="正常" value="正常" />
            <el-option label="维修中" value="维修中" />
            <el-option label="已借出" value="已借出" />
            <el-option label="已报废" value="已报废" />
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

      <el-table :data="equipmentList" stripe style="width: 100%">
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="equipmentNo" label="设备编号" width="120" />
        <el-table-column prop="name" label="设备名称" min-width="150">
          <template #default="{ row }">
            <div class="equipment-cell">
              <el-image 
                :src="row.image" 
                fit="cover"
                style="width: 50px; height: 50px; border-radius: 4px;"
              >
                <template #error>
                  <div class="image-slot">
                    <el-icon :size="24"><Picture /></el-icon>
                  </div>
                </template>
              </el-image>
              <span class="equipment-name">{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="info">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="model" label="型号" width="120" />
        <el-table-column prop="brand" label="品牌" width="100" />
        <el-table-column prop="purchaseDate" label="购置日期" width="120" />
        <el-table-column prop="location" label="存放位置" width="120" show-overflow-tooltip />
        <el-table-column prop="manager" label="管理人" width="100" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">
              详情
            </el-button>
            <el-button type="success" link size="small" v-if="row.status === '正常'" @click="handleLend(row)">
              借出
            </el-button>
            <el-button type="warning" link size="small" v-if="row.status === '已借出'" @click="handleReturn(row)">
              归还
            </el-button>
            <el-button type="primary" link size="small" @click="handleEdit(row)">
              编辑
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

    <el-dialog v-model="detailVisible" title="设备详情" width="600px">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-image 
            :src="currentEquipment.image" 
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
          <h3 style="margin: 0 0 15px; font-size: 20px;">{{ currentEquipment.name }}</h3>
          <el-descriptions :column="1" border size="small">
            <el-descriptions-item label="设备编号">{{ currentEquipment.equipmentNo }}</el-descriptions-item>
            <el-descriptions-item label="设备类型">{{ currentEquipment.type }}</el-descriptions-item>
            <el-descriptions-item label="品牌型号">{{ currentEquipment.brand }} {{ currentEquipment.model }}</el-descriptions-item>
            <el-descriptions-item label="购置日期">{{ currentEquipment.purchaseDate }}</el-descriptions-item>
            <el-descriptions-item label="存放位置">{{ currentEquipment.location }}</el-descriptions-item>
            <el-descriptions-item label="管理人">{{ currentEquipment.manager }}</el-descriptions-item>
            <el-descriptions-item label="状态">
              <el-tag :type="getStatusType(currentEquipment.status)" effect="dark">
                {{ currentEquipment.status }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </el-col>
      </el-row>
      <el-divider />
      <div>
        <h4 style="margin: 0 0 10px;">设备描述</h4>
        <p style="color: #606266; line-height: 1.8;">{{ currentEquipment.description }}</p>
      </div>
    </el-dialog>

    <el-dialog v-model="lendVisible" title="设备借出" width="400px">
      <el-form ref="lendFormRef" :model="lendForm" :rules="lendRules" label-width="80px">
        <el-form-item label="设备名称">
          <el-input :value="currentLendEquipment.name" disabled />
        </el-form-item>
        <el-form-item label="借用人" prop="borrower">
          <el-input v-model="lendForm.borrower" placeholder="请输入借用人姓名" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="lendForm.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="借出用途" prop="purpose">
          <el-input v-model="lendForm.purpose" type="textarea" :rows="2" placeholder="请输入借出用途" />
        </el-form-item>
        <el-form-item label="预计归还" prop="dueDate">
          <el-date-picker
            v-model="lendForm.dueDate"
            type="date"
            placeholder="选择预计归还日期"
            value-format="YYYY-MM-DD"
            style="width: 100%;"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="lendVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmLend">确认借出</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const detailVisible = ref(false)
const lendVisible = ref(false)
const lendFormRef = ref<FormInstance>()

const searchForm = reactive({
  name: '',
  equipmentNo: '',
  type: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const lendForm = reactive({
  borrower: '',
  phone: '',
  purpose: '',
  dueDate: ''
})

const lendRules: FormRules = {
  borrower: [{ required: true, message: '请输入借用人姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  purpose: [{ required: true, message: '请输入借出用途', trigger: 'blur' }],
  dueDate: [{ required: true, message: '请选择预计归还日期', trigger: 'change' }]
}

const mockEquipmentList = [
  { id: '1', equipmentNo: 'EQ-2024-001', name: '台式计算机', type: '计算机', model: 'OptiPlex 7080', brand: '戴尔', purchaseDate: '2022-05-10', location: '计算机实验室A301', manager: '王老师', status: '正常', description: '高性能台式计算机，用于学生实验教学。', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=desktop%20computer%20device&image_size=square' },
  { id: '2', equipmentNo: 'EQ-2024-002', name: '投影仪', type: '投影仪', model: 'CB-X50', brand: '爱普生', purchaseDate: '2023-03-15', location: '教学楼A202', manager: '李老师', status: '已借出', description: '高清投影仪，用于多媒体教室教学。', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=projector%20device&image_size=square' },
  { id: '3', equipmentNo: 'EQ-2024-003', name: '示波器', type: '实验设备', model: 'DS1054Z', brand: '普源', purchaseDate: '2021-11-20', location: '电子实验室C201', manager: '张老师', status: '正常', description: '数字示波器，用于电子电路实验。', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=oscilloscope%20device&image_size=square' },
  { id: '4', equipmentNo: 'EQ-2024-004', name: '笔记本电脑', type: '计算机', model: 'ThinkPad X1', brand: '联想', purchaseDate: '2023-08-05', location: '行政楼402', manager: '赵老师', status: '维修中', description: '商务笔记本电脑，用于移动办公。', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=laptop%20computer%20device&image_size=square' },
  { id: '5', equipmentNo: 'EQ-2024-005', name: '打印机', type: '办公设备', model: 'MF4710', brand: '佳能', purchaseDate: '2022-09-12', location: '教学楼A101', manager: '刘老师', status: '正常', description: '黑白激光打印机，用于办公打印。', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=printer%20device&image_size=square' },
]

const equipmentList = computed(() => mockEquipmentList)

const currentEquipment = reactive({
  id: '',
  equipmentNo: '',
  name: '',
  type: '',
  model: '',
  brand: '',
  purchaseDate: '',
  location: '',
  manager: '',
  status: '',
  description: '',
  image: ''
})

const currentLendEquipment = ref<any>(null)

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    '正常': 'success',
    '维修中': 'warning',
    '已借出': 'primary',
    '已报废': 'danger'
  }
  return map[status] || 'info'
}

const handleSearch = () => {
  ElMessage.success('查询成功')
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.equipmentNo = ''
  searchForm.type = ''
  searchForm.status = ''
}

const handleAdd = () => {
  ElMessage.info('新增设备功能开发中')
}

const handleView = (row: any) => {
  Object.assign(currentEquipment, row)
  detailVisible.value = true
}

const handleEdit = (row: any) => {
  ElMessage.info('编辑设备功能开发中')
}

const handleLend = (row: any) => {
  currentLendEquipment.value = row
  Object.assign(lendForm, {
    borrower: '',
    phone: '',
    purpose: '',
    dueDate: ''
  })
  lendVisible.value = true
}

const handleReturn = (row: any) => {
  ElMessageBox.confirm(`确定要归还设备"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    row.status = '正常'
    ElMessage.success('归还成功')
  }).catch(() => {})
}

const handleConfirmLend = async () => {
  if (!lendFormRef.value) return
  
  await lendFormRef.value.validate((valid) => {
    if (valid && currentLendEquipment.value) {
      currentLendEquipment.value.status = '已借出'
      ElMessage.success('借出成功')
      lendVisible.value = false
    }
  })
}
</script>

<style scoped lang="scss">
.equipment-manage {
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
  
  .equipment-cell {
    display: flex;
    align-items: center;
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
    
    .equipment-name {
      font-weight: 500;
      color: #409EFF;
    }
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>
