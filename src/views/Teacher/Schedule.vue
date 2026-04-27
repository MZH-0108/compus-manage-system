<template>
  <div class="teacher-schedule">
    <el-row :gutter="20">
      <el-col :span="18">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span>课程表</span>
              <div class="header-actions">
                <el-select v-model="selectedTeacher" placeholder="选择教师" filterable style="width: 180px; margin-right: 10px;">
                  <el-option v-for="teacher in teachers" :key="teacher.id" :label="teacher.name" :value="teacher.id" />
                </el-select>
                <el-select v-model="selectedSemester" placeholder="选择学期" style="width: 220px;">
                  <el-option label="2024-2025学年第一学期" value="2024-2025学年第一学期" />
                  <el-option label="2023-2024学年第二学期" value="2023-2024学年第二学期" />
                </el-select>
              </div>
            </div>
          </template>
          
          <el-table :data="timetableData" border style="width: 100%">
            <el-table-column prop="section" label="节次" width="80" align="center" fixed />
            <el-table-column 
              v-for="(day, index) in weekDays" 
              :key="day" 
              :prop="'day' + index" 
              :label="day"
              align="center"
            >
              <template #default="{ row }">
                <div 
                  v-if="row.cells[index]" 
                  class="course-cell"
                  :style="{ background: getCourseColor(row.cells[index].courseName) }"
                  @click="viewCourseDetail(row.cells[index])"
                >
                  <div class="course-name">{{ row.cells[index].courseName }}</div>
                  <div class="course-info">
                    <span>{{ row.cells[index].className }}</span>
                    <span>{{ row.cells[index].classroom }}</span>
                  </div>
                </div>
              </template>
            </el-table-column>
          </el-table>
          
          <div class="legend">
            <span class="legend-title">图例：</span>
            <span v-for="(color, name) in courseColors" :key="name" class="legend-item">
              <span class="legend-color" :style="{ background: color }"></span>
              <span>{{ name }}</span>
            </span>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card shadow="never">
          <template #header>
            <span>今日课程</span>
          </template>
          
          <div class="today-courses">
            <el-empty v-if="todayCourses.length === 0" description="今日无课程" />
            
            <div v-for="(course, index) in todayCourses" :key="index" class="today-course-item">
              <div class="time-info">
                <el-tag :type="course.status === '进行中' ? 'danger' : 'primary'" size="small" effect="dark">
                  {{ course.status }}
                </el-tag>
                <span class="time">{{ course.time }}</span>
              </div>
              <div class="course-name">{{ course.courseName }}</div>
              <div class="course-meta">
                <span><el-icon><Location /></el-icon> {{ course.classroom }}</span>
                <span><el-icon><User /></el-icon> {{ course.className }}</span>
              </div>
            </div>
          </div>
        </el-card>
        
        <el-card shadow="never" style="margin-top: 20px;">
          <template #header>
            <span>本学期课程统计</span>
          </template>
          
          <div class="course-stats">
            <div class="stat-item">
              <div class="stat-value">8</div>
              <div class="stat-label">授课课程</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">24</div>
              <div class="stat-label">每周课时</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">186</div>
              <div class="stat-label">授课学生</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">3</div>
              <div class="stat-label">授课班级</div>
            </div>
          </div>
          
          <el-divider />
          
          <div class="course-list">
            <div class="list-title">课程列表</div>
            <div v-for="course in teacherCourses" :key="course.id" class="list-item">
              <div class="item-name">{{ course.name }}</div>
              <div class="item-info">
                <span>{{ course.credit }}学分</span>
                <span>{{ course.hours }}学时</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-model="detailVisible" title="课程详情" width="500px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="课程名称">
          <el-tag type="primary" size="large">{{ currentCourse.courseName }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="授课教师">{{ currentCourse.teacherName }}</el-descriptions-item>
        <el-descriptions-item label="上课班级">{{ currentCourse.className }}</el-descriptions-item>
        <el-descriptions-item label="上课教室">{{ currentCourse.classroom }}</el-descriptions-item>
        <el-descriptions-item label="上课时间">
          <el-tag size="small">{{ currentCourse.day }}</el-tag>
          <el-tag size="small" type="info" style="margin-left: 8px;">{{ currentCourse.section }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="学期">{{ currentCourse.semester }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useTeacherStore, useCourseStore } from '@/store'

const teacherStore = useTeacherStore()
const courseStore = useCourseStore()

const teachers = computed(() => teacherStore.teachers)
const courses = computed(() => courseStore.courses)

const selectedTeacher = ref('')
const selectedSemester = ref('2024-2025学年第一学期')
const detailVisible = ref(false)

const currentCourse = reactive({
  courseName: '',
  teacherName: '',
  className: '',
  classroom: '',
  day: '',
  section: '',
  semester: ''
})

const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const sections = ['第1-2节', '第3-4节', '第5-6节', '第7-8节', '第9-10节']

const courseColors: Record<string, string> = {
  '数据结构': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  '算法设计与分析': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  '操作系统': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  '电路原理': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
}

const getCourseColor = (courseName: string) => {
  return courseColors[courseName] || 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
}

const timetableData = computed(() => {
  const data = sections.map((section, rowIndex) => {
    const cells = weekDays.map((_day, colIndex) => {
      if ((rowIndex === 0 && colIndex === 0) || (rowIndex === 0 && colIndex === 2)) {
        return {
          courseName: '数据结构',
          teacherName: '陈教授',
          className: '计算机1班',
          classroom: '教学楼A301',
          day: weekDays[colIndex],
          section: section
        }
      }
      if (rowIndex === 1 && colIndex === 1) {
        return {
          courseName: '算法设计与分析',
          teacherName: '李副教授',
          className: '计算机1班',
          classroom: '教学楼A202',
          day: weekDays[colIndex],
          section: section
        }
      }
      if (rowIndex === 1 && colIndex === 3) {
        return {
          courseName: '操作系统',
          teacherName: '王讲师',
          className: '计算机2班',
          classroom: '教学楼B101',
          day: weekDays[colIndex],
          section: section
        }
      }
      if (rowIndex === 2 && colIndex === 0) {
        return {
          courseName: '电路原理',
          teacherName: '张教授',
          className: '电子工程1班',
          classroom: '实验楼C201',
          day: weekDays[colIndex],
          section: section
        }
      }
      return null
    })
    
    return {
      section,
      cells
    }
  })
  
  return data
})

const todayCourses = [
  {
    courseName: '数据结构',
    classroom: '教学楼A301',
    className: '计算机1班',
    time: '08:00 - 09:40',
    status: '已结束'
  },
  {
    courseName: '算法设计与分析',
    classroom: '教学楼A202',
    className: '计算机1班',
    time: '10:00 - 11:40',
    status: '进行中'
  },
  {
    courseName: '操作系统',
    classroom: '教学楼B101',
    className: '计算机2班',
    time: '14:00 - 15:40',
    status: '待开始'
  }
]

const teacherCourses = computed(() => courseStore.courses.slice(0, 4))

const viewCourseDetail = (course: any) => {
  if (course) {
    Object.assign(currentCourse, {
      ...course,
      semester: selectedSemester.value
    })
    detailVisible.value = true
  }
}
</script>

<style scoped lang="scss">
.teacher-schedule {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    
    .header-actions {
      display: flex;
      align-items: center;
    }
  }
  
  .course-cell {
    padding: 8px;
    margin: 4px;
    border-radius: 6px;
    color: #fff;
    cursor: pointer;
    transition: all 0.3s;
    min-height: 60px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    
    &:hover {
      transform: scale(1.02);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .course-name {
      font-weight: 500;
      margin-bottom: 4px;
      font-size: 13px;
    }
    
    .course-info {
      font-size: 11px;
      opacity: 0.9;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
  }
  
  .legend {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: 20px;
    padding-top: 15px;
    border-top: 1px solid #ebeef5;
    
    .legend-title {
      font-weight: 500;
      color: #606266;
    }
    
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: #909399;
      
      .legend-color {
        width: 16px;
        height: 16px;
        border-radius: 3px;
      }
    }
  }
  
  .today-courses {
    .today-course-item {
      padding: 15px;
      margin-bottom: 15px;
      background-color: #f5f7fa;
      border-radius: 8px;
      border-left: 4px solid #409EFF;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .time-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
        
        .time {
          font-size: 12px;
          color: #909399;
        }
      }
      
      .course-name {
        font-weight: 500;
        color: #303133;
        margin-bottom: 6px;
      }
      
      .course-meta {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 12px;
        color: #909399;
        
        span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
      }
    }
  }
  
  .course-stats {
    display: flex;
    flex-wrap: wrap;
    
    .stat-item {
      width: 50%;
      text-align: center;
      padding: 10px;
      
      .stat-value {
        font-size: 28px;
        font-weight: bold;
        color: #409EFF;
      }
      
      .stat-label {
        font-size: 12px;
        color: #909399;
        margin-top: 4px;
      }
    }
  }
  
  .course-list {
    .list-title {
      font-weight: 500;
      margin-bottom: 10px;
    }
    
    .list-item {
      padding: 10px;
      background-color: #f5f7fa;
      border-radius: 6px;
      margin-bottom: 8px;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .item-name {
        font-weight: 500;
        margin-bottom: 4px;
      }
      
      .item-info {
        font-size: 12px;
        color: #909399;
        
        span {
          margin-right: 15px;
        }
      }
    }
  }
}
</style>
