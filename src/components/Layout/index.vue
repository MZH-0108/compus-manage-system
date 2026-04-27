<template>
  <el-container class="layout-container">
    <el-aside :width="sidebarWidth" class="layout-aside">
      <div class="logo">
        <el-icon :size="24" color="#409EFF"><School /></el-icon>
        <span v-show="!appStore.sidebarCollapsed" class="logo-text">智慧校园</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        :collapse-transition="false"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
        router
      >
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <template #title>首页</template>
        </el-menu-item>
        
        <el-sub-menu index="/student">
          <template #title>
            <el-icon><User /></el-icon>
            <span>学生管理</span>
          </template>
          <el-menu-item index="/student/list">学生列表</el-menu-item>
          <el-menu-item index="/student/score">成绩管理</el-menu-item>
          <el-menu-item index="/student/attendance">考勤管理</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/teacher">
          <template #title>
            <el-icon><Avatar /></el-icon>
            <span>教职工管理</span>
          </template>
          <el-menu-item index="/teacher/list">教师列表</el-menu-item>
          <el-menu-item index="/teacher/schedule">课程安排</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/teaching">
          <template #title>
            <el-icon><Reading /></el-icon>
            <span>教学教务</span>
          </template>
          <el-menu-item index="/teaching/course">课程管理</el-menu-item>
          <el-menu-item index="/teaching/class">班级管理</el-menu-item>
          <el-menu-item index="/teaching/department">院系管理</el-menu-item>
          <el-menu-item index="/teaching/timetable">课程表</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/campus">
          <template #title>
            <el-icon><OfficeBuilding /></el-icon>
            <span>校园事务</span>
          </template>
          <el-menu-item index="/campus/dormitory">宿舍管理</el-menu-item>
          <el-menu-item index="/campus/library">图书馆</el-menu-item>
          <el-menu-item index="/campus/equipment">设备管理</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/news">
          <template #title>
            <el-icon><Bell /></el-icon>
            <span>资讯公告</span>
          </template>
          <el-menu-item index="/news/list">公告列表</el-menu-item>
          <el-menu-item index="/news/publish">发布公告</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/feedback">
          <template #title>
            <el-icon><ChatDotRound /></el-icon>
            <span>留言反馈</span>
          </template>
          <el-menu-item index="/feedback/list">反馈列表</el-menu-item>
          <el-menu-item index="/feedback/submit">提交反馈</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/statistics">
          <template #title>
            <el-icon><DataAnalysis /></el-icon>
            <span>数据可视化</span>
          </template>
          <el-menu-item index="/statistics/overview">数据概览</el-menu-item>
          <el-menu-item index="/statistics/student">学生统计</el-menu-item>
          <el-menu-item index="/statistics/teacher">教师统计</el-menu-item>
          <el-menu-item index="/statistics/course">课程统计</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    
    <el-container>
      <el-header class="layout-header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="appStore.toggleSidebar">
            <Fold v-if="!appStore.sidebarCollapsed" />
            <Expand v-else />
          </el-icon>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
              {{ item.title }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <div class="user-info">
              <el-avatar :size="32" :src="appStore.currentUser?.avatar">
                <el-icon><UserFilled /></el-icon>
              </el-avatar>
              <span class="user-name">{{ appStore.currentUser?.name }}</span>
              <el-tag :type="userRoleType" size="small" effect="dark" class="user-role">
                {{ userRoleText }}
              </el-tag>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">
                  <el-icon><User /></el-icon>
                  个人信息
                </el-dropdown-item>
                <el-dropdown-item command="password">
                  <el-icon><Lock /></el-icon>
                  修改密码
                </el-dropdown-item>
                <el-dropdown-item divided command="logout">
                  <el-icon><SwitchButton /></el-icon>
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <el-main class="layout-main">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
          <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const sidebarWidth = computed(() => appStore.sidebarCollapsed ? '64px' : '220px')

const activeMenu = computed(() => route.path)

const breadcrumbs = computed(() => {
  const matched = route.matched.filter(item => item.meta?.title)
  return matched.map(item => ({
    path: item.path,
    title: item.meta?.title as string
  }))
})

const userRoleText = computed(() => {
  const roleMap: Record<string, string> = {
    admin: '管理员',
    teacher: '教师',
    student: '学生'
  }
  return roleMap[appStore.currentUser?.role || ''] || '用户'
})

const userRoleType = computed(() => {
  const typeMap: Record<string, string> = {
    admin: 'danger',
    teacher: 'primary',
    student: 'success'
  }
  return typeMap[appStore.currentUser?.role || ''] || 'info'
})

watch(() => route.path, () => {
  document.documentElement.scrollTop = 0
})

const handleCommand = (command: string) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      appStore.logout()
      router.push('/login')
      ElMessage.success('已退出登录')
    }).catch(() => {})
  } else if (command === 'profile') {
    ElMessage.info('个人信息功能开发中')
  } else if (command === 'password') {
    ElMessage.info('修改密码功能开发中')
  }
}
</script>

<style scoped lang="scss">
.layout-container {
  width: 100%;
  height: 100%;
}

.layout-aside {
  background-color: #304156;
  transition: width 0.3s;
  overflow: hidden;
  
  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #242f42;
    padding: 0 16px;
    
    .logo-text {
      margin-left: 12px;
      color: #fff;
      font-size: 16px;
      font-weight: bold;
      white-space: nowrap;
    }
  }
  
  :deep(.el-menu) {
    border-right: none;
    
    .el-sub-menu__title,
    .el-menu-item {
      &:hover {
        background-color: #263445;
      }
    }
    
    .is-active {
      background-color: #409EFF !important;
      color: #fff !important;
    }
  }
}

.layout-header {
  background-color: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  
  .header-left {
    display: flex;
    align-items: center;
    
    .collapse-btn {
      font-size: 20px;
      cursor: pointer;
      color: #5a5e66;
      transition: color 0.3s;
      margin-right: 20px;
      
      &:hover {
        color: #409EFF;
      }
    }
  }
  
  .header-right {
    .user-info {
      display: flex;
      align-items: center;
      cursor: pointer;
      
      .user-name {
        margin: 0 8px;
        color: #606266;
      }
      
      .user-role {
        margin-left: 4px;
      }
    }
  }
}

.layout-main {
  background-color: #f0f2f5;
  padding: 20px;
  overflow-y: auto;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
