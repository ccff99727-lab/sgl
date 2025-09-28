import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

// 帮助中心FAQ数据
const faqData = [
  {
    question: "如何创建和提交表单？",
    answer: "在首页点击'在线表单填写'入口，填写表单中的各项信息，确认无误后点击'提交表单'按钮即可完成提交。系统会自动保存您的提交记录，并在数据分析页面生成相关统计。"
  },
  {
    question: "如何查看表单提交后的结果？",
    answer: "您可以通过点击首页的'数据分析'入口，查看所有表单的提交数据和统计分析。系统提供了多种可视化图表，帮助您直观了解数据分布和趋势。"
  },
  {
    question: "如何修改个人信息和系统设置？",
    answer: "点击首页的'系统设置'入口，您可以修改个人资料、通知偏好和主题设置等。修改完成后点击'保存设置'按钮即可生效。"
  },
  {
    question: "忘记密码怎么办？",
    answer: "目前系统采用简化的登录方式，如需修改密码或遇到登录问题，请联系系统管理员获取帮助。未来版本将支持自助密码重置功能。"
  },
  {
    question: "如何开启或关闭通知提醒？",
    answer: "在'消息通知'页面的底部，您可以找到通知设置区域，通过开关控制是否接收通知、声音提醒和桌面通知等选项。"
  },
  {
    question: "系统支持哪些浏览器？",
    answer: "系统支持主流现代浏览器，包括Chrome 80+、Firefox 75+、Safari 13+和Edge 80+。为获得最佳体验，建议使用最新版本的Chrome浏览器。"
  }
];

export default function HelpPage() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    question: ""
  });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 模拟提交问题
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("问题提交成功，我们将尽快回复您！");
      setContactForm({ name: "", email: "", question: "" });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">帮助中心</h1>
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
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
              <i className="fa-solid fa-question-circle fa-2x"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">获取帮助和支持</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              我们提供详细的使用指南和常见问题解答，帮助您快速掌握系统功能
            </p>
          </div>
          
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 flex items-center">
              <i className="fa-solid fa-circle-question text-blue-500 mr-2"></i>
              常见问题
            </h3>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              {faqData.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <button
                    className="w-full px-6 py-4 text-left focus:outline-none flex justify-between items-center"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={openIndex === index}
                  >
                    <span className="font-medium text-gray-900 dark:text-white">{faq.question}</span>
                    <i className={`fa-solid ${openIndex === index ? 'fa-chevron-up' : 'fa-chevron-down'} text-gray-400 transition-transform`}></i>
                  </button>
                  
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-96 py-0 pb-4 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 flex items-center">
              <i className="fa-solid fa-envelope text-green-500 mr-2"></i>
              联系我们
            </h3>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">您的姓名</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={contactForm.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">电子邮箱</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="question" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">您的问题或反馈</label>
                  <textarea
                    id="question"
                    name="question"
                    value={contactForm.question}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                      提交中...
                    </>
                  ) : (
                    "提交问题"
                  )}
                </button>
              </form>
            </div>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="text-blue-500 mb-2">
                  <i className="fa-solid fa-phone fa-xl"></i>
                </div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">电话支持</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">400-123-4567</p>
              </div>
              
              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="text-green-500 mb-2">
                  <i className="fa-solid fa-envelope fa-xl"></i>
                </div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">电子邮箱</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">support@example.com</p>
              </div>
              
              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="text-purple-500 mb-2">
                  <i className="fa-solid fa-clock fa-xl"></i>
                </div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">工作时间</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">周一至周五 9:00-18:00</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}