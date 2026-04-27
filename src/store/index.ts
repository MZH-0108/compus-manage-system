import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Student, Teacher, Course, News, Feedback, Department, Class } from '@/types'
import {
  mockStudents,
  mockTeachers,
  mockCourses,
  mockNews,
  mockFeedbacks,
  mockDepartments,
  mockClasses,
  mockStats
} from '@/mock'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const currentUser = ref<{
    id: string
    username: string
    name: string
    role: 'admin' | 'teacher' | 'student'
    avatar?: string
  } | null>(null)

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const login = (username: string, _password: string) => {
    if (username === 'admin') {
      currentUser.value = {
        id: 'admin001',
        username: 'admin',
        name: '系统管理员',
        role: 'admin',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
      }
    } else if (username === 'teacher') {
      currentUser.value = {
        id: 'T001',
        username: 'teacher',
        name: '陈教授',
        role: 'teacher',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
      }
    } else {
      currentUser.value = {
        id: '1',
        username: 'student',
        name: '张三',
        role: 'student',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
      }
    }
    return true
  }

  const logout = () => {
    currentUser.value = null
  }

  return {
    sidebarCollapsed,
    currentUser,
    toggleSidebar,
    login,
    logout
  }
})

export const useStudentStore = defineStore('student', () => {
  const students = ref<Student[]>([...mockStudents])

  const addStudent = (student: Omit<Student, 'id'>) => {
    const newId = String(students.value.length + 1)
    students.value.push({
      ...student,
      id: newId
    })
    return true
  }

  const updateStudent = (id: string, student: Partial<Student>) => {
    const index = students.value.findIndex(s => s.id === id)
    if (index !== -1) {
      students.value[index] = { ...students.value[index], ...student }
      return true
    }
    return false
  }

  const deleteStudent = (id: string) => {
    const index = students.value.findIndex(s => s.id === id)
    if (index !== -1) {
      students.value.splice(index, 1)
      return true
    }
    return false
  }

  return {
    students,
    addStudent,
    updateStudent,
    deleteStudent
  }
})

export const useTeacherStore = defineStore('teacher', () => {
  const teachers = ref<Teacher[]>([...mockTeachers])

  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    const newId = String(teachers.value.length + 1)
    teachers.value.push({
      ...teacher,
      id: newId
    })
    return true
  }

  const updateTeacher = (id: string, teacher: Partial<Teacher>) => {
    const index = teachers.value.findIndex(t => t.id === id)
    if (index !== -1) {
      teachers.value[index] = { ...teachers.value[index], ...teacher }
      return true
    }
    return false
  }

  const deleteTeacher = (id: string) => {
    const index = teachers.value.findIndex(t => t.id === id)
    if (index !== -1) {
      teachers.value.splice(index, 1)
      return true
    }
    return false
  }

  return {
    teachers,
    addTeacher,
    updateTeacher,
    deleteTeacher
  }
})

export const useCourseStore = defineStore('course', () => {
  const courses = ref<Course[]>([...mockCourses])

  const addCourse = (course: Omit<Course, 'id'>) => {
    const newId = String(courses.value.length + 1)
    courses.value.push({
      ...course,
      id: newId
    })
    return true
  }

  const updateCourse = (id: string, course: Partial<Course>) => {
    const index = courses.value.findIndex(c => c.id === id)
    if (index !== -1) {
      courses.value[index] = { ...courses.value[index], ...course }
      return true
    }
    return false
  }

  const deleteCourse = (id: string) => {
    const index = courses.value.findIndex(c => c.id === id)
    if (index !== -1) {
      courses.value.splice(index, 1)
      return true
    }
    return false
  }

  return {
    courses,
    addCourse,
    updateCourse,
    deleteCourse
  }
})

export const useNewsStore = defineStore('news', () => {
  const newsList = ref<News[]>([...mockNews])

  const addNews = (news: Omit<News, 'id'>) => {
    const newId = String(newsList.value.length + 1)
    newsList.value.push({
      ...news,
      id: newId
    })
    return true
  }

  const updateNews = (id: string, news: Partial<News>) => {
    const index = newsList.value.findIndex(n => n.id === id)
    if (index !== -1) {
      newsList.value[index] = { ...newsList.value[index], ...news }
      return true
    }
    return false
  }

  const deleteNews = (id: string) => {
    const index = newsList.value.findIndex(n => n.id === id)
    if (index !== -1) {
      newsList.value.splice(index, 1)
      return true
    }
    return false
  }

  return {
    newsList,
    addNews,
    updateNews,
    deleteNews
  }
})

export const useFeedbackStore = defineStore('feedback', () => {
  const feedbacks = ref<Feedback[]>([...mockFeedbacks])

  const addFeedback = (feedback: Omit<Feedback, 'id' | 'status' | 'createTime'>) => {
    const newId = String(feedbacks.value.length + 1)
    feedbacks.value.push({
      ...feedback,
      id: newId,
      status: '待处理',
      createTime: new Date().toLocaleString()
    })
    return true
  }

  const replyFeedback = (id: string, reply: string, replyUser: string) => {
    const index = feedbacks.value.findIndex(f => f.id === id)
    if (index !== -1) {
      feedbacks.value[index].status = '已处理'
      feedbacks.value[index].reply = reply
      feedbacks.value[index].replyUser = replyUser
      feedbacks.value[index].replyTime = new Date().toLocaleString()
      return true
    }
    return false
  }

  const updateStatus = (id: string, status: Feedback['status']) => {
    const index = feedbacks.value.findIndex(f => f.id === id)
    if (index !== -1) {
      feedbacks.value[index].status = status
      return true
    }
    return false
  }

  return {
    feedbacks,
    addFeedback,
    replyFeedback,
    updateStatus
  }
})

export const useDepartmentStore = defineStore('department', () => {
  const departments = ref<Department[]>([...mockDepartments])
  const classes = ref<Class[]>([...mockClasses])

  return {
    departments,
    classes
  }
})

export const useStatsStore = defineStore('stats', () => {
  const stats = ref(mockStats)

  return {
    stats
  }
})
