import type { Student, Teacher, Course, News, Feedback, Department, Class } from '@/types'

export const mockStudents: Student[] = [
  {
    id: '1',
    studentNo: '2021001',
    name: '张三',
    gender: '男',
    age: 20,
    classId: 'C001',
    className: '计算机1班',
    major: '计算机科学与技术',
    department: '计算机学院',
    grade: '2021级',
    phone: '13800138001',
    email: 'zhangsan@school.edu.cn',
    address: '北京市海淀区',
    status: '在读',
    enrollmentDate: '2021-09-01'
  },
  {
    id: '2',
    studentNo: '2021002',
    name: '李四',
    gender: '女',
    age: 19,
    classId: 'C001',
    className: '计算机1班',
    major: '计算机科学与技术',
    department: '计算机学院',
    grade: '2021级',
    phone: '13800138002',
    email: 'lisi@school.edu.cn',
    address: '上海市浦东新区',
    status: '在读',
    enrollmentDate: '2021-09-01'
  },
  {
    id: '3',
    studentNo: '2021003',
    name: '王五',
    gender: '男',
    age: 21,
    classId: 'C002',
    className: '计算机2班',
    major: '计算机科学与技术',
    department: '计算机学院',
    grade: '2021级',
    phone: '13800138003',
    email: 'wangwu@school.edu.cn',
    address: '广州市天河区',
    status: '在读',
    enrollmentDate: '2021-09-01'
  },
  {
    id: '4',
    studentNo: '2020001',
    name: '赵六',
    gender: '男',
    age: 22,
    classId: 'C003',
    className: '电子工程1班',
    major: '电子工程',
    department: '电子学院',
    grade: '2020级',
    phone: '13800138004',
    email: 'zhaoliu@school.edu.cn',
    address: '深圳市南山区',
    status: '休学',
    enrollmentDate: '2020-09-01'
  },
  {
    id: '5',
    studentNo: '2019001',
    name: '孙七',
    gender: '女',
    age: 23,
    classId: 'C004',
    className: '机械工程1班',
    major: '机械工程',
    department: '机械学院',
    grade: '2019级',
    phone: '13800138005',
    email: 'sunqi@school.edu.cn',
    address: '杭州市西湖区',
    status: '毕业',
    enrollmentDate: '2019-09-01'
  }
]

export const mockTeachers: Teacher[] = [
  {
    id: '1',
    teacherNo: 'T001',
    name: '陈教授',
    gender: '男',
    age: 45,
    title: '教授',
    department: '计算机学院',
    position: '院长',
    phone: '13900139001',
    email: 'chenprof@school.edu.cn',
    address: '北京市海淀区',
    status: '在职',
    hireDate: '2005-09-01'
  },
  {
    id: '2',
    teacherNo: 'T002',
    name: '李副教授',
    gender: '女',
    age: 38,
    title: '副教授',
    department: '计算机学院',
    position: '系主任',
    phone: '13900139002',
    email: 'liassoc@school.edu.cn',
    address: '北京市朝阳区',
    status: '在职',
    hireDate: '2010-09-01'
  },
  {
    id: '3',
    teacherNo: 'T003',
    name: '王讲师',
    gender: '男',
    age: 32,
    title: '讲师',
    department: '计算机学院',
    position: '教师',
    phone: '13900139003',
    email: 'wanglect@school.edu.cn',
    address: '北京市海淀区',
    status: '休假',
    hireDate: '2015-09-01'
  },
  {
    id: '4',
    teacherNo: 'T004',
    name: '张教授',
    gender: '男',
    age: 52,
    title: '教授',
    department: '电子学院',
    position: '副院长',
    phone: '13900139004',
    email: 'zhangprof@school.edu.cn',
    address: '上海市浦东新区',
    status: '离职',
    hireDate: '2000-09-01'
  }
]

