<template>
  <div class="teacher-statistics">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>教师统计分析</span>
          <el-select v-model="filterYear" placeholder="选择学年" style="width: 200px;">
            <el-option label="2024-2025学年" value="2024-2025" />
            <el-option label="2023-2024学年" value="2023-2024" />
            <el-option label="2022-2023学年" value="2022-2023" />
          </el-select>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-statistic title="教职工总数" :value="300" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#409EFF"><Avatar /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="在职教师" :value="250" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#67C23A"><UserFilled /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="休假中" :value="30" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#E6A23C"><Clock /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="已离职" :value="20" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#F56C6C"><SwitchButton /></el-icon>
            </template>
          </el-statistic>
        </el-col>
      </el-row>
    </el-card>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>各院系教师分布</span>
          </template>
          <div ref="deptBarRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>教师职称分布</span>
          </template>
          <div ref="titlePieRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>教师性别比例</span>
          </template>
          <div ref="genderPieRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>教师年龄分布</span>
          </template>
          <div ref="ageBarRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="hover" style="margin-top: 20px;">
      <template #header>
        <span>教师详细统计表</span>
      </template>
      
      <el-table :data="teacherStatsTable" border style="width: 100%">
        <el-table-column prop="department" label="院系" align="center" />
        <el-table-column prop="professor" label="教授" align="center">
          <template #default="{ row }">
            <el-tag type="danger" size="small">{{ row.professor }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="associateProf" label="副教授" align="center">
          <template #default="{ row }">
            <el-tag type="warning" size="small">{{ row.associateProf }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="lecturer" label="讲师" align="center">
          <template #default="{ row }">
            <el-tag type="primary" size="small">{{ row.lecturer }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="assistant" label="助教" align="center">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.assistant }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="total" label="合计" align="center">
          <template #default="{ row }">
            <span style="font-weight: bold; color: #409EFF;">{{ row.total }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="courseCount" label="授课门数" align="center">
          <template #default="{ row }">
            <el-tag type="success" size="small" effect="plain">{{ row.courseCount }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const filterYear = ref('2024-2025')

const deptBarRef = ref<HTMLElement>()
const titlePieRef = ref<HTMLElement>()
const genderPieRef = ref<HTMLElement>()
const ageBarRef = ref<HTMLElement>()

const teacherStatsTable = [
  { department: '计算机学院', professor: 15, associateProf: 25, lecturer: 35, assistant: 10, total: 85, courseCount: 28 },
  { department: '电子学院', professor: 12, associateProf: 20, lecturer: 30, assistant: 10, total: 72, courseCount: 22 },
  { department: '机械学院', professor: 10, associateProf: 18, lecturer: 25, assistant: 12, total: 65, courseCount: 18 },
  { department: '管理学院', professor: 12, associateProf: 22, lecturer: 32, assistant: 12, total: 78, courseCount: 20 },
]

const initDeptBar = () => {
  if (!deptBarRef.value) return
  const chart = echarts.init(deptBarRef.value)
  
  chart.setOption({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: ['教授', '副教授', '讲师', '助教'],
      top: 0
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['计算机学院', '电子学院', '机械学院', '管理学院'],
      axisLabel: {
        color: '#909399'
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#909399'
      }
    },
    series: [
      {
        name: '教授',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#F56C6C',
          borderRadius: [4, 4, 0, 0]
        },
        data: [15, 12, 10, 12]
      },
      {
        name: '副教授',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#E6A23C',
          borderRadius: [4, 4, 0, 0]
        },
        data: [25, 20, 18, 22]
      },
      {
        name: '讲师',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#409EFF',
          borderRadius: [4, 4, 0, 0]
        },
        data: [35, 30, 25, 32]
      },
      {
        name: '助教',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#909399',
          borderRadius: [4, 4, 0, 0]
        },
        data: [10, 10, 12, 12]
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initTitlePie = () => {
  if (!titlePieRef.value) return
  const chart = echarts.init(titlePieRef.value)
  
  chart.setOption({
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}人 ({d}%)'
    },
    legend: {
      orient: 'horizontal',
      bottom: 0
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '65%'],
        center: ['50%', '45%'],
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        data: [
          { value: 49, name: '教授', itemStyle: { color: '#F56C6C' } },
          { value: 85, name: '副教授', itemStyle: { color: '#E6A23C' } },
          { value: 122, name: '讲师', itemStyle: { color: '#409EFF' } },
          { value: 44, name: '助教', itemStyle: { color: '#909399' } }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.2)'
          }
        }
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initGenderPie = () => {
  if (!genderPieRef.value) return
  const chart = echarts.init(genderPieRef.value)
  
  chart.setOption({
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}人 ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      top: 'center'
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['65%', '50%'],
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        data: [
          { value: 180, name: '男教师', itemStyle: { color: '#409EFF' } },
          { value: 120, name: '女教师', itemStyle: { color: '#F56C6C' } }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.2)'
          }
        }
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initAgeBar = () => {
  if (!ageBarRef.value) return
  const chart = echarts.init(ageBarRef.value)
  
  chart.setOption({
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['25岁以下', '26-30岁', '31-40岁', '41-50岁', '50岁以上'],
      axisLabel: {
        color: '#909399'
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#909399'
      }
    },
    series: [
      {
        type: 'bar',
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#667eea' },
            { offset: 1, color: '#764ba2' }
          ]),
          borderRadius: [8, 8, 0, 0]
        },
        data: [35, 55, 80, 70, 60]
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

onMounted(() => {
  initDeptBar()
  initTitlePie()
  initGenderPie()
  initAgeBar()
})
</script>

<style scoped lang="scss">
.teacher-statistics {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
  }
  
  .chart-container {
    height: 300px;
  }
}
</style>
