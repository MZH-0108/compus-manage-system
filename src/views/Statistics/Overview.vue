<template>
  <div class="statistics-overview">
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalStudents.toLocaleString() }}</div>
              <div class="stat-label">学生总数</div>
              <div class="stat-trend up">
                <el-icon><TrendCharts /></el-icon>
                <span>{{ stats.studentGrowth }}% 较上月</span>
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <el-icon :size="28" color="#fff"><User /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalTeachers.toLocaleString() }}</div>
              <div class="stat-label">教职工总数</div>
              <div class="stat-trend up">
                <el-icon><TrendCharts /></el-icon>
                <span>{{ stats.teacherGrowth }}% 较上月</span>
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
              <el-icon :size="28" color="#fff"><Avatar /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalCourses.toLocaleString() }}</div>
              <div class="stat-label">课程总数</div>
              <div class="stat-trend up">
                <el-icon><TrendCharts /></el-icon>
                <span>{{ stats.courseGrowth }}% 较上月</span>
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
              <el-icon :size="28" color="#fff"><Reading /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalClasses.toLocaleString() }}</div>
              <div class="stat-label">班级总数</div>
              <div class="stat-trend up">
                <el-icon><TrendCharts /></el-icon>
                <span>{{ stats.classGrowth }}% 较上月</span>
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
              <el-icon :size="28" color="#fff"><OfficeBuilding /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="16">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>月度招生趋势</span>
              <el-radio-group v-model="trendType" size="small">
                <el-radio-button label="student">学生</el-radio-button>
                <el-radio-button label="teacher">教师</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div ref="trendChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <span>院系师生分布</span>
          </template>
          <div ref="deptBarRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <span>学生状态分布</span>
          </template>
          <div ref="studentPieRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <span>教师状态分布</span>
          </template>
          <div ref="teacherPieRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <span>课程状态分布</span>
          </template>
          <div ref="coursePieRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import * as echarts from 'echarts'
import { useStatsStore } from '@/store'

const statsStore = useStatsStore()

const stats = computed(() => statsStore.stats)

const trendChartRef = ref<HTMLElement>()
const deptBarRef = ref<HTMLElement>()
const studentPieRef = ref<HTMLElement>()
const teacherPieRef = ref<HTMLElement>()
const coursePieRef = ref<HTMLElement>()

const trendType = ref('student')

const initTrendChart = () => {
  if (!trendChartRef.value) return
  const chart = echarts.init(trendChartRef.value)
  
  const dataKey = trendType.value === 'student' ? 'students' : 'teachers'
  const seriesName = trendType.value === 'student' ? '入学人数' : '入职人数'
  const lineColor = trendType.value === 'student' ? '#409EFF' : '#67C23A'
  const areaColor = trendType.value === 'student' 
    ? 'rgba(64, 158, 255, 0.2)' 
    : 'rgba(103, 194, 58, 0.2)'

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
      boundaryGap: false,
      data: stats.value.monthlyEnrollment.map(d => d.month),
      axisLine: {
        lineStyle: {
          color: '#ddd'
        }
      },
      axisLabel: {
        color: '#909399'
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#ddd'
        }
      },
      axisLabel: {
        color: '#909399'
      },
      splitLine: {
        lineStyle: {
          color: '#f0f0f0'
        }
      }
    },
    series: [
      {
        name: seriesName,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: areaColor },
              { offset: 1, color: 'rgba(255, 255, 255, 0.1)' }
            ]
          }
        },
        lineStyle: {
          color: lineColor,
          width: 3
        },
        itemStyle: {
          color: lineColor,
          borderColor: '#fff',
          borderWidth: 2
        },
        emphasis: {
          itemStyle: {
            borderWidth: 4
          }
        },
        data: stats.value.monthlyEnrollment.map(d => d[dataKey as keyof typeof d])
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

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
      data: ['学生数', '教师数'],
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
      data: stats.value.departments.map(d => d.name.replace('学院', '')),
      axisLine: {
        lineStyle: {
          color: '#ddd'
        }
      },
      axisLabel: {
        color: '#909399'
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#ddd'
        }
      },
      axisLabel: {
        color: '#909399'
      },
      splitLine: {
        lineStyle: {
          color: '#f0f0f0'
        }
      }
    },
    series: [
      {
        name: '学生数',
        type: 'bar',
        barWidth: '30%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#667eea' },
            { offset: 1, color: '#764ba2' }
          ]),
          borderRadius: [4, 4, 0, 0]
        },
        data: stats.value.departments.map(d => d.students)
      },
      {
        name: '教师数',
        type: 'bar',
        barWidth: '30%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#43e97b' },
            { offset: 1, color: '#38f9d7' }
          ]),
          borderRadius: [4, 4, 0, 0]
        },
        data: stats.value.departments.map(d => d.teachers)
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initStudentPie = () => {
  if (!studentPieRef.value) return
  const chart = echarts.init(studentPieRef.value)
  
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
        radius: ['45%', '70%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.2)'
          }
        },
        labelLine: {
          show: false
        },
        data: stats.value.studentStatus.map(d => ({
          name: d.name,
          value: d.value,
          itemStyle: {
            color: d.name === '在读' ? '#409EFF' :
                   d.name === '休学' ? '#E6A23C' :
                   d.name === '毕业' ? '#67C23A' : '#F56C6C'
          }
        }))
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initTeacherPie = () => {
  if (!teacherPieRef.value) return
  const chart = echarts.init(teacherPieRef.value)
  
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
        radius: ['45%', '70%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.2)'
          }
        },
        labelLine: {
          show: false
        },
        data: stats.value.teacherStatus.map(d => ({
          name: d.name,
          value: d.value,
          itemStyle: {
            color: d.name === '在职' ? '#67C23A' :
                   d.name === '休假' ? '#E6A23C' : '#F56C6C'
          }
        }))
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

const initCoursePie = () => {
  if (!coursePieRef.value) return
  const chart = echarts.init(coursePieRef.value)
  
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
        radius: ['45%', '70%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.2)'
          }
        },
        labelLine: {
          show: false
        },
        data: stats.value.courseStatus.map(d => ({
          name: d.name,
          value: d.value,
          itemStyle: {
            color: d.name === '未开始' ? '#909399' :
                   d.name === '进行中' ? '#67C23A' : '#409EFF'
          }
        }))
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

watch(trendType, () => {
  initTrendChart()
})

onMounted(() => {
  initTrendChart()
  initDeptBar()
  initStudentPie()
  initTeacherPie()
  initCoursePie()
})
</script>

<style scoped lang="scss">
.statistics-overview {
  .stat-card {
    .stat-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .stat-info {
      .stat-value {
        font-size: 32px;
        font-weight: bold;
        color: #333;
      }
      
      .stat-label {
        font-size: 14px;
        color: #909399;
        margin: 8px 0;
      }
      
      .stat-trend {
        font-size: 12px;
        display: flex;
        align-items: center;
        gap: 4px;
        
        &.up {
          color: #67C23A;
        }
        
        &.down {
          color: #F56C6C;
        }
      }
    }
    
    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  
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
