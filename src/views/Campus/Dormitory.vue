<template>
  <div class="dormitory-manage">
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <el-icon :size="24" color="#fff"><OfficeBuilding /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">12</div>
              <div class="stat-label">宿舍楼</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
              <el-icon :size="24" color="#fff"><HomeFilled /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">480</div>
              <div class="stat-label">宿舍房间</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
              <el-icon :size="24" color="#fff"><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">1820</div>
              <div class="stat-label">入住学生</div>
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
              <div class="stat-label">空床位</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>宿舍楼管理</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleAddBuilding">
              <el-icon><Plus /></el-icon>
              新增楼栋
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="楼栋">
          <el-select v-model="searchForm.building" placeholder="请选择楼栋" clearable style="width: 150px">
            <el-option v-for="building in buildings" :key="building.id" :label="building.name" :value="building.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="楼层">
          <el-select v-model="searchForm.floor" placeholder="请选择楼层" clearable style="width: 120px">
            <el-option v-for="i in 6" :key="i" :label="`第${i}层`" :value="i" />
          </el-select>
        </el-form-item>
        <el-form-item label="房间状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="已满" value="已满" />
            <el-option label="有空位" value="有空位" />
            <el-option label="空房间" value="空房间" />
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

      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane label="楼栋视图" name="building">
          <div class="building-view">
            <div 
              v-for="building in buildings" 
              :key="building.id" 
              class="building-card"
              :class="{ active: selectedBuilding?.id === building.id }"
              @click="selectBuilding(building)"
            >
              <div class="building-header">
                <span class="building-name">{{ building.name }}</span>
                <el-tag :type="building.type === '男生宿舍' ? 'primary' : 'danger'" size="small" effect="dark">
                  {{ building.type }}
                </el-tag>
              </div>
              <div class="building-body">
                <div class="building-info">
                  <span>楼层：{{ building.floors }}层</span>
                  <span>房间数：{{ building.rooms }}间</span>
                </div>
                <div class="building-progress">
                  <span>入住率</span>
                  <el-progress 
                    :percentage="Math.round((building.occupiedBeds / building.totalBeds) * 100)" 
                    :stroke-width="10"
                    :text-inside="true"
                  />
                  <span class="bed-info">{{ building.occupiedBeds }}/{{ building.totalBeds }} 床位</span>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="房间列表" name="room">
          <el-table :data="roomList" stripe style="width: 100%">
            <el-table-column prop="roomNo" label="房间号" width="100" align="center">
              <template #default="{ row }">
                <el-tag type="primary" size="large">{{ row.roomNo }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="building" label="楼栋" width="100" />
            <el-table-column prop="floor" label="楼层" width="80" align="center" />
            <el-table-column prop="type" label="房型" width="80" align="center">
              <template #default="{ row }">
                <el-tag size="small">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="床位情况" min-width="200">
              <template #default="{ row }">
                <div class="beds-container">
                  <div 
                    v-for="(bed, idx) in row.beds" 
                    :key="idx" 
                    class="bed-item"
                    :class="{ occupied: bed.occupied }"
                    @click="viewBedInfo(bed)"
                  >
                    <el-icon><UserFilled /></el-icon>
                    <span v-if="bed.occupied">{{ bed.studentName }}</span>
                    <span v-else>空床位</span>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)" size="small" effect="dark">
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleViewRoom(row)">
                  详情
                </el-button>
                <el-button type="warning" link size="small" @click="handleAssignBed(row)">
                  分配
                </el-button>
                <el-button type="primary" link size="small" @click="handleEditRoom(row)">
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
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <el-dialog v-model="roomDetailVisible" title="房间详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="房间号">{{ currentRoom.roomNo }}</el-descriptions-item>
        <el-descriptions-item label="楼栋">{{ currentRoom.building }}</el-descriptions-item>
        <el-descriptions-item label="楼层">{{ currentRoom.floor }}</el-descriptions-item>
        <el-descriptions-item label="房型">{{ currentRoom.type }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentRoom.status)" effect="dark">
            {{ currentRoom.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="设施">
          <el-tag v-for="f in currentRoom.facilities" :key="f" size="small" type="info" effect="plain" style="margin-right: 4px;">
            {{ f }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>
      
      <el-divider content-position="left">入住学生</el-divider>
      
      <el-table :data="currentRoom.beds.filter(b => b.occupied)" stripe>
        <el-table-column prop="bedNo" label="床位号" width="80" align="center" />
        <el-table-column prop="studentName" label="学生姓名" width="100" />
        <el-table-column prop="studentNo" label="学号" width="120" />
        <el-table-column prop="department" label="院系" />
        <el-table-column prop="checkInDate" label="入住日期" width="120" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'

const activeTab = ref('building')
const roomDetailVisible = ref(false)

const searchForm = reactive({
  building: '',
  floor: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const buildings = [
  { id: '1', name: '1栋', type: '男生宿舍', floors: 6, rooms: 40, totalBeds: 160, occupiedBeds: 152 },
  { id: '2', name: '2栋', type: '男生宿舍', floors: 6, rooms: 40, totalBeds: 160, occupiedBeds: 148 },
  { id: '3', name: '3栋', type: '女生宿舍', floors: 6, rooms: 40, totalBeds: 160, occupiedBeds: 155 },
  { id: '4', name: '4栋', type: '女生宿舍', floors: 6, rooms: 40, totalBeds: 160, occupiedBeds: 145 },
  { id: '5', name: '5栋', type: '男生宿舍', floors: 6, rooms: 40, totalBeds: 160, occupiedBeds: 120 },
  { id: '6', name: '6栋', type: '女生宿舍', floors: 6, rooms: 40, totalBeds: 160, occupiedBeds: 130 },
]

const selectedBuilding = ref<any>(null)

const mockRooms = [
  { id: '1', roomNo: '1-101', building: '1栋', floor: '1层', type: '四人间', beds: [
    { bedNo: 1, occupied: true, studentName: '张三', studentNo: '2021001', department: '计算机学院', checkInDate: '2021-09-01' },
    { bedNo: 2, occupied: true, studentName: '李四', studentNo: '2021002', department: '计算机学院', checkInDate: '2021-09-01' },
    { bedNo: 3, occupied: false, studentName: '', studentNo: '', department: '', checkInDate: '' },
    { bedNo: 4, occupied: false, studentName: '', studentNo: '', department: '', checkInDate: '' },
  ], status: '有空位', facilities: ['空调', '热水器', '衣柜', '书桌'] },
  { id: '2', roomNo: '1-102', building: '1栋', floor: '1层', type: '四人间', beds: [
    { bedNo: 1, occupied: true, studentName: '王五', studentNo: '2021003', department: '计算机学院', checkInDate: '2021-09-01' },
    { bedNo: 2, occupied: true, studentName: '赵六', studentNo: '2020001', department: '电子学院', checkInDate: '2020-09-01' },
    { bedNo: 3, occupied: true, studentName: '孙七', studentNo: '2019001', department: '机械学院', checkInDate: '2019-09-01' },
    { bedNo: 4, occupied: true, studentName: '周八', studentNo: '2021004', department: '计算机学院', checkInDate: '2021-09-01' },
  ], status: '已满', facilities: ['空调', '热水器', '衣柜', '书桌'] },
  { id: '3', roomNo: '1-201', building: '1栋', floor: '2层', type: '四人间', beds: [
    { bedNo: 1, occupied: false, studentName: '', studentNo: '', department: '', checkInDate: '' },
    { bedNo: 2, occupied: false, studentName: '', studentNo: '', department: '', checkInDate: '' },
    { bedNo: 3, occupied: false, studentName: '', studentNo: '', department: '', checkInDate: '' },
    { bedNo: 4, occupied: false, studentName: '', studentNo: '', department: '', checkInDate: '' },
  ], status: '空房间', facilities: ['空调', '热水器', '衣柜', '书桌'] },
]

const roomList = computed(() => mockRooms)

const currentRoom = reactive({
  roomNo: '',
  building: '',
  floor: '',
  type: '',
  status: '',
  facilities: [] as string[],
  beds: [] as any[]
})

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    '已满': 'success',
    '有空位': 'warning',
    '空房间': 'info'
  }
  return map[status] || 'info'
}

const handleSearch = () => {
  ElMessage.success('查询成功')
}

const handleReset = () => {
  searchForm.building = ''
  searchForm.floor = ''
  searchForm.status = ''
}

const handleAddBuilding = () => {
  ElMessage.info('新增楼栋功能开发中')
}

const selectBuilding = (building: any) => {
  selectedBuilding.value = building
  activeTab.value = 'room'
  ElMessage.success(`已选择 ${building.name}`)
}

const viewBedInfo = (bed: any) => {
  if (bed.occupied) {
    ElMessage.info(`床位 ${bed.bedNo}：${bed.studentName}（${bed.studentNo}）`)
  } else {
    ElMessage.info(`床位 ${bed.bedNo}：空床位`)
  }
}

const handleViewRoom = (row: any) => {
  Object.assign(currentRoom, row)
  roomDetailVisible.value = true
}

const handleAssignBed = (row: any) => {
  ElMessage.info('床位分配功能开发中')
}

const handleEditRoom = (row: any) => {
  ElMessage.info('编辑房间功能开发中')
}
</script>

<style scoped lang="scss">
.dormitory-manage {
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
  
  .building-view {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    
    .building-card {
      width: calc(33.33% - 14px);
      padding: 20px;
      background-color: #f5f7fa;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
      border: 2px solid transparent;
      
      &:hover {
        background-color: #eef0f4;
      }
      
      &.active {
        border-color: #409EFF;
        background-color: #ecf5ff;
      }
      
      .building-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        
        .building-name {
          font-size: 18px;
          font-weight: bold;
          color: #303133;
        }
      }
      
      .building-body {
        .building-info {
          display: flex;
          gap: 20px;
          margin-bottom: 15px;
          font-size: 13px;
          color: #606266;
        }
        
        .building-progress {
          .bed-info {
            display: block;
            text-align: center;
            font-size: 12px;
            color: #909399;
            margin-top: 4px;
          }
        }
      }
    }
  }
  
  .beds-container {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    
    .bed-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 8px 12px;
      background-color: #f5f7fa;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s;
      font-size: 12px;
      
      &:hover {
        background-color: #eef0f4;
      }
      
      &.occupied {
        background-color: #ecf5ff;
        color: #409EFF;
      }
    }
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>
