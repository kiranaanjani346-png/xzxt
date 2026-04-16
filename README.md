# 薪酬管理系统

## 项目说明

这是一个完整的薪酬管理系统，包含前端（Vue 3 + Element Plus）和后端（Spring Boot + MyBatis + MySQL）。

## 环境要求

### 前端
- Node.js 16+
- npm 或 yarn

### 后端
- JDK 17+
- Maven 3.6+
- MySQL 8.0+

## 数据库配置

### 1. 创建数据库并导入数据

在MySQL中执行以下SQL文件：
```bash
mysql -u root -p < backend/src/main/resources/schema.sql
```

或者手动执行：
1. 登录MySQL：`mysql -u root -p`
2. 执行SQL文件内容创建数据库和表
3. 插入测试数据

### 2. 修改数据库配置

编辑 `backend/src/main/resources/application.yml`，修改数据库连接信息：
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/salary_db?useUnicode=true&characterEncoding=utf8&useSSL=false&serverTimezone=Asia/Shanghai
    username: root  # 修改为你的MySQL用户名
    password: root  # 修改为你的MySQL密码
```

## 启动步骤

### 1. 启动后端

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

后端将在 http://localhost:8080 启动

### 2. 启动前端

前端已经在运行，访问：http://localhost:3004

如果需要重新启动：
```bash
npm run dev
```

## 功能说明

### 首页
- 在册人数统计
- 本月薪酬总额
- 已发放人数进度
- 组织分布概览
- 常用功能快捷入口
- 组织人员结构饼图
- 系统公告

### 薪酬管理页面
- 支持按手机号码、姓名、区域搜索
- 完整的薪酬信息表格展示
- 分页功能
- 数据来自MySQL数据库

## API接口

### 查询薪酬列表
- 接口：GET /api/salary/list
- 参数：
  - phone: 手机号码（可选）
  - name: 姓名（可选）
  - area: 区域（可选）
  - pageNum: 页码（默认1）
  - pageSize: 每页条数（默认20）

## 项目结构

```
.
├── backend/                    # 后端项目
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/salary/
│   │   │   │   ├── controller/    # 控制器
│   │   │   │   ├── service/       # 业务层
│   │   │   │   ├── mapper/        # 数据访问层
│   │   │   │   ├── entity/        # 实体类
│   │   │   │   └── dto/           # 数据传输对象
│   │   │   └── resources/
│   │   │       ├── mapper/        # MyBatis XML
│   │   │       ├── application.yml
│   │   │       └── schema.sql     # 数据库脚本
│   └── pom.xml
├── src/                        # 前端项目
│   ├── views/
│   │   ├── page1/             # 首页
│   │   └── salary/            # 薪酬管理页面
│   ├── router/                # 路由配置
│   └── assets/                # 静态资源
└── package.json
```

## 注意事项

1. 确保MySQL服务已启动
2. 确保数据库用户名和密码配置正确
3. 后端必须先启动，前端才能正常获取数据
4. 如果遇到跨域问题，后端已配置CORS允许所有来源