export const mockCourses: Course[] = [
  {
    id: '1',
    courseNo: 'CS101',
    name: '数据结构',
    teacherId: '1',
    teacherName: '陈教授',
    credit: 4,
    hours: 64,
    department: '计算机学院',
    maxStudents: 60,
    currentStudents: 58,
    status: '进行中',
    semester: '2024-2025学年第一学期',
    schedule: '周一1-2节, 周三3-4节'
  },
  {
    id: '2',
    courseNo: 'CS102',
    name: '算法设计与分析',
    teacherId: '2',
    teacherName: '李副教授',
    credit: 3,
    hours: 48,
    department: '计算机学院',
    maxStudents: 50,
    currentStudents: 45,
    status: '进行中',
    semester: '2024-2025学年第一学期',
    schedule: '周二5-6节, 周四7-8节'
  },
  {
    id: '3',
    courseNo: 'CS201',
    name: '操作系统',
    teacherId: '3',
    teacherName: '王讲师',
    credit: 4,
    hours: 64,
    department: '计算机学院',
    maxStudents: 60,
    currentStudents: 52,
    status: '未开始',
    semester: '2024-2025学年第二学期',
    schedule: '待定'
  },
  {
    id: '4',
    courseNo: 'EE101',
    name: '电路原理',
    teacherId: '4',
    teacherName: '张教授',
    credit: 3,
    hours: 48,
    department: '电子学院',
    maxStudents: 60,
    currentStudents: 55,
    status: '已结束',
    semester: '2023-2024学年第二学期',
    schedule: '已结束'
  }
]

export const mockNews: News[] = [
  {
    id: '1',
    title: '关于2024年秋季学期开学通知',
    content: '各位同学：根据学校安排，2024年秋季学期将于9月2日正式开学，请同学们提前做好返校准备...',
    category: '通知公告',
    author: '教务处',
    publishTime: '2024-08-15 10:00:00',
    viewCount: 1256,
    status: '已发布'
  },
  {
    id: '2',
    title: '我校成功举办第15届校园科技文化艺术节',
    content: '为丰富校园文化生活，提升学生综合素质，我校于近日成功举办了第15届校园科技文化艺术节...',
    category: '校园新闻',
    author: '宣传部',
    publishTime: '2024-08-10 14:30:00',
    viewCount: 2345,
    status: '已发布'
  },
  {
    id: '3',
    title: '2024年新生迎新活动安排',
    content: '为欢迎2024级新同学，学校将举办一系列迎新活动，包括开学典礼、新生见面会、校园参观等...',
    category: '活动通知',
    author: '学工处',
    publishTime: '2024-08-08 09:00:00',
    viewCount: 3456,
    status: '已发布'
  },
  {
    id: '4',
    title: '图书馆延长开放时间通知',
    content: '为满足同学们的学习需求，图书馆即日起延长开放时间，具体安排如下：周一至周五 7:00-22:00...',
    category: '通知公告',
    author: '图书馆',
    publishTime: '2024-08-05 16:00:00',
    viewCount: 567,
    status: '草稿'
  }
]

export const mockFeedbacks: Feedback[] = [
  {
    id: '1',
    title: '希望增加图书馆自习座位',
    content: '目前图书馆自习座位紧张，尤其是考试周期间，建议学校增加自习座位数量或开放更多自习区域。',
    type: '建议',
    userId: '1',
    userName: '张三',
    userType: '学生',
    createTime: '2024-08-12 15:30:00',
    status: '已处理',
    reply: '感谢您的建议！学校正在规划图书馆扩建项目，预计明年将增加更多自习座位。同时，我们将在近期开放教学楼部分教室作为临时自习室。',
    replyTime: '2024-08-15 10:00:00',
    replyUser: '图书馆管理员'
  },
  {
    id: '2',
    title: '食堂饭菜价格偏高',
    content: '最近发现食堂饭菜价格有所上涨，对于学生来说经济压力较大，希望学校能适当调整价格。',
    type: '投诉',
    userId: '2',
    userName: '李四',
    userType: '学生',
    createTime: '2024-08-14 12:45:00',
    status: '处理中',
    reply: undefined,
    replyTime: undefined,
    replyUser: undefined
  },
  {
    id: '3',
    title: '关于选课系统的问题',
    content: '选课系统在选课高峰期经常出现卡顿、闪退的情况，影响正常选课，希望能够优化系统性能。',
    type: '咨询',
    userId: '3',
    userName: '王五',
    userType: '学生',
    createTime: '2024-08-13 09:20:00',
    status: '待处理',
    reply: undefined,
    replyTime: undefined,
    replyUser: undefined
  }
]

