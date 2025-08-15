// task-execution.js
Page({
  data: {
    taskId: null,
    planId: null,
    currentTask: {
      id: 1,
      title: '力量训练',
      time: '19:00 - 20:00'
    },
    taskProgress: 45,
    elapsedTime: '27分钟',
    remainingTime: '33分钟',
    isPaused: false,
    showBottomActions: false,
    motivationText: '坚持就是胜利！你已经完成了一半！',
    taskDetails: [
      {
        label: '训练部位',
        value: '胸肌、背肌',
        icon: 'location'
      },
      {
        label: '训练组数',
        value: '4组',
        icon: 'list'
      },
      {
        label: '每组次数',
        value: '12-15次',
        icon: 'number'
      },
      {
        label: '休息时间',
        value: '60秒',
        icon: 'time'
      }
    ],
    timer: null,
    startTime: null,
    totalDuration: 3600, // 60分钟，单位：秒
    currentDuration: 0
  },

  onLoad(options) {
    if (options.taskId) {
      this.setData({
        taskId: options.taskId
      });
      this.loadTaskDetail(options.taskId);
    }
    
    if (options.planId) {
      this.setData({
        planId: options.planId
      });
    }

    this.startTimer();
  },

  onUnload() {
    this.stopTimer();
  },

  // 加载任务详情
  loadTaskDetail(taskId) {
    // 模拟从服务器获取任务详情
    // 实际项目中应该调用云函数或API
    const taskDetail = wx.getStorageSync(`task_${taskId}`);
    if (taskDetail) {
      this.setData({
        currentTask: taskDetail
      });
    }
  },

  // 开始计时器
  startTimer() {
    this.setData({
      startTime: Date.now()
    });
    
    this.data.timer = setInterval(() => {
      if (!this.data.isPaused) {
        this.updateProgress();
      }
    }, 1000);
  },

  // 停止计时器
  stopTimer() {
    if (this.data.timer) {
      clearInterval(this.data.timer);
      this.data.timer = null;
    }
  },

  // 更新进度
  updateProgress() {
    const currentTime = Date.now();
    const elapsed = Math.floor((currentTime - this.data.startTime) / 1000);
    const progress = Math.min((elapsed / this.data.totalDuration) * 100, 100);
    
    const remainingSeconds = Math.max(this.data.totalDuration - elapsed, 0);
    const remainingMinutes = Math.floor(remainingSeconds / 60);
    const remainingSecs = remainingSeconds % 60;
    
    const elapsedMinutes = Math.floor(elapsed / 60);
    const elapsedSecs = elapsed % 60;
    
    this.setData({
      taskProgress: Math.round(progress),
      elapsedTime: `${elapsedMinutes}:${elapsedSecs.toString().padStart(2, '0')}`,
      remainingTime: `${remainingMinutes}:${remainingSecs.toString().padStart(2, '0')}`,
      currentDuration: elapsed
    });

    // 更新激励语
    this.updateMotivationText(progress);
  },

  // 更新激励语
  updateMotivationText(progress) {
    let motivationText = '';
    if (progress < 25) {
      motivationText = '好的开始是成功的一半！';
    } else if (progress < 50) {
      motivationText = '坚持就是胜利！你已经完成了一半！';
    } else if (progress < 75) {
      motivationText = '太棒了！继续加油，胜利就在眼前！';
    } else if (progress < 100) {
      motivationText = '最后冲刺！马上就要完成了！';
    } else {
      motivationText = '恭喜你！任务完成！';
    }

    this.setData({
      motivationText: motivationText
    });
  },

  // 返回上一页
  onBack() {
    wx.navigateBack();
  },

  // 暂停任务
  onPauseTask() {
    this.setData({
      isPaused: true
    });
    wx.showToast({
      title: '任务已暂停',
      icon: 'success'
    });
  },

  // 继续任务
  onResumeTask() {
    this.setData({
      isPaused: false
    });
    wx.showToast({
      title: '任务已继续',
      icon: 'success'
    });
  },

  // 完成任务
  onCompleteTask() {
    wx.showModal({
      title: '完成任务',
      content: '确定要完成这个任务吗？',
      success: (res) => {
        if (res.confirm) {
          this.completeTask();
        }
      }
    });
  },

  // 完成任务逻辑
  completeTask() {
    // 实际项目中应该调用云函数更新任务状态
    wx.showLoading({
      title: '正在保存...'
    });

    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '任务完成！',
        icon: 'success'
      });

      // 更新本地存储
      const today = new Date().toDateString();
      const progressData = wx.getStorageSync(`progress_${today}`) || {
        completed: 0,
        total: 4,
        progress: 0
      };
      
      progressData.completed += 1;
      progressData.progress = Math.round((progressData.completed / progressData.total) * 100);
      
      wx.setStorageSync(`progress_${today}`, progressData);

      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 1000);
  },

  // 跳过任务
  onSkipTask() {
    wx.showModal({
      title: '跳过任务',
      content: '确定要跳过这个任务吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '任务已跳过',
            icon: 'success'
          });
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      }
    });
  },

  // 放弃任务
  onGiveUpTask() {
    wx.showModal({
      title: '放弃任务',
      content: '确定要放弃这个任务吗？这可能会影响你的计划进度。',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '任务已放弃',
            icon: 'none'
          });
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      }
    });
  },

  // 长按显示底部操作
  onLongPress() {
    this.setData({
      showBottomActions: true
    });
  },

  // 分享页面
  onShareAppMessage() {
    return {
      title: `正在执行：${this.data.currentTask.title}`,
      path: '/pages/task-execution/task-execution',
      imageUrl: '/images/share-cover.png'
    };
  }
});
