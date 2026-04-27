<template>
  <div class="student-statistics">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>学生统计分析</span>
          <el-select v-model="filterYear" placeholder="选择学年" style="width: 200px;">
            <el-option label="2024-2025学年" value="2024-2025" />
            <el-option label="2023-2024学年" value="2023-2024" />
            <el-option label="2022-2023学年" value="2022-2023" />
          </el-select>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-statistic title="在校学生数" :value="3800" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#409EFF"><UserFilled /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="今年新增" :value="450" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#67C23A"><Plus /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="毕业学生" :value="120" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#E6A23C"><Trophy /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="休学人数" :value="150" suffix="人">
            <template #prefix>
              <el-icon :size="20" color="#F56C6C"><Warning /></el-icon>
            </template>
          </el-statistic>
        </el-col>
      </el-row>
    </el-card>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>各院系学生分布</span>
          </template>
          <div ref="deptBarRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>学生性别比例</span>
          </template>
          <div ref="genderPieRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>近5年招生趋势</span>
          </template>
          <div ref="enrollLineRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>各年级学生分布</span>
          </template>
          <div ref="gradePieRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="hover" style="margin-top: 20px;">
      <template #header>
        <span>学生详细统计表</span>
      </template>
      
      <el-table :data="studentStatsTable" border style="width: 100%">
        <el-table-column prop="department" label="院系" align="center" />
        <el-table-column prop="grade2024" label="2024级" align="center">
          <template #default="{ row }">
            <el-tag type="primary" size="small">{{ row.grade2024 }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="grade2023" label="2023级" align="center">
          <template #default="{ row }">
            <el-tag type="success" size="small">{{ row.grade2023 }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="grade2022" label="2022级" align="center">
          <template #default="{ row }">
            <el-tag type="warning" size="small">{{ row.grade2022 }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="grade2021" label="2021级" align="center">
          <template #default="{ row }">
            <el-tag type="danger" size="small">{{ row.grade2021 }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="total" label="合计" align="center">
          <template #default="{ row }">
            <span style="font-weight: bold; color: #409EFF;">{{ row.total }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="graduate" label="已毕业" align="center">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.graduate }}</el-tag>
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
const genderPieRef = ref<HTMLElement>()
const enrollLineRef = ref<HTMLElement>()
const gradePieRef = ref<HTMLElement>()

const studentStatsTable = [
  { department: '计算机学院', grade2024: 180, grade2023: 250, grade2022: 320, grade2021: 280, total: 1030, graduate: 200 },
  { department: '电子学院', grade2024: 120, grade2023: 180, grade2022: 220, grade2021: 190, total: 710, graduate: 150 },
  { department: '机械学院', grade2024: 100, grade2023: 150, grade2022: 180, grade2021: 160, total: 590, graduate: 120 },
  { department: '管理学院', grade2024: 150, grade2023: 200, grade2022: 250, grade2021: 220, total: 820, graduate: 180 },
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
      data: ['男生', '女生'],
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
        name: '男生',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#409EFF',
          borderRadius: [4, 4, 0, 0]
        },
        data: [620, 420, 380, 450]
      },
      {
        name: '女生',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#F56C6C',
          borderRadius: [4, 4, 0, 0]
        },
        data: [410, 290, 210, 370]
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
        center: ['60%', '50%'],
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        data: [
          { value: 1870, name: '男生', itemStyle: { color: '#409EFF' } },
          { value: 1280, name: '女生', itemStyle: { color: '#F56C6C' } }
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

const initEnrollLine = () => {
  if (!enrollLineRef.value) return
  const chart = echarts.init(enrollLineRef.value)
  
  chart.setOption({
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['招生人数', '毕业人数'],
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
      boundaryGap: false,
      data: ['2020年', '2021年', '2022年', '2023年', '2024年'],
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
        name: '招生人数',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        lineStyle: {
          width: 3,
          color: '#409EFF'
        },
        itemStyle: {
          color: '#409EFF',
          borderColor: '#fff',
          borderWidth: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
            { offset: 1, color: 'rgba(64, 158, 255, 0.05)' }
          ])
        },
        data: [380, 420, 520, 480, 450]
      },
      {
        name: '毕业人数',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        lineStyle: {
          width: 3,
          color: '#67C23A'
        },
        itemStyle: {
          color: '#67C23A',
          borderColor: '#fff',
          borderWidth: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(103, 194, 58, 0.3)' },
            { offset: 1, color: 'rgba(103, 194, 58, 0.05)' }
          ])
        },
        data: [280, 320, 380, 420, 350]
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initGradePie = () => {
  if (!gradePieRef.value) return
  const chart = echarts.init(gradePieRef.value)
  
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
        roseType: 'radius',
        itemStyle: {
          borderRadius: 4
        },
        data: [
          { value: 550, name: '2024级', itemStyle: { color: '#409EFF' } },
          { value: 780, name: '2023级', itemStyle: { color: '#67C23A' } },
          { value: 970, name: '2022级', itemStyle: { color: '#E6A23C' } },
          { value: 850, name: '2021级', itemStyle: { color: '#F56C6C' } }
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

onMounted(() => {
  initDeptBar()
  initGenderPie()
  initEnrollLine()
  initGradePie()
})
</script>

<style scoped lang="scss">
.student-statistics {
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
