import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

// 模拟数据
const barChartData = [
  { name: '一月', value: 400 },
  { name: '二月', value: 300 },
  { name: '三月', value: 500 },
  { name: '四月', value: 280 },
  { name: '五月', value: 450 },
  { name: '六月', value: 600 },
];

const lineChartData = [
  { name: '一月', value: 120 },
  { name: '二月', value: 190 },
  { name: '三月', value: 150 },
  { name: '四月', value: 280 },
  { name: '五月', value: 220 },
  { name: '六月', value: 350 },
];

const pieChartData = [
  { name: '类型A', value: 40 },
  { name: '类型B', value: 30 },
  { name: '类型C', value: 30 },
];

const COLORS = ['#3B82F6', '#10B981', '#8B5CF6'];

export default function DataAnalysisPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">数据分析</h1>
        <button 
          onClick={() => navigate("/")}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="返回首页"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
      </header>
      
      <main className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-2">数据可视化分析</h2>
            <p className="text-gray-600 dark:text-gray-400">查看和分析收集到的数据统计信息</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 h-80">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-4">月度数据统计</h3>
              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 h-80">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-4">趋势分析</h3>
              <ResponsiveContainer width="100%" height="80%">
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#10B981" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { title: '总提交量', value: '1,284', icon: 'fa-file-alt', color: 'text-blue-500' },
              { title: '平均完成时间', value: '4.2 分钟', icon: 'fa-clock', color: 'text-green-500' },
              { title: '完成率', value: '78.5%', icon: 'fa-check-circle', color: 'text-purple-500' },
            ].map((stat, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.title}</p>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 ${stat.color}`}>
                    <i className={`fa-solid ${stat.icon} fa-xl`}></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-6">数据分布</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value}%`, '占比']}
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h4 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-4">数据类别占比</h4>
                <ul className="space-y-4">
                  {pieChartData.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-3" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                      <span className="ml-auto font-medium text-gray-900 dark:text-white">{item.value}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}