export const mockDepartments: Department[] = [
  {
    id: '1',
    name: '计算机学院',
    parentId: '0',
    manager: '陈教授',
    description: '培养计算机相关专业人才',
    studentCount: 1200,
    teacherCount: 85,
    status: '启用'
  },
  {
    id: '2',
    name: '电子学院',
    parentId: '0',
    manager: '张教授',
    description: '培养电子工程相关专业人才',
    studentCount: 950,
    teacherCount: 72,
    status: '启用'
  },
  {
    id: '3',
    name: '机械学院',
    parentId: '0',
    manager: '刘教授',
    description: '培养机械工程相关专业人才',
    studentCount: 880,
    teacherCount: 65,
    status: '启用'
  },
  {
    id: '4',
    name: '管理学院',
    parentId: '0',
    manager: '王教授',
    description: '培养管理类专业人才',
    studentCount: 1100,
    teacherCount: 78,
    status: '禁用'
  }
]

export const mockClasses: Class[] = [
  {
    id: 'C001',
    classNo: '2021001',
    name: '计算机1班',
    grade: '2021级',
    department: '计算机学院',
    monitor: '张三',
    counselor: '李副教授',
    studentCount: 45,
    status: '正常'
  },
  {
    id: 'C002',
    classNo: '2021002',
    name: '计算机2班',
    grade: '2021级',
    department: '计算机学院',
    monitor: '王五',
    counselor: '李副教授',
    studentCount: 42,
    status: '正常'
  },
  {
    id: 'C003',
    classNo: '2020001',
    name: '电子工程1班',
    grade: '2020级',
    department: '电子学院',
    monitor: '赵六',
    counselor: '张教授',
    studentCount: 48,
    status: '正常'
  },
  {
    id: 'C004',
    classNo: '2019001',
    name: '机械工程1班',
    grade: '2019级',
    department: '机械学院',
    monitor: '孙七',
    counselor: '刘教授',
    studentCount: 50,
    status: '已结业'
  }
]

export const mockStats = {
  totalStudents: 4130,
  totalTeachers: 300,
  totalCourses: 85,
  totalClasses: 120,
  studentGrowth: 5.2,
  teacherGrowth: 3.8,
  courseGrowth: 8.5,
  classGrowth: 2.1,
  departments: [
    { name: '计算机学院', students: 1200, teachers: 85 },
    { name: '电子学院', students: 950, teachers: 72 },
    { name: '机械学院', students: 880, teachers: 65 },
    { name: '管理学院', students: 1100, teachers: 78 }
  ],
  monthlyEnrollment: [
    { month: '1月', students: 120, teachers: 15 },
    { month: '2月', students: 80, teachers: 10 },
    { month: '3月', students: 200, teachers: 25 },
    { month: '4月', students: 150, teachers: 20 },
    { month: '5月', students: 100, teachers: 12 },
    { month: '6月', students: 50, teachers: 8 },
    { month: '7月', students: 30, teachers: 5 },
    { month: '8月', students: 400, teachers: 40 },
    { month: '9月', students: 500, teachers: 55 },
    { month: '10月', students: 180, teachers: 22 },
    { month: '11月', students: 120, teachers: 15 },
    { month: '12月', students: 90, teachers: 12 }
  ],
  studentStatus: [
    { name: '在读', value: 3800, percent: 92 },
    { name: '休学', value: 150, percent: 3.6 },
    { name: '毕业', value: 120, percent: 2.9 },
    { name: '退学', value: 60, percent: 1.5 }
  ],
  teacherStatus: [
    { name: '在职', value: 250, percent: 83.3 },
    { name: '休假', value: 30, percent: 10 },
    { name: '离职', value: 20, percent: 6.7 }
  ],
  courseStatus: [
    { name: '未开始', value: 20, percent: 23.5 },
    { name: '进行中', value: 55, percent: 64.7 },
    { name: '已结束', value: 10, percent: 11.8 }
  ]
}
