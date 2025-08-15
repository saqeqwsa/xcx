// plan-detail.js
Page({
  data: {
    planId: null,
    planDetail: {
      id: 1,
      name: '每日健身计划',
      description: '坚持30天，养成健康生活习惯',
      currentDay: 7,
      totalDays: 30,
      remainingDays: 23,
      progress: 23,
      reward: {
        title: '兼职任务：数据标注',
        description: '完成30天计划即可获得'
      }
    },
    todayTasks: [
      {
        id: 1,
        title: '晨跑30分钟',
        time: '6:00 - 6:30',
        status: '已完成',
        icon: 'check',
        detail1: '消耗热量: 200卡',
        detail2: '距离: 3.2km'
      },
      {
        id: 2,
        title: '力量训练',
        time: '19:00 - 20:00',
        status: '进行中',
        icon: 'dumbbell',
        detail1: '训练部位: 胸肌、背肌',
        detail2: '组数: 4组'
      },
      {
        id: 3,
        title: '拉伸放松',
        time: '20:00 - 20:15',
        status: '待完成',
        icon: 'time',
        detail1: '拉伸部位: 全身',
        detail2: '时长: 15分钟'
      }
    ],
    planStats: [
      {
        label: '连续天数',
        value: '7',
        color: '#0052d9'
      },
      {
        label: '完成任务',
        value: '21',
        color: '#00a870'
      },
      {
        label: '完成率',
        value: '85%',
        color: '#8a2be2'
      },
      {
        label: '获得奖励',
        value: '3',
        color: '#ff6b35'
      }
    ]
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        planId: options.id
      });
      this.loadPlanDetail(options.id);
    }
    
    if (options.type && options.mode === 'create') {
      this.initNewPlan(options.type);
    }
  },

  // 加载计划详情
  loadPlanDetail(planId) {
    // 模拟从服务器获取计划详情
    // 实际项目中应该调用云函数或API
    const planDetail = wx.getStorageSync(`plan_${planId}`);
    if (planDetail) {
      this.setData({
        planDetail: planDetail
      });
    }
  },

  // 初始化新计划
  initNewPlan(type) {
    const planTypes = {
      '健身计划': {
        name: '每日健身计划',
        description: '坚持30天，养成健康生活习惯',
        totalDays: 30
      },
      '学习计划': {
        name: '学习编程',
        description: '每天学习编程知识，提升技能',
        totalDays: 90
      },
      '工作计划': {
        name: '工作效率提升',
        description: '优化工作流程，提高效率',
        totalDays: 60
      },
      '生活习惯': {
        name: '早睡早起',
        description: '养成健康的作息习惯',
        totalDays: 21
      }
    };

    const planConfig = planTypes[type];
    if (planConfig) {
      this.setData({
        planDetail: {
          ...this.data.planDetail,
          ...planConfig,
          currentDay: 0,
          remainingDays: planConfig.totalDays,
          progress: 0
        }
      });
    }
  },

  // 返回上一页
  onBack() {
    wx.navigateBack();
  },

  // 更多操作
  onMore() {
    wx.showActionSheet({
      itemList: ['分享计划', '删除计划', '暂停计划'],
      success: (res) => {
        const actions = ['分享计划', '删除计划', '暂停计划'];
        const selectedAction = actions[res.tapIndex];
        
        switch (selectedAction) {
          case '分享计划':
            this.sharePlan();
            break;
          case '删除计划':
            this.deletePlan();
            break;
          case '暂停计划':
            this.pausePlan();
            break;
        }
      }
    });
  },

  // 点击任务
  onTaskClick(e) {
    const task = e.currentTarget.dataset.task;
    wx.navigateTo({
      url: `/pages/task-execution/task-execution?taskId=${task.id}&planId=${this.data.planId}`
    });
  },

  // 编辑计划
  onEditPlan() {
    wx.navigateTo({
      url: `/pages/plan-detail/plan-detail?planId=${this.data.planId}&mode=edit`
    });
  },

  // 开始任务
  onStartTask() {
    const pendingTasks = this.data.todayTasks.filter(task => task.status === '待完成');
    if (pendingTasks.length > 0) {
      wx.navigateTo({
        url: `/pages/task-execution/task-execution?planId=${this.data.planId}`
      });
    } else {
      wx.showToast({
        title: '今日任务已完成',
        icon: 'success'
      });
    }
  },

  // 分享计划
  sharePlan() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },

  // 删除计划
  deletePlan() {
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个计划吗？删除后无法恢复。',
      success: (res) => {
        if (res.confirm) {
          // 实际项目中应该调用云函数删除数据
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      }
    });
  },

  // 暂停计划
  pausePlan() {
    wx.showModal({
      title: '暂停计划',
      content: '确定要暂停这个计划吗？',
      success: (res) => {
        if (res.confirm) {
          // 实际项目中应该调用云函数更新计划状态
          wx.showToast({
            title: '计划已暂停',
            icon: 'success'
          });
        }
      }
    });
  },

  // 分享页面
  onShareAppMessage() {
    return {
      title: `${this.data.planDetail.name} - 坚持计划`,
      path: `/pages/plan-detail/plan-detail?id=${this.data.planId}`,
      imageUrl: '/images/share-cover.png'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: `${this.data.planDetail.name} - 坚持计划`,
      imageUrl: '/images/share-cover.png'
    };
  }
});
