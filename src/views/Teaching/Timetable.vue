<template>
  <div class="timetable">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>课程表</span>
          <div class="header-actions">
            <el-select v-model="viewType" placeholder="视图类型" style="width: 120px; margin-right: 10px;">
              <el-option label="学生视图" value="student" />
              <el-option label="教师视图" value="teacher" />
              <el-option label="班级视图" value="class" />
            </el-select>
            <el-select v-model="selectedClass" placeholder="选择班级" filterable style="width: 150px; margin-right: 10px;" v-if="viewType === 'class'">
              <el-option v-for="cls in classes" :key="cls.id" :label="cls.name" :value="cls.id" />
            </el-select>
            <el-select v-model="selectedTeacher" placeholder="选择教师" filterable style="width: 150px; margin-right: 10px;" v-if="viewType === 'teacher'">
              <el-option v-for="teacher in teachers" :key="teacher.id" :label="teacher.name" :value="teacher.id" />
            </el-select>
            <el-select v-model="selectedSemester" placeholder="选择学期" style="width: 220px;">
              <el-option label="2024-2025学年第一学期" value="2024-2025学年第一学期" />
              <el-option label="2023-2024学年第二学期" value="2023-2024学年第二学期" />
            </el-select>
          </div>
        </div>
      </template>

      <el-table :data="timetableData" border style="width: 100%" class="timetable-table">
        <el-table-column prop="section" label="节次" width="100" align="center" fixed>
          <template #default="{ row }">
            <div class="section-cell">
              <div class="section-name">{{ row.section }}</div>
              <div class="section-time">{{ row.time }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column 
          v-for="(day, index) in weekDays" 
          :key="day" 
          :label="day"
          align="center"
          min-width="140"
        >
          <template #default="{ row }">
            <div class="day-column">
              <div 
                v-for="(course, cIdx) in row.cells[index]" 
                :key="cIdx"
                class="course-card"
                :style="{ background: getCourseColor(course.courseName) }"
                @click="viewCourseDetail(course)"
              >
                <div class="course-info">
                  <div class="course-name">{{ course.courseName }}</div>
                  <div class="course-teacher" v-if="viewType !== 'teacher'">
                    <el-icon><User /></el-icon>
                    {{ course.teacherName }}
                  </div>
                  <div class="course-location">
                    <el-icon><Location /></el-icon>
                    {{ course.classroom }}
                  </div>
                  <div class="course-class" v-if="viewType === 'teacher'">
                    <el-icon><OfficeBuilding /></el-icon>
                    {{ course.className }}
                  </div>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="legend">
        <span class="legend-title">图例说明：</span>
        <span v-for="(color, name) in courseColors" :key="name" class="legend-item">
          <span class="legend-color" :style="{ background: color }"></span>
          <span>{{ name }}</span>
        </span>
        <el-divider direction="vertical" />
        <span class="legend-tip">点击课程卡片查看详情</span>
      </div>
    </el-card>

    <el-dialog v-model="detailVisible" title="课程详情" width="500px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="课程名称">
          <el-tag type="primary" size="large">{{ currentCourse.courseName }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="授课教师">{{ currentCourse.teacherName }}</el-descriptions-item>
        <el-descriptions-item label="上课班级">{{ currentCourse.className }}</el-descriptions-item>
        <el-descriptions-item label="上课教室">{{ currentCourse.classroom }}</el-descriptions-item>
        <el-descriptions-item label="上课时间">
          <div class="time-info">
            <el-tag size="small">{{ currentCourse.day }}</el-tag>
            <el-tag size="small" type="info" style="margin-left: 8px;">{{ currentCourse.section }}</el-tag>
            <span style="margin-left: 8px; color: #909399;">{{ currentCourse.time }}</span>
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="周次">
          <el-tag v-for="week in currentCourse.weeks" :key="week" size="small" type="info" effect="plain" style="margin-right: 4px;">
            第{{ week }}周
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="学期">{{ selectedSemester }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useDepartmentStore, useTeacherStore } from '@/store'

const departmentStore = useDepartmentStore()
const teacherStore = useTeacherStore()

const classes = computed(() => departmentStore.classes)
const teachers = computed(() => teacherStore.teachers)

const viewType = ref('class')
const selectedClass = ref('')
const selectedTeacher = ref('')
const selectedSemester = ref('2024-2025学年第一学期')
const detailVisible = ref(false)

const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

const currentCourse = reactive({
  courseName: '',
  teacherName: '',
  className: '',
  classroom: '',
  day: '',
  section: '',
  time: '',
  weeks: [] as number[]
})

const courseColors: Record<string, string> = {
  '数据结构': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  '算法设计与分析': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  '操作系统': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  '电路原理': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  '计算机网络': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  '数据库原理': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
}

const getCourseColor = (courseName: string) => {
  return courseColors[courseName] || 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)'
}

const sections = [
  { section: '第1-2节', time: '08:00 - 09:40' },
  { section: '第3-4节', time: '10:00 - 11:40' },
  { section: '第5-6节', time: '14:00 - 15:40' },
  { section: '第7-8节', time: '16:00 - 17:40' },
  { section: '第9-10节', time: '19:00 - 20:40' }
]

const mockCourses = [
  { courseName: '数据结构', teacherName: '陈教授', className: '计算机1班', classroom: '教学楼A301', day: '周一', section: '第1-2节', time: '08:00 - 09:40', weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
  { courseName: '算法设计与分析', teacherName: '李副教授', className: '计算机1班', classroom: '教学楼A202', day: '周二', section: '第3-4节', time: '10:00 - 11:40', weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
  { courseName: '操作系统', teacherName: '王讲师', className: '计算机2班', classroom: '教学楼B101', day: '周四', section: '第3-4节', time: '10:00 - 11:40', weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
  { courseName: '电路原理', teacherName: '张教授', className: '电子工程1班', classroom: '实验楼C201', day: '周一', section: '第5-6节', time: '14:00 - 15:40', weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
  { courseName: '计算机网络', teacherName: '陈教授', className: '计算机1班', classroom: '教学楼A302', day: '周三', section: '第1-2节', time: '08:00 - 09:40', weeks: [1,2,3,4,5,6,7,8] },
  { courseName: '数据库原理', teacherName: '李副教授', className: '计算机2班', classroom: '教学楼A203', day: '周五', section: '第5-6节', time: '14:00 - 15:40', weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
  { courseName: '数据结构', teacherName: '陈教授', className: '计算机1班', classroom: '教学楼A301', day: '周三', section: '第3-4节', time: '10:00 - 11:40', weeks: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
]

const timetableData = computed(() => {
  return sections.map((sec, rowIndex) => {
    const cells = weekDays.map((day, colIndex) => {
      const dayCourses = mockCourses.filter(c => c.day === day && c.section === sec.section)
      return dayCourses.length > 0 ? dayCourses : []
    })
    
    return {
      section: sec.section,
      time: sec.time,
      cells
    }
  })
})

const viewCourseDetail = (course: any) => {
  Object.assign(currentCourse, course)
  detailVisible.value = true
}
</script>

<style scoped lang="scss">
.timetable {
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
  
  .timetable-table {
    :deep(.el-table__body-wrapper) {
      overflow-x: auto;
    }
    
    :deep(.el-table__cell) {
      padding: 8px;
    }
    
    .section-cell {
      .section-name {
        font-weight: 500;
        color: #303133;
      }
      
      .section-time {
        font-size: 12px;
        color: #909399;
        margin-top: 4px;
      }
    }
    
    .day-column {
      min-height: 80px;
      
      .course-card {
        margin: 4px;
        padding: 8px;
        border-radius: 6px;
        color: #fff;
        cursor: pointer;
        transition: all 0.3s;
        min-height: 70px;
        
        &:hover {
          transform: scale(1.02);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
        
        .course-info {
          .course-name {
            font-weight: 500;
            margin-bottom: 4px;
            font-size: 13px;
            line-height: 1.4;
          }
          
          .course-teacher,
          .course-location,
          .course-class {
            font-size: 11px;
            opacity: 0.9;
            display: flex;
            align-items: center;
            gap: 2px;
            margin-top: 2px;
          }
        }
      }
    }
  }
  
  .legend {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: 20px;
    padding-top: 15px;
    border-top: 1px solid #ebeef5;
    flex-wrap: wrap;
    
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
    
    .legend-tip {
      font-size: 12px;
      color: #c0c4cc;
    }
  }
  
  .time-info {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
}
</style>
