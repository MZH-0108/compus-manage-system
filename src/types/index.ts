export interface Student {
  id: string
  studentNo: string
  name: string
  gender: '男' | '女'
  age: number
  classId: string
  className: string
  major: string
  department: string
  grade: string
  phone: string
  email: string
  address: string
  status: '在读' | '休学' | '毕业' | '退学'
  enrollmentDate: string
  avatar?: string
}

export interface Teacher {
  id: string
  teacherNo: string
  name: string
  gender: '男' | '女'
  age: number
  title: string
  department: string
  position: string
  phone: string
  email: string
  address: string
  status: '在职' | '离职' | '休假'
  hireDate: string
  avatar?: string
}

export interface Course {
  id: string
  courseNo: string
  name: string
  teacherId: string
  teacherName: string
  credit: number
  hours: number
  department: string
  maxStudents: number
  currentStudents: number
  status: '未开始' | '进行中' | '已结束'
  semester: string
  schedule: string
}

export interface News {
  id: string
  title: string
  content: string
  category: '通知公告' | '校园新闻' | '活动通知'
  author: string
  publishTime: string
  viewCount: number
  status: '已发布' | '草稿' | '下架'
  coverImage?: string
}

export interface Feedback {
  id: string
  title: string
  content: string
  type: '建议' | '投诉' | '咨询' | '其他'
  userId: string
  userName: string
  userType: '学生' | '教师'
  createTime: string
  status: '待处理' | '处理中' | '已处理'
  reply?: string
  replyTime?: string
  replyUser?: string
}

export interface Department {
  id: string
  name: string
  parentId: string
  manager: string
  description: string
  studentCount: number
  teacherCount: number
  status: '启用' | '禁用'
}

export interface Class {
  id: string
  classNo: string
  name: string
  grade: string
  department: string
  monitor: string
  counselor: string
  studentCount: number
  status: '正常' | '已结业'
}

export interface Schedule {
  id: string
  courseId: string
  courseName: string
  teacherId: string
  teacherName: string
  classId: string
  className: string
  dayOfWeek: number
  startSection: number
  endSection: number
  classroom: string
  semester: string
}
