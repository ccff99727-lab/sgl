import { useNavigate } from "react-router-dom";
import { EditableTable } from "@/components/EditableTable";

export default function UsageRecordsPage() {
  const navigate = useNavigate();
  
  // 定义使用记录表格的列
  const columns = [
    { key: 'date', title: '使用日期', type: 'date' },
    { key: 'device', title: '设备名称' },
    { key: 'operator', title: '使用人' },
    { 
      key: 'status', 
      title: '使用状态', 
      type: 'select',
      options: [
        { value: '正常', label: '正常' },
        { value: '异常', label: '异常' },
        { value: '维修中', label: '维修中' }
      ]
    },
    { key: 'note', title: '备注' }
  ];
  
  // 初始数据
  const initialData = [
    {
      id: '1',
      date: '2025-09-01',
      device: '心电监护仪1号',
      operator: '张三',
      status: '正常',
      note: '常规检查使用'
    },
    {
      id: '2',
      date: '2025-09-05',
      device: '心电监护仪1号',
      operator: '李四',
      status: '正常',
      note: '术后监测'
    },
    {
      id: '3',
      date: '2025-09-10',
      device: '心电监护仪1号',
      operator: '王五',
      status: '异常',
      note: '电池电量不足'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">使用记录</h1>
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
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">设备使用记录管理</h2>
            <p className="text-gray-600 dark:text-gray-400">记录和管理设备的使用情况，包括使用日期、使用人、状态等信息</p>
          </div>
          
          <EditableTable 
            columns={columns} 
            dataKey="usageRecords" 
            initialData={initialData} 
          />
        </div>
      </main>
    </div>
  );
}