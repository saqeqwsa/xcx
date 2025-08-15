// settings.js
Page({
  data: {
    appVersion: '1.0.0',
    appSettings: [
      {
        id: 'autoBackup',
        title: '自动备份',
        description: '自动备份计划数据到云端',
        icon: 'cloud',
        color: '#667eea',
        type: 'switch',
        value: true
      },
      {
        id: 'darkMode',
        title: '深色模式',
        description: '使用深色主题',
        icon: 'moon',
        color: '#8a2be2',
        type: 'switch',
        value: false
      },
      {
        id: 'language',
        title: '语言设置',
        description: '选择应用语言',
        icon: 'language',
        color: '#00a870',
        type: 'navigate'
      }
    ],
    notificationSettings: [
      {
        id: 'taskReminder',
        title: '任务提醒',
        description: '提醒您按时完成任务',
        icon: 'notification',
        color: '#ffa500',
        type: 'switch',
        value: true
      },
      {
        id: 'dailyReminder',
        title: '每日提醒',
        description: '每日提醒查看计划进度',
        icon: 'time',
        color: '#667eea',
        type: 'switch',
        value: true
      },
      {
        id: 'achievementNotification',
        title: '成就通知',
        description: '获得成就时通知',
        icon: 'trophy',
        color: '#ff6b35',
        type: 'switch',
        value: true
      }
    ],
    privacySettings: [
      {
        id: 'dataCollection',
        title: '数据收集',
        description: '允许收集使用数据以改进服务',
        icon: 'chart',
        color: '#00a870',
        type: 'switch',
        value: true
      },
      {
        id: 'shareProgress',
        title: '分享进度',
        description: '允许分享计划进度到社交平台',
        icon: 'share',
        color: '#8a2be2',
        type: 'switch',
        value: false
      }
    ],
    otherSettings: [
      {
        id: 'about',
        title: '关于我们',
        description: '了解应用信息和团队',
        icon: 'info',
        color: '#667eea',
        type: 'navigate'
      },
      {
        id: 'feedback',
        title: '意见反馈',
        description: '向我们反馈问题或建议',
        icon: 'chat',
        color: '#ffa500',
        type: 'navigate'
      },
      {
        id: 'privacy',
        title: '隐私政策',
        description: '查看隐私政策详情',
        icon: 'lock',
        color: '#00a870',
        type: 'navigate'
      },
      {
        id: 'terms',
        title: '用户协议',
        description: '查看用户协议详情',
        icon: 'file',
        color: '#8a2be2',
        type: 'navigate'
      }
    ]
  },

  onLoad() {
    this.loadSettings();
  },

  // 加载设置
  loadSettings() {
    // 从本地存储加载设置
    const settings = wx.getStorageSync('appSettings');
    if (settings) {
      this.setData({
        appSettings: settings.appSettings || this.data.appSettings,
        notificationSettings: settings.notificationSettings || this.data.notificationSettings,
        privacySettings: settings.privacySettings || this.data.privacySettings
      });
    }
  },

  // 保存设置
  saveSettings() {
    const settings = {
      appSettings: this.data.appSettings,
      notificationSettings: this.data.notificationSettings,
      privacySettings: this.data.privacySettings
    };
    wx.setStorageSync('appSettings', settings);
  },

  // 点击设置项
  onSettingClick(e) {
    const setting = e.currentTarget.dataset.setting;
    
    if (setting.type === 'navigate') {
      this.handleNavigation(setting);
    }
  },

  // 处理导航
  handleNavigation(setting) {
    switch (setting.id) {
      case 'language':
        this.showLanguageSelector();
        break;
      case 'about':
        wx.navigateTo({
          url: '/pages/about/about'
        });
        break;
      case 'feedback':
        this.showFeedbackDialog();
        break;
      case 'privacy':
        wx.navigateTo({
          url: '/pages/privacy/privacy'
        });
        break;
      case 'terms':
        wx.navigateTo({
          url: '/pages/terms/terms'
        });
        break;
      default:
        wx.showToast({
          title: '功能开发中',
          icon: 'none'
        });
    }
  },

  // 显示语言选择器
  showLanguageSelector() {
    wx.showActionSheet({
      itemList: ['简体中文', 'English', '日本語'],
      success: (res) => {
        const languages = ['简体中文', 'English', '日本語'];
        const selectedLanguage = languages[res.tapIndex];
        wx.showToast({
          title: `已选择：${selectedLanguage}`,
          icon: 'success'
        });
      }
    });
  },

  // 显示反馈对话框
  showFeedbackDialog() {
    wx.showModal({
      title: '意见反馈',
      content: '感谢您的反馈！请通过以下方式联系我们：\n\n邮箱：feedback@example.com\n微信：feedback_wechat',
      showCancel: false
    });
  },

  // 开关切换
  onSwitchChange(e) {
    const id = e.currentTarget.dataset.id;
    const value = e.detail.value;
    
    // 更新对应设置项的值
    this.updateSettingValue(id, value);
    
    // 保存设置
    this.saveSettings();
    
    // 显示提示
    wx.showToast({
      title: value ? '已开启' : '已关闭',
      icon: 'success'
    });
  },

  // 更新设置值
  updateSettingValue(id, value) {
    // 更新应用设置
    const appSettings = this.data.appSettings.map(item => {
      if (item.id === id) {
        return { ...item, value };
      }
      return item;
    });
    
    // 更新通知设置
    const notificationSettings = this.data.notificationSettings.map(item => {
      if (item.id === id) {
        return { ...item, value };
      }
      return item;
    });
    
    // 更新隐私设置
    const privacySettings = this.data.privacySettings.map(item => {
      if (item.id === id) {
        return { ...item, value };
      }
      return item;
    });
    
    this.setData({
      appSettings,
      notificationSettings,
      privacySettings
    });
  },

  // 重置设置
  resetSettings() {
    wx.showModal({
      title: '重置设置',
      content: '确定要重置所有设置吗？',
      success: (res) => {
        if (res.confirm) {
          // 重置为默认值
          this.setData({
            appSettings: this.data.appSettings.map(item => ({
              ...item,
              value: item.id === 'autoBackup' ? true : item.id === 'darkMode' ? false : true
            })),
            notificationSettings: this.data.notificationSettings.map(item => ({
              ...item,
              value: true
            })),
            privacySettings: this.data.privacySettings.map(item => ({
              ...item,
              value: item.id === 'dataCollection' ? true : false
            }))
          });
          
          this.saveSettings();
          
          wx.showToast({
            title: '设置已重置',
            icon: 'success'
          });
        }
      }
    });
  },

  // 清除缓存
  clearCache() {
    wx.showModal({
      title: '清除缓存',
      content: '确定要清除应用缓存吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '正在清除...'
          });
          
          setTimeout(() => {
            wx.hideLoading();
            wx.showToast({
              title: '缓存已清除',
              icon: 'success'
            });
          }, 1000);
        }
      }
    });
  }
});
