import { useNavigate } from "react-router-dom";
import { EditableTable } from "@/components/EditableTable";

export default function VerificationRecordsPage() {
  const navigate = useNavigate();
  
  // 定义校验记录表格的列
  const columns = [
    { key: 'date', title: '校验日期', type: 'date' },
    { key: 'device', title: '设备名称' },
    { key: 'verificationPerson', title: '校验人员' },
    { 
      key: 'verificationType', 
      title: '校验类型', 
      type: 'select',
      options: [
        { value: '日常', label: '日常校验' },
        { value: '定期', label: '定期校验' },
        { value: '维修后', label: '维修后校验' },
        { value: '首次', label: '首次校验' },
        { value: '其他', label: '其他校验' }
      ]
    },
    { 
      key: 'verificationResult', 
      title: '校验结果', 
      type: 'select',
      options: [
        { value: '合格', label: '合格' },
        { value: '基本合格', label: '基本合格' },
        { value: '不合格', label: '不合格' }
      ]
    },
    { key: 'standard', title: '校验标准' },
    { key: 'note', title: '备注' }
  ];
  
  // 初始数据
  const initialData = [
    {
      id: '1',
      date: '2025-08-01',
      device: '心电监护仪1号',
      verificationPerson: '张三',
      verificationType: '定期',
      verificationResult: '合格',
      standard: 'Q/ABC 123-2023',
      note: '各项指标均在正常范围内'
    },
    {
      id: '2',
      date: '2025-09-15',
      device: '心电监护仪1号',
      verificationPerson: '李四',
      verificationType: '日常',
      verificationResult: '基本合格',
      standard: 'Q/ABC 123-2023',
      note: '心率监测略有偏差，已校准'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">校验记录</h1>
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
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">设备校验记录管理</h2>
            <p className="text-gray-600 dark:text-gray-400">记录和管理设备的校验情况，包括校验日期、校验人员、校验结果等信息</p>
          </div>
          
          <EditableTable 
            columns={columns} 
            dataKey="verificationRecords" 
            initialData={initialData} 
          />
        </div>
      </main>
    </div>
  );
}