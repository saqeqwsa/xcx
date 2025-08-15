// index.js
Page({
  data: {
    userName: '小明',
    todayProgress: 75,
    completedTasks: 3,
    totalTasks: 4,
    remainingTasks: 1,
    activePlans: [
      {
        id: 1,
        name: '每日健身计划',
        status: '进行中',
        currentDay: 7,
        totalDays: 30,
        progress: 23
      },
      {
        id: 2,
        name: '学习编程',
        status: '进行中',
        currentDay: 15,
        totalDays: 90,
        progress: 17
      }
    ],
    recentReward: {
      title: '完成健身计划',
      description: '获得兼职任务：数据标注',
      time: '2小时前'
    }
  },

  onLoad() {
    this.loadUserData();
    this.loadTodayProgress();
    this.loadActivePlans();
    this.loadRecentReward();
  },

  onShow() {
    // 页面显示时刷新数据
    this.loadTodayProgress();
  },

  // 加载用户数据
  loadUserData() {
    // 这里可以从本地存储或云数据库获取用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        userName: userInfo.nickName || '小明'
      });
    }
  },

  // 加载今日进度
  loadTodayProgress() {
    // 模拟从服务器获取今日进度数据
    // 实际项目中应该调用云函数或API
    const today = new Date().toDateString();
    const progressData = wx.getStorageSync(`progress_${today}`);
    
    if (progressData) {
      this.setData({
        todayProgress: progressData.progress,
        completedTasks: progressData.completed,
        totalTasks: progressData.total,
        remainingTasks: progressData.total - progressData.completed
      });
    }
  },

  // 加载进行中的计划
  loadActivePlans() {
    // 模拟从服务器获取计划数据
    // 实际项目中应该调用云函数或API
    const plans = wx.getStorageSync('activePlans');
    if (plans) {
      this.setData({
        activePlans: plans
      });
    }
  },

  // 加载最近奖励
  loadRecentReward() {
    // 模拟从服务器获取奖励数据
    // 实际项目中应该调用云函数或API
    const reward = wx.getStorageSync('recentReward');
    if (reward) {
      this.setData({
        recentReward: reward
      });
    }
  },

  // 点击计划项
  onPlanClick(e) {
    const plan = e.currentTarget.dataset.plan;
    wx.navigateTo({
      url: `/pages/plan-detail/plan-detail?id=${plan.id}`
    });
  },

  // 创建新计划
  onCreatePlan() {
    wx.showActionSheet({
      itemList: ['健身计划', '学习计划', '工作计划', '生活习惯'],
      success: (res) => {
        const planTypes = ['健身计划', '学习计划', '工作计划', '生活习惯'];
        const selectedType = planTypes[res.tapIndex];
        
        wx.navigateTo({
          url: `/pages/plan-detail/plan-detail?type=${selectedType}&mode=create`
        });
      }
    });
  },

  // 查看任务
  onViewTasks() {
    wx.navigateTo({
      url: '/pages/task-execution/task-execution'
    });
  },

  // 点击奖励
  onRewardClick() {
    wx.navigateTo({
      url: '/pages/rewards/rewards'
    });
  },

  // 分享页面
  onShareAppMessage() {
    return {
      title: '坚持计划，成就更好的自己',
      path: '/pages/index/index',
      imageUrl: '/images/share-cover.png'
    };
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadTodayProgress();
    this.loadActivePlans();
    this.loadRecentReward();
    
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
});
