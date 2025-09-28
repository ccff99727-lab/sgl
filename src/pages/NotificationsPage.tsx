import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

// 模拟通知数据
const notificationsData = [
  {
    id: 1,
    title: "表单提交成功",
    message: "您的表单已成功提交，我们将尽快处理您的请求。",
    time: "今天 09:45",
    read: false,
    type: "success",
    icon: "fa-check-circle"
  },
  {
    id: 2,
    title: "系统更新通知",
    message: "系统将于今晚23:00进行维护更新，预计持续1小时。",
    time: "昨天 18:30",
    read: false,
    type: "info",
    icon: "fa-info-circle"
  },
  {
    id: 3,
    title: "数据导出完成",
    message: "您请求的数据导出已完成，可前往下载。",
    time: "昨天 10:15",
    read: true,
    type: "success",
    icon: "fa-download"
  },
  {
    id: 4,
    title: "账户安全提醒",
    message: "检测到新设备登录您的账户，如非本人操作请及时修改密码。",
    time: "2025-09-25 08:22",
    read: true,
    type: "warning",
    icon: "fa-shield-alt"
  },
  {
    id: 5,
    title: "新功能上线",
    message: "数据分析模块已更新，新增多项可视化图表功能。",
    time: "2025-09-24 15:40",
    read: true,
    type: "info",
    icon: "fa-rocket"
  }
];

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(notificationsData);
  const [showAll, setShowAll] = useState(false);
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  const getTypeColor = (type: string) => {
    switch(type) {
      case 'success': return 'text-green-500';
      case 'warning': return 'text-amber-500';
      case 'error': return 'text-red-500';
      default: return 'text-blue-500';
    }
  };
  
  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };
  
  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
    toast.success("所有通知已标记为已读");
  };
  
  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.info("通知已删除");
  };
  
  const displayedNotifications = showAll ? notifications : notifications.slice(0, 3);
  
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">消息通知</h1>
          {unreadCount > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <button 
          onClick={() => navigate("/")}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="返回首页"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
      </header>
      
      <main className="py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">通知中心</h2>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
              >
                全部标为已读
              </button>
            )}
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {notifications.length === 0 ? (
              <div className="py-16 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700/50 text-gray-400 mb-4">
                  <i className="fa-solid fa-bell-slash fa-2x"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">暂无通知</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                  您目前没有任何通知，系统有新消息时将在这里显示
                </p>
              </div>
            ) : (
              <>
                {displayedNotifications.map(notification => (
                  <div 
                    key={notification.id}
                    className={`p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750/50 transition-colors ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                  >
                    <div className="flex items-start">
                      <div className={`p-2 rounded-full bg-gray-100 dark:bg-gray-700/50 ${getTypeColor(notification.type)} mr-4 mt-1 flex-shrink-0`}>
                        <i className={`fa-solid ${notification.icon}`}></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h3 className={`font-medium text-gray-900 dark:text-white ${!notification.read ? 'font-semibold' : ''}`}>
                            {notification.title}
                          </h3>
                          <div className="flex space-x-2 ml-2">
                            <button 
                              onClick={() => markAsRead(notification.id)}
                              disabled={notification.read}
                              className={`p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ${notification.read ? 'opacity-50 cursor-not-allowed' : ''}`}
                              aria-label={notification.read ? "已读" : "标记为已读"}
                            >
                              <i className={`fa-solid ${notification.read ? 'fa-check' : 'fa-envelope'}`}></i>
                            </button>
                            <button 
                              onClick={() => deleteNotification(notification.id)}
                              className="p-1 rounded-full text-gray-400 hover:text-red-500 transition-colors"
                              aria-label="删除通知"
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{notification.message}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {notifications.length > 3 && (
                  <div className="p-4 text-center border-t border-gray-200 dark:border-gray-700">
                    <button 
                      onClick={() => setShowAll(!showAll)}
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors text-sm font-medium"
                    >
                      {showAll ? "收起通知" : `查看全部 (${notifications.length})`}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
          
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-4">通知设置</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">接收通知</label>
                  <p className="text-xs text-gray-500 dark:text-gray-400">开启后将接收系统各类通知</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">声音提醒</label>
                  <p className="text-xs text-gray-500 dark:text-gray-400">收到新通知时播放提示音</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">桌面通知</label>
                  <p className="text-xs text-gray-500 dark:text-gray-400">在桌面显示通知弹窗</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}