import { useNavigate } from "react-router-dom";

export default function AboutPage() {
  const navigate = useNavigate();
  
  // 团队成员数据
  const teamMembers = [
    {
      name: "张明",
      role: "产品经理",
      avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=product%20manager%20male%20avatar&sign=812eeba7a22aef107c7014bc54762274",
      bio: "拥有5年产品设计经验，专注于用户体验和产品策略规划"
    },
    {
      name: "李华",
      role: "前端开发",
      avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=frontend%20developer%20male%20avatar&sign=78568a5f7cb5fad8cfac26e476bab932",
      bio: "资深前端工程师，精通React、TypeScript和现代UI框架"
    },
    {
      name: "王芳",
      role: "后端开发",
      avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=backend%20developer%20female%20avatar&sign=52ca46c0856dcb034e6026071d01d5a3",
      bio: "全栈开发工程师，专注于系统架构和数据安全"
    },
    {
      name: "赵强",
      role: "UI设计师",
      avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=UI%20designer%20male%20avatar&sign=0f236b24e66274bad63a522d57156ff1",
      bio: "视觉设计师，擅长创建直观且美观的用户界面"
    }
  ];
  
  // 功能特点数据
  const features = [
    {
      title: "简洁易用",
      description: "直观的操作界面，无需培训即可快速上手使用",
      icon: "fa-user-friendly"
    },
    {
      title: "数据安全",
      description: "采用加密技术保护您的数据，确保信息安全可靠",
      icon: "fa-shield"
    },
    {
      title: "实时分析",
      description: "表单提交后立即生成数据分析，提供多维度图表展示",
      icon: "fa-chart-line"
    },
    {
      title: "响应式设计",
      description: "完美适配各种设备，随时随地处理表单和查看数据",
      icon: "fa-mobile-alt"
    }
  ];
  
  // 版本历史数据
  const versionHistory = [
    {
      version: "1.0.0",
      date: "2025-09-01",
      changes: ["系统初始版本发布", "基础表单功能", "简单数据统计"]
    },
    {
      version: "1.1.0",
      date: "2025-09-15",
      changes: ["新增数据分析模块", "优化表单填写体验", "添加深色模式"]
    },
    {
      version: "1.2.0",
      date: "2025-09-28",
      changes: ["添加通知系统", "优化移动端适配", "性能提升和bug修复"]
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">关于我们</h1>
        <button 
          onClick={() => navigate("/")}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="返回首页"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
      </header>
      
      <main className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* 关于我们介绍 */}
          <section className="mb-16 text-center"><div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-6">
              <i className="fa-solid fa-building fa-2x"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">操作入口系统</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
              操作入口系统是一款集表单管理、数据分析和用户交互于一体的现代化Web应用。我们致力于提供简洁高效的操作体验，帮助用户轻松管理各类数据收集和分析工作。
            </p>
            <div className="inline-flex items-center text-gray-500 dark:text-gray-400 text-sm">
              <i className="fa-solid fa-calendar-alt mr-2"></i>
              <span>成立于2025年</span>
              <span className="mx-2">•</span>
              <i className="fa-solid fa-code mr-2"></i>
              <span>版本 1.2.0</span>
            </div>
          </section>
          
          {/* 功能特点 */}
          <section className="mb-16">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">功能特点</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex">
                  <div className="text-blue-500 mr-4 mt-1">
                    <i className={`fa-solid ${feature.icon} fa-xl`}></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">{feature.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          
          {/* 团队介绍 */}
          <section className="mb-16">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">我们的团队</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
                  <img 
                    src={member.avatar} 
                    alt={member.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-md mx-auto mb-4"
                  />
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">{member.name}</h4>
                  <p className="text-blue-600 dark:text-blue-400 text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm text-center">{member.bio}</p>
                </div>
              ))}
            </div>
          </section>
          
          {/* 版本历史 */}
          <section>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">版本历史</h3>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              {versionHistory.map((version, index) => (
                <div key={index} className="border-b border-gray-200 dark:border-gray-700 last:border-0 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">{version.version}</h4>
                    <span className="text-gray-500 dark:text-gray-400 text-sm">{version.date}</span>
                  </div>
                  <ul className="space-y-2">
                    {version.changes.map((change, i) => (
                      <li key={i} className="flex items-start">
                        <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-600 dark:text-gray-400">{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}