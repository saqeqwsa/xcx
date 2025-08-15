# 坚持计划小程序

一个帮助用户制定和坚持计划的小程序，使用TDesign组件库构建，具有现代化的UI设计和完整的用户体验。

## 项目特性

- 🎯 **计划管理** - 创建、编辑、跟踪各种类型的计划
- 📊 **进度追踪** - 实时显示计划完成进度和统计数据
- 🏆 **奖励系统** - 完成任务获得奖励，激励用户坚持
- 📱 **现代化UI** - 使用TDesign组件库，界面美观易用
- 🔄 **数据同步** - 支持云端数据备份和同步
- 📈 **数据统计** - 详细的数据分析和可视化

## 页面结构

### 主要页面
- **首页** (`pages/index/`) - 计划概览、今日进度、快速操作
- **计划详情** (`pages/plan-detail/`) - 计划详细信息、任务列表、统计数据
- **任务执行** (`pages/task-execution/`) - 任务执行界面、进度追踪、激励语
- **奖励中心** (`pages/rewards/`) - 奖励展示、分类管理、推荐奖励
- **个人中心** (`pages/profile/`) - 用户信息、成就展示、数据统计
- **设置** (`pages/settings/`) - 应用设置、通知设置、隐私设置

### 技术栈
- **框架**: 微信小程序原生开发
- **UI组件**: TDesign Miniprogram
- **样式**: WXSS + CSS Grid/Flexbox
- **数据存储**: 微信小程序本地存储 + 云开发

## 安装和使用

### 1. 安装TDesign组件库

```bash
# 在miniprogram目录下安装
cd miniprogram
npm install tdesign-miniprogram
```

### 2. 构建npm包

在微信开发者工具中：
1. 点击"工具" -> "构建npm"
2. 等待构建完成

### 3. 配置云开发环境

在 `miniprogram/app.js` 中配置云开发环境ID：

```javascript
wx.cloud.init({
  env: 'your-env-id',
  traceUser: true
})
```

### 4. 运行项目

1. 在微信开发者工具中打开项目
2. 确保已配置AppID
3. 点击"编译"运行项目

## 项目结构

```
miniprogram/
├── pages/                    # 页面目录
│   ├── index/               # 首页
│   ├── plan-detail/         # 计划详情页
│   ├── task-execution/      # 任务执行页
│   ├── rewards/             # 奖励中心
│   ├── profile/             # 个人中心
│   └── settings/            # 设置页面
├── components/              # 自定义组件
├── images/                  # 图片资源
├── app.js                   # 应用入口
├── app.json                 # 应用配置
├── app.wxss                 # 全局样式
└── package.json             # 依赖配置
```

## 功能说明

### 计划管理
- 支持多种计划类型（健身、学习、工作、生活习惯）
- 可设置计划时长、任务内容、完成条件
- 实时进度追踪和统计

### 任务执行
- 任务计时和进度显示
- 暂停/继续功能
- 激励语动态更新
- 任务完成确认

### 奖励系统
- 任务完成奖励
- 连续打卡奖励
- 成就系统
- 推荐奖励展示

### 数据统计
- 完成率统计
- 坚持天数统计
- 趋势分析
- 个人成就展示

## 开发指南

### 添加新页面

1. 在 `pages/` 目录下创建新页面文件夹
2. 创建 `.wxml`、`.wxss`、`.js`、`.json` 文件
3. 在 `app.json` 中添加页面路径
4. 配置页面组件和样式

### 使用TDesign组件

```xml
<!-- 在.json文件中引入组件 -->
{
  "usingComponents": {
    "t-button": "tdesign-miniprogram/button/button",
    "t-text": "tdesign-miniprogram/text/text"
  }
}

<!-- 在.wxml中使用组件 -->
<t-button theme="primary" bind:click="onClick">按钮</t-button>
<t-text variant="h1">标题文本</t-text>
```

### 数据管理

项目使用本地存储管理数据，主要数据结构：

```javascript
// 用户信息
wx.setStorageSync('userInfo', {
  nickName: '用户名',
  avatarUrl: '头像地址',
  level: '等级'
});

// 计划数据
wx.setStorageSync('activePlans', [
  {
    id: 1,
    name: '计划名称',
    status: '进行中',
    progress: 50
  }
]);

// 进度数据
wx.setStorageSync('progress_2024-01-01', {
  completed: 3,
  total: 4,
  progress: 75
});
```

## 部署说明

### 小程序发布

1. 在微信开发者工具中点击"上传"
2. 填写版本号和项目备注
3. 提交审核
4. 审核通过后发布

### 云函数部署

```bash
# 部署云函数
cd cloudfunctions/quickstartFunctions
npm install
# 在微信开发者工具中右键选择"上传并部署"
```

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 项目主页: [GitHub Repository]
- 问题反馈: [Issues]
- 邮箱: feedback@example.com

---

**坚持计划，成就更好的自己！** 💪

