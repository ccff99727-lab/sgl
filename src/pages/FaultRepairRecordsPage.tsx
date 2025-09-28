import { useNavigate } from "react-router-dom";
import { EditableTable } from "@/components/EditableTable";

export default function FaultRepairRecordsPage() {
  const navigate = useNavigate();
  
  // 定义故障维修记录表格的列
  const columns = [
    { key: 'date', title: '故障日期', type: 'date' },
    { key: 'device', title: '设备名称' },
    { key: 'faultDescription', title: '故障描述' },
    { 
      key: 'faultType', 
      title: '故障类型', 
      type: 'select',
      options: [
        { value: '硬件', label: '硬件故障' },
        { value: '软件', label: '软件故障' },
        { value: '连接', label: '连接故障' },
        { value: '电源', label: '电源故障' },
        { value: '其他', label: '其他故障' }
      ]
    },
    { key: 'repairPerson', title: '维修人员' },
    { key: 'repairDate', title: '维修日期', type: 'date' },
    { key: 'repairResult', title: '维修结果' }
  ];
  
  // 初始数据
  const initialData = [
    {
      id: '1',
      date: '2025-08-15',
      device: '心电监护仪1号',
      faultDescription: '屏幕闪烁',
      faultType: '硬件',
      repairPerson: '赵六',
      repairDate: '2025-08-16',
      repairResult: '更换屏幕后恢复正常'
    },
    {
      id: '2',
      date: '2025-09-02',
      device: '心电监护仪1号',
      faultDescription: '无法开机',
      faultType: '电源',
      repairPerson: '钱七',
      repairDate: '2025-09-02',
      repairResult: '更换电源适配器后恢复正常'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">故障维修记录</h1>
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
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">设备故障维修记录管理</h2>
            <p className="text-gray-600 dark:text-gray-400">记录和管理设备的故障情况及维修过程，包括故障描述、维修人员、维修结果等信息</p>
          </div>
          
          <EditableTable 
            columns={columns} 
            dataKey="faultRepairRecords" 
            initialData={initialData} 
          />
        </div>
      </main>
    </div>
  );
}