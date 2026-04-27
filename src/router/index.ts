import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Layout from '@/components/Layout/index.vue'
import { useAppStore } from '@/store'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login/index.vue'),
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register/index.vue'),
    meta: { title: '注册', requiresAuth: false }
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard/index.vue'),
        meta: { title: '首页', icon: 'HomeFilled' }
      }
    ]
  },
  {
    path: '/student',
    component: Layout,
    redirect: '/student/list',
    meta: { title: '学生管理', icon: 'User' },
    children: [
      {
        path: 'list',
        name: 'StudentList',
        component: () => import('@/views/Student/List.vue'),
        meta: { title: '学生列表' }
      },
      {
        path: 'score',
        name: 'StudentScore',
        component: () => import('@/views/Student/Score.vue'),
        meta: { title: '成绩管理' }
      },
      {
        path: 'attendance',
        name: 'StudentAttendance',
        component: () => import('@/views/Student/Attendance.vue'),
        meta: { title: '考勤管理' }
      }
    ]
  },
  {
    path: '/teacher',
    component: Layout,
    redirect: '/teacher/list',
    meta: { title: '教职工管理', icon: 'Avatar' },
    children: [
      {
        path: 'list',
        name: 'TeacherList',
        component: () => import('@/views/Teacher/List.vue'),
        meta: { title: '教师列表' }
      },
      {
        path: 'schedule',
        name: 'TeacherSchedule',
        component: () => import('@/views/Teacher/Schedule.vue'),
        meta: { title: '课程安排' }
      }
    ]
  },
  {
    path: '/teaching',
    component: Layout,
    redirect: '/teaching/course',
    meta: { title: '教学教务', icon: 'Reading' },
    children: [
      {
        path: 'course',
        name: 'TeachingCourse',
        component: () => import('@/views/Teaching/Course.vue'),
        meta: { title: '课程管理' }
      },
      {
        path: 'class',
        name: 'TeachingClass',
        component: () => import('@/views/Teaching/Class.vue'),
        meta: { title: '班级管理' }
      },
      {
        path: 'department',
        name: 'TeachingDepartment',
        component: () => import('@/views/Teaching/Department.vue'),
        meta: { title: '院系管理' }
      },
      {
        path: 'timetable',
        name: 'TeachingTimetable',
        component: () => import('@/views/Teaching/Timetable.vue'),
        meta: { title: '课程表' }
      }
    ]
  },
  {
    path: '/campus',
    component: Layout,
    redirect: '/campus/dormitory',
    meta: { title: '校园事务', icon: 'OfficeBuilding' },
    children: [
      {
        path: 'dormitory',
        name: 'CampusDormitory',
        component: () => import('@/views/Campus/Dormitory.vue'),
        meta: { title: '宿舍管理' }
      },
      {
        path: 'library',
        name: 'CampusLibrary',
        component: () => import('@/views/Campus/Library.vue'),
        meta: { title: '图书馆' }
      },
      {
        path: 'equipment',
        name: 'CampusEquipment',
        component: () => import('@/views/Campus/Equipment.vue'),
        meta: { title: '设备管理' }
      }
    ]
  },
  {
    path: '/news',
    component: Layout,
    redirect: '/news/list',
    meta: { title: '资讯公告', icon: 'Bell' },
    children: [
      {
        path: 'list',
        name: 'NewsList',
        component: () => import('@/views/News/List.vue'),
        meta: { title: '公告列表' }
      },
      {
        path: 'publish',
        name: 'NewsPublish',
        component: () => import('@/views/News/Publish.vue'),
        meta: { title: '发布公告' }
      }
    ]
  },
  {
    path: '/feedback',
    component: Layout,
    redirect: '/feedback/list',
    meta: { title: '留言反馈', icon: 'ChatDotRound' },
    children: [
      {
        path: 'list',
        name: 'FeedbackList',
        component: () => import('@/views/Feedback/List.vue'),
        meta: { title: '反馈列表' }
      },
      {
        path: 'submit',
        name: 'FeedbackSubmit',
        component: () => import('@/views/Feedback/Submit.vue'),
        meta: { title: '提交反馈' }
      }
    ]
  },
  {
    path: '/statistics',
    component: Layout,
    redirect: '/statistics/overview',
    meta: { title: '数据可视化', icon: 'DataAnalysis' },
    children: [
      {
        path: 'overview',
        name: 'StatisticsOverview',
        component: () => import('@/views/Statistics/Overview.vue'),
        meta: { title: '数据概览' }
      },
      {
        path: 'student',
        name: 'StatisticsStudent',
        component: () => import('@/views/Statistics/Student.vue'),
        meta: { title: '学生统计' }
      },
      {
        path: 'teacher',
        name: 'StatisticsTeacher',
        component: () => import('@/views/Statistics/Teacher.vue'),
        meta: { title: '教师统计' }
      },
      {
        path: 'course',
        name: 'StatisticsCourse',
        component: () => import('@/views/Statistics/Course.vue'),
        meta: { title: '课程统计' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 智慧校园综合管理平台` : '智慧校园综合管理平台'
  
  const appStore = useAppStore()
  const requiresAuth = to.meta.requiresAuth !== false
  
  if (requiresAuth && !appStore.currentUser) {
    next('/login')
  } else if ((to.path === '/login' || to.path === '/register') && appStore.currentUser) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
