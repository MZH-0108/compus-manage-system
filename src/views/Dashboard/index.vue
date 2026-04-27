<template>
  <div class="dashboard-container">
    <el-row :gutter="20">
      <el-col :span="6" v-for="item in statCards" :key="item.title">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-value">{{ item.value }}</div>
              <div class="stat-title">{{ item.title }}</div>
              <div class="stat-trend" :class="item.trend > 0 ? 'up' : 'down'">
                <el-icon v-if="item.trend > 0"><TrendCharts /></el-icon>
                <el-icon v-else><ArrowDown /></el-icon>
                <span>{{ Math.abs(item.trend) }}% 较上月</span>
              </div>
            </div>
            <div class="stat-icon" :style="{ background: item.bgColor }">
              <el-icon :size="28" :color="item.iconColor">
                <component :is="item.icon" />
              </el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="16">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>月度数据趋势</span>
              <el-radio-group v-model="chartType" size="small">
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
            <span>学生状态分布</span>
          </template>
          <div ref="studentPieRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>最新公告</span>
              <el-link type="primary" :underline="false" @click="$router.push('/news/list')">
                查看全部 <el-icon><Right /></el-icon>
              </el-link>
            </div>
          </template>
          <el-table :data="latestNews" style="width: 100%">
            <el-table-column prop="title" label="标题" min-width="200">
              <template #default="{ row }">
                <div class="news-title" @click="viewNews(row)">
                  <el-tag :type="categoryTagType(row.category)" size="small" effect="plain">
                    {{ row.category }}
                  </el-tag>
                  <span class="title-text">{{ row.title }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="author" label="发布人" width="100" />
            <el-table-column prop="publishTime" label="发布时间" width="160">
              <template #default="{ row }">
                {{ formatDate(row.publishTime) }}
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>待处理反馈</span>
              <el-link type="primary" :underline="false" @click="$router.push('/feedback/list')">
                查看全部 <el-icon><Right /></el-icon>
              </el-link>
            </div>
          </template>
          <el-table :data="pendingFeedbacks" style="width: 100%">
            <el-table-column prop="title" label="标题" min-width="180">
              <template #default="{ row }">
                <div class="feedback-title">
                  <el-tag :type="feedbackTagType(row.type)" size="small" effect="plain">
                    {{ row.type }}
                  </el-tag>
                  <span class="title-text">{{ row.title }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="userName" label="提交人" width="80" />
            <el-table-column prop="createTime" label="提交时间" width="140">
              <template #default="{ row }">
                {{ formatDate(row.createTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="80">
              <template #default="{ row }">
                <el-tag :type="statusTagType(row.status)" size="small">
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <span>院系分布</span>
          </template>
          <div ref="deptBarRef" class="chart-container"></div>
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
            <span>快捷入口</span>
          </template>
          <div class="quick-actions">
            <div class="action-item" v-for="action in quickActions" :key="action.path" @click="$router.push(action.path)">
              <div class="action-icon" :style="{ background: action.bgColor }">
                <el-icon :size="24" :color="action.color">
                  <component :is="action.icon" />
                </el-icon>
              </div>
              <div class="action-name">{{ action.name }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useStatsStore, useNewsStore, useFeedbackStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'

const statsStore = useStatsStore()
const newsStore = useNewsStore()
const feedbackStore = useFeedbackStore()

const trendChartRef = ref<HTMLElement>()
const studentPieRef = ref<HTMLElement>()
const teacherPieRef = ref<HTMLElement>()
const deptBarRef = ref<HTMLElement>()

const chartType = ref('student')

const statCards = computed(() => [
  {
    title: '学生总数',
    value: statsStore.stats.totalStudents.toLocaleString(),
    trend: statsStore.stats.studentGrowth,
    icon: 'User',
    bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    iconColor: '#fff'
  },
  {
    title: '教职工总数',
    value: statsStore.stats.totalTeachers.toLocaleString(),
    trend: statsStore.stats.teacherGrowth,
    icon: 'Avatar',
    bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    iconColor: '#fff'
  },
  {
    title: '课程总数',
    value: statsStore.stats.totalCourses.toLocaleString(),
    trend: statsStore.stats.courseGrowth,
    icon: 'Reading',
    bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    iconColor: '#fff'
  },
  {
    title: '班级总数',
    value: statsStore.stats.totalClasses.toLocaleString(),
    trend: statsStore.stats.classGrowth,
    icon: 'OfficeBuilding',
    bgColor: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    iconColor: '#fff'
  }
])

const latestNews = computed(() => {
  return newsStore.newsList.slice(0, 5)
})

const pendingFeedbacks = computed(() => {
  return feedbackStore.feedbacks.filter(f => f.status !== '已处理').slice(0, 5)
})

const quickActions = [
  { name: '学生管理', path: '/student/list', icon: 'User', bgColor: '#409EFF', color: '#fff' },
  { name: '教师管理', path: '/teacher/list', icon: 'Avatar', bgColor: '#67C23A', color: '#fff' },
  { name: '课程管理', path: '/teaching/course', icon: 'Reading', bgColor: '#E6A23C', color: '#fff' },
  { name: '数据统计', path: '/statistics/overview', icon: 'DataAnalysis', bgColor: '#F56C6C', color: '#fff' },
  { name: '发布公告', path: '/news/publish', icon: 'Edit', bgColor: '#909399', color: '#fff' },
  { name: '提交反馈', path: '/feedback/submit', icon: 'ChatDotRound', bgColor: '#722ed1', color: '#fff' }
]

const formatDate = (date: string) => {
  return dayjs(date).format('MM-DD HH:mm')
}

const categoryTagType = (category: string) => {
  const map: Record<string, string> = {
    '通知公告': 'primary',
    '校园新闻': 'success',
    '活动通知': 'warning'
  }
  return map[category] || 'info'
}

const feedbackTagType = (type: string) => {
  const map: Record<string, string> = {
    '建议': 'primary',
    '投诉': 'danger',
    '咨询': 'success',
    '其他': 'info'
  }
  return map[type] || 'info'
}

const statusTagType = (status: string) => {
  const map: Record<string, string> = {
    '待处理': 'danger',
    '处理中': 'warning',
    '已处理': 'success'
  }
  return map[status] || 'info'
}

const viewNews = (row: any) => {
  ElMessageBox.alert(row.content, row.title, {
    confirmButtonText: '关闭',
    type: 'info'
  })
}

const initTrendChart = () => {
  if (!trendChartRef.value) return
  const chart = echarts.init(trendChartRef.value)
  
  const dataKey = chartType.value === 'student' ? 'students' : 'teachers'
  const seriesName = chartType.value === 'student' ? '入学人数' : '入职人数'
  const lineColor = chartType.value === 'student' ? '#409EFF' : '#67C23A'
  const areaColor = chartType.value === 'student' 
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
      data: statsStore.stats.monthlyEnrollment.map(d => d.month)
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: seriesName,
        type: 'line',
        smooth: true,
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
          width: 2
        },
        itemStyle: {
          color: lineColor
        },
        data: statsStore.stats.monthlyEnrollment.map(d => d[dataKey as keyof typeof d])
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
      orient: 'vertical',
      left: 'left',
      top: 'center'
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['60%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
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
          }
        },
        labelLine: {
          show: false
        },
        data: statsStore.stats.studentStatus.map(d => ({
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
      orient: 'vertical',
      left: 'left',
      top: 'center'
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['60%', '50%'],
        itemStyle: {
          borderRadius: 10,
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
          }
        },
        data: statsStore.stats.teacherStatus.map(d => ({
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
      data: ['学生数', '教师数']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01]
    },
    yAxis: {
      type: 'category',
      data: statsStore.stats.departments.map(d => d.name.replace('学院', ''))
    },
    series: [
      {
        name: '学生数',
        type: 'bar',
        data: statsStore.stats.departments.map(d => d.students),
        itemStyle: {
          color: '#409EFF'
        }
      },
      {
        name: '教师数',
        type: 'bar',
        data: statsStore.stats.departments.map(d => d.teachers),
        itemStyle: {
          color: '#67C23A'
        }
      }
    ]
  })
  
  window.addEventListener('resize', () => chart.resize())
}

watch(chartType, () => {
  initTrendChart()
})

onMounted(() => {
  initTrendChart()
  initStudentPie()
  initTeacherPie()
  initDeptBar()
})
</script>

<style scoped lang="scss">
.dashboard-container {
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
      
      .stat-title {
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
  
  .news-title,
  .feedback-title {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    
    .title-text {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      
      &:hover {
        color: #409EFF;
      }
    }
  }
  
  .quick-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    
    .action-item {
      width: calc(50% - 8px);
      padding: 15px;
      text-align: center;
      cursor: pointer;
      border-radius: 8px;
      transition: all 0.3s;
      
      &:hover {
        background-color: #f5f7fa;
        transform: translateY(-2px);
      }
      
      .action-icon {
        width: 48px;
        height: 48px;
        margin: 0 auto 10px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .action-name {
        font-size: 13px;
        color: #606266;
      }
    }
  }
}
</style>
