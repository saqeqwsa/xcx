// rewards.js
Page({
  data: {
    totalRewards: 12,
    thisMonthRewards: 3,
    availableRewards: 2,
    rewardCategories: [
      {
        id: 1,
        name: '任务奖励',
        icon: 'gift',
        color: '#667eea',
        count: 8
      },
      {
        id: 2,
        name: '成就奖励',
        icon: 'trophy',
        color: '#ffa500',
        count: 3
      },
      {
        id: 3,
        name: '连续奖励',
        icon: 'star',
        color: '#00a870',
        count: 1
      },
      {
        id: 4,
        name: '特殊奖励',
        icon: 'diamond',
        color: '#8a2be2',
        count: 2
      }
    ],
    recentRewards: [
      {
        id: 1,
        title: '完成健身计划',
        description: '获得兼职任务：数据标注',
        time: '2小时前',
        status: '已领取',
        icon: 'gift',
        color: '#667eea'
      },
      {
        id: 2,
        title: '连续打卡7天',
        description: '获得学习资料包',
        time: '1天前',
        status: '待领取',
        icon: 'star',
        color: '#ffa500'
      },
      {
        id: 3,
        title: '完成编程学习',
        description: '获得在线课程优惠券',
        time: '3天前',
        status: '已领取',
        icon: 'trophy',
        color: '#00a870'
      }
    ],
    recommendedRewards: [
      {
        id: 1,
        title: '30天健身挑战',
        description: '完成30天健身计划，获得丰厚奖励',
        requirement: '连续健身30天',
        icon: 'gift',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      },
      {
        id: 2,
        title: '编程大师',
        description: '完成90天编程学习，成为编程高手',
        requirement: '完成90天学习计划',
        icon: 'code',
        gradient: 'linear-gradient(135deg, #ffa500 0%, #ff6b35 100%)'
      }
    ]
  },

  onLoad() {
    this.loadRewardData();
  },

  onShow() {
    // 页面显示时刷新数据
    this.loadRewardData();
  },

  // 加载奖励数据
  loadRewardData() {
    // 模拟从服务器获取奖励数据
    // 实际项目中应该调用云函数或API
    const rewardData = wx.getStorageSync('rewardData');
    if (rewardData) {
      this.setData({
        totalRewards: rewardData.totalRewards,
        thisMonthRewards: rewardData.thisMonthRewards,
        availableRewards: rewardData.availableRewards,
        recentRewards: rewardData.recentRewards
      });
    }
  },

  // 点击奖励分类
  onCategoryClick(e) {
    const category = e.currentTarget.dataset.category;
    wx.navigateTo({
      url: `/pages/rewards/rewards?category=${category.id}&name=${category.name}`
    });
  },

  // 点击奖励项
  onRewardClick(e) {
    const reward = e.currentTarget.dataset.reward;
    
    if (reward.status === '待领取') {
      this.claimReward(reward);
    } else {
      wx.showModal({
        title: reward.title,
        content: reward.description,
        showCancel: false
      });
    }
  },

  // 领取奖励
  claimReward(reward) {
    wx.showModal({
      title: '领取奖励',
      content: `确定要领取"${reward.title}"吗？`,
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '正在领取...'
          });

          setTimeout(() => {
            wx.hideLoading();
            wx.showToast({
              title: '领取成功！',
              icon: 'success'
            });

            // 更新奖励状态
            const recentRewards = this.data.recentRewards.map(item => {
              if (item.id === reward.id) {
                return { ...item, status: '已领取' };
              }
              return item;
            });

            this.setData({
              recentRewards: recentRewards,
              availableRewards: Math.max(0, this.data.availableRewards - 1)
            });

            // 保存到本地存储
            wx.setStorageSync('rewardData', {
              totalRewards: this.data.totalRewards,
              thisMonthRewards: this.data.thisMonthRewards,
              availableRewards: this.data.availableRewards,
              recentRewards: recentRewards
            });
          }, 1000);
        }
      }
    });
  },

  // 点击推荐奖励
  onRecommendedClick(e) {
    const reward = e.currentTarget.dataset.reward;
    wx.showModal({
      title: reward.title,
      content: `${reward.description}\n\n要求：${reward.requirement}`,
      confirmText: '开始挑战',
      success: (res) => {
        if (res.confirm) {
          // 跳转到相应的计划页面
          wx.navigateTo({
            url: `/pages/plan-detail/plan-detail?type=${reward.title}&mode=create`
          });
        }
      }
    });
  },

  // 查看全部奖励
  onViewAll() {
    wx.navigateTo({
      url: '/pages/rewards/rewards?view=all'
    });
  },

  // 分享页面
  onShareAppMessage() {
    return {
      title: '我的奖励中心 - 坚持计划',
      path: '/pages/rewards/rewards',
      imageUrl: '/images/share-cover.png'
    };
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadRewardData();
    
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
});
