<template>
  <div class="course-statistics">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>课程统计分析</span>
          <el-select v-model="filterSemester" placeholder="选择学期" style="width: 250px;">
            <el-option label="2024-2025学年第一学期" value="2024-2025-1" />
            <el-option label="2023-2024学年第二学期" value="2023-2024-2" />
            <el-option label="2023-2024学年第一学期" value="2023-2024-1" />
          </el-select>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :span="6">
          <el-statistic title="开课总数" :value="85" suffix="门">
            <template #prefix>
              <el-icon :size="20" color="#409EFF"><Reading /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="进行中" :value="55" suffix="门">
            <template #prefix>
              <el-icon :size="20" color="#67C23A"><VideoPlay /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="未开始" :value="20" suffix="门">
            <template #prefix>
              <el-icon :size="20" color="#909399"><Clock /></el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="已结束" :value="10" suffix="门">
            <template #prefix>
              <el-icon :size="20" color="#E6A23C"><CircleCheck /></el-icon>
            </template>
          </el-statistic>
        </el-col>
      </el-row>
    </el-card>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>各院系开课情况</span>
          </template>
          <div ref="deptBarRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>课程状态分布</span>
          </template>
          <div ref="statusPieRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>学分分布</span>
          </template>
          <div ref="creditBarRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <span>选课人数趋势</span>
          </template>
          <div ref="enrollLineRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="hover" style="margin-top: 20px;">
      <template #header>
        <span>课程详细统计表</span>
      </template>
      
      <el-table :data="courseStatsTable" border style="width: 100%">
        <el-table-column prop="department" label="院系" align="center" />
        <el-table-column prop="totalCourses" label="开课总数" align="center">
          <template #default="{ row }">
            <span style="font-weight: bold; color: #409EFF;">{{ row.totalCourses }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="required" label="必修课" align="center">
          <template #default="{ row }">
            <el-tag type="danger" size="small">{{ row.required }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="elective" label="选修课" align="center">
          <template #default="{ row }">
            <el-tag type="success" size="small">{{ row.elective }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalStudents" label="选课总人数" align="center">
          <template #default="{ row }">
            <el-tag type="primary" size="small" effect="plain">{{ row.totalStudents }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="avgCredit" label="平均学分" align="center">
          <template #default="{ row }">
            {{ row.avgCredit }}
          </template>
        </el-table-column>
        <el-table-column prop="avgHours" label="平均学时" align="center">
          <template #default="{ row }">
            {{ row.avgHours }}
          </template>
        </el-table-column>
        <el-table-column prop="teacherCount" label="授课教师数" align="center">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.teacherCount }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const filterSemester = ref('2024-2025-1')

const deptBarRef = ref<HTMLElement>()
const statusPieRef = ref<HTMLElement>()
const creditBarRef = ref<HTMLElement>()
const enrollLineRef = ref<HTMLElement>()

const courseStatsTable = [
  { department: '计算机学院', totalCourses: 32, required: 18, elective: 14, totalStudents: 1250, avgCredit: 3.5, avgHours: 52, teacherCount: 45 },
  { department: '电子学院', totalCourses: 25, required: 15, elective: 10, totalStudents: 980, avgCredit: 3.2, avgHours: 48, teacherCount: 35 },
  { department: '机械学院', totalCourses: 20, required: 12, elective: 8, totalStudents: 850, avgCredit: 3.0, avgHours: 45, teacherCount: 30 },
  { department: '管理学院', totalCourses: 28, required: 16, elective: 12, totalStudents: 1080, avgCredit: 3.3, avgHours: 49, teacherCount: 38 },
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
      data: ['必修课', '选修课'],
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
        name: '必修课',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#409EFF',
          borderRadius: [4, 4, 0, 0]
        },
        data: [18, 15, 12, 16]
      },
      {
        name: '选修课',
        type: 'bar',
        stack: 'total',
        itemStyle: {
          color: '#67C23A',
          borderRadius: [4, 4, 0, 0]
        },
        data: [14, 10, 8, 12]
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initStatusPie = () => {
  if (!statusPieRef.value) return
  const chart = echarts.init(statusPieRef.value)
  
  chart.setOption({
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}门 ({d}%)'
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
          { value: 55, name: '进行中', itemStyle: { color: '#67C23A' } },
          { value: 20, name: '未开始', itemStyle: { color: '#909399' } },
          { value: 10, name: '已结束', itemStyle: { color: '#E6A23C' } }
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

const initCreditBar = () => {
  if (!creditBarRef.value) return
  const chart = echarts.init(creditBarRef.value)
  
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
      data: ['1学分', '2学分', '3学分', '4学分', '5学分及以上'],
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
            { offset: 0, color: '#f093fb' },
            { offset: 1, color: '#f5576c' }
          ]),
          borderRadius: [8, 8, 0, 0]
        },
        data: [5, 12, 35, 25, 8]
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
      data: ['选课人数', '上限人数'],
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
      data: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周', '第7周', '第8周'],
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
        name: '选课人数',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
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
        data: [50, 120, 280, 450, 580, 620, 650, 680]
      },
      {
        name: '上限人数',
        type: 'line',
        smooth: true,
        symbol: 'diamond',
        symbolSize: 8,
        lineStyle: {
          width: 2,
          color: '#F56C6C',
          type: 'dashed'
        },
        itemStyle: {
          color: '#F56C6C'
        },
        data: [800, 800, 800, 800, 800, 800, 800, 800]
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

onMounted(() => {
  initDeptBar()
  initStatusPie()
  initCreditBar()
  initEnrollLine()
})
</script>

<style scoped lang="scss">
.course-statistics {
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
