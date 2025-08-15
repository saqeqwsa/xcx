// profile.js
Page({
  data: {
    userInfo: {
      nickName: '小明',
      avatarUrl: '/images/avatar.png',
      level: 'Lv.5',
      description: '坚持计划，成就更好的自己',
      totalDays: 45,
      completedPlans: 8,
      totalRewards: 12
    },
    menuItems: [
      {
        id: 1,
        title: '我的计划',
        description: '查看和管理我的所有计划',
        icon: 'list',
        color: '#667eea',
        url: '/pages/plan-detail/plan-detail'
      },
      {
        id: 2,
        title: '我的奖励',
        description: '查看已获得的奖励',
        icon: 'gift',
        color: '#ffa500',
        url: '/pages/rewards/rewards'
      },
      {
        id: 3,
        title: '数据统计',
        description: '查看详细的数据分析',
        icon: 'chart',
        color: '#00a870',
        url: '/pages/statistics/statistics'
      },
      {
        id: 4,
        title: '设置',
        description: '应用设置和偏好',
        icon: 'setting',
        color: '#8a2be2',
        url: '/pages/settings/settings'
      }
    ],
    achievements: [
      {
        id: 1,
        name: '初出茅庐',
        description: '完成第一个计划',
        icon: 'star',
        unlocked: true
      },
      {
        id: 2,
        name: '坚持不懈',
        description: '连续打卡7天',
        icon: 'fire',
        unlocked: true
      },
      {
        id: 3,
        name: '计划达人',
        description: '完成5个计划',
        icon: 'trophy',
        unlocked: true
      },
      {
        id: 4,
        name: '健身达人',
        description: '完成30天健身计划',
        icon: 'dumbbell',
        unlocked: false
      },
      {
        id: 5,
        name: '学习达人',
        description: '完成90天学习计划',
        icon: 'book',
        unlocked: false
      },
      {
        id: 6,
        name: '大师级',
        description: '完成10个计划',
        icon: 'crown',
        unlocked: false
      }
    ],
    statistics: [
      {
        label: '本周完成率',
        value: '85%',
        icon: 'chart',
        color: '#667eea',
        trend: 12
      },
      {
        label: '平均坚持天数',
        value: '6.5天',
        icon: 'calendar',
        color: '#00a870',
        trend: 8
      },
      {
        label: '任务完成数',
        value: '156',
        icon: 'check',
        color: '#ffa500',
        trend: -3
      },
      {
        label: '获得奖励数',
        value: '12',
        icon: 'gift',
        color: '#8a2be2',
        trend: 25
      }
    ]
  },

  onLoad() {
    this.loadUserInfo();
    this.loadUserData();
  },

  onShow() {
    // 页面显示时刷新数据
    this.loadUserData();
  },

  // 加载用户信息
  loadUserInfo() {
    // 从本地存储获取用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        userInfo: { ...this.data.userInfo, ...userInfo }
      });
    }
  },

  // 加载用户数据
  loadUserData() {
    // 模拟从服务器获取用户数据
    // 实际项目中应该调用云函数或API
    const userData = wx.getStorageSync('userData');
    if (userData) {
      this.setData({
        'userInfo.totalDays': userData.totalDays,
        'userInfo.completedPlans': userData.completedPlans,
        'userInfo.totalRewards': userData.totalRewards,
        achievements: userData.achievements,
        statistics: userData.statistics
      });
    }
  },

  // 点击菜单项
  onMenuClick(e) {
    const item = e.currentTarget.dataset.item;
    
    if (item.url) {
      wx.navigateTo({
        url: item.url
      });
    } else {
      wx.showToast({
        title: '功能开发中',
        icon: 'none'
      });
    }
  },

  // 点击成就
  onAchievementClick(e) {
    const achievement = e.currentTarget.dataset.achievement;
    
    if (achievement.unlocked) {
      wx.showModal({
        title: achievement.name,
        content: `恭喜你获得"${achievement.name}"成就！\n${achievement.description}`,
        showCancel: false
      });
    } else {
      wx.showModal({
        title: achievement.name,
        content: `继续努力，完成要求即可解锁"${achievement.name}"成就！\n${achievement.description}`,
        showCancel: false
      });
    }
  },

  // 查看全部成就
  onViewAllAchievements() {
    wx.navigateTo({
      url: '/pages/achievements/achievements'
    });
  },

  // 编辑用户信息
  onEditProfile() {
    wx.navigateTo({
      url: '/pages/profile-edit/profile-edit'
    });
  },

  // 分享页面
  onShareAppMessage() {
    return {
      title: `${this.data.userInfo.nickName}的个人中心 - 坚持计划`,
      path: '/pages/profile/profile',
      imageUrl: '/images/share-cover.png'
    };
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadUserInfo();
    this.loadUserData();
    
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
});
