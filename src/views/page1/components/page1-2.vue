<template>
  <header class="app-header">
    <!-- 左侧搜索区域 -->
    <div class="header-left">
      <img class="logo-icon" :src="getImageUrl('svg-10.svg')" alt="Logo" />
      <div class="search-wrapper">
        <el-input
          v-model="searchText"
          placeholder="搜索工号、姓名..."
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
    </div>

    <!-- 右侧用户信息与通知区域 -->
    <div class="header-right">
      <!-- 通知图标 -->
      <div class="notification-wrapper">
        <el-badge :value="3" class="notification-badge">
          <img
            class="notification-icon"
            :src="getImageUrl('i-6.svg')"
            alt="通知"
          />
        </el-badge>
      </div>

      <!-- 用户信息 -->
      <div class="user-profile">
        <img class="profile-icon" :src="getImageUrl('div-54.svg')" alt="图标" />
        <div class="user-info">
          <el-avatar :size="32" class="user-avatar">张</el-avatar>
          <span class="user-name">张经理</span>
          <img class="dropdown-icon" :src="getImageUrl('i-5.svg')" alt="下拉" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { Search } from "@element-plus/icons-vue";

// 动态导入图片资源
const svgModules = import.meta.glob("/src/assets/page1/*.svg", { eager: true });

const getImageUrl = (filename) => {
  const key = `/src/assets/page1/${filename}`;
  const module = svgModules[key];

  if (!module) {
    console.warn(`[Image Warning] 找不到图片：${key}`);
    return "";
  }

  return module.default || module;
};

// 响应式数据
const searchText = ref("");
</script>

<style lang="scss" scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 66px;
  padding: 12px 24px;
  background: #ffffff;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  width: 100%;
  box-sizing: border-box;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;

  .logo-icon {
    width: 14px;
    height: 16px;
    flex-shrink: 0;
  }

  .search-wrapper {
    width: 256px;

    :deep(.el-input__wrapper) {
      border-radius: 12px;
      padding: 8px 16px;
      background-color: #ffffff;
      border: 1px solid #d1d5db;
      box-shadow: none;
      padding-left: 40px; // 为图标留出空间
    }

    :deep(.el-input__inner) {
      color: #374151;
      font-family: "Roboto";
      font-size: 16px;
      line-height: 24px;
      font-weight: 400;

      &::placeholder {
        color: #9ca3af;
      }
    }

    // 调整前缀图标位置
    :deep(.el-input__prefix) {
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
    }
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 24px;

  .notification-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 32px;
    position: relative;

    .notification-icon {
      width: 17.5px;
      height: 28px;
      cursor: pointer;
    }

    .notification-badge {
      :deep(.el-badge__content) {
        background-color: #ef4444;
        border: none;
        width: 20px;
        height: 20px;
        line-height: 20px;
        border-radius: 10px;
        font-size: 12px;
        padding: 0;
        position: absolute;
        top: -5px;
        left: 2.5px;
      }
    }
  }

  .user-profile {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    .profile-icon {
      width: 20px;
      height: 28px;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;

      .user-avatar {
        background-color: #0052d9;
        color: #ffffff;
        font-weight: 600;
        font-size: 16px;
        flex-shrink: 0;
      }

      .user-name {
        color: #374151;
        font-family: "Roboto";
        font-size: 16px;
        line-height: 24px;
        font-weight: 400;
        white-space: nowrap;
      }

      .dropdown-icon {
        width: 14px;
        height: 20px;
      }
    }
  }
}
</style>
