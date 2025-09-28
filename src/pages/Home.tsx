import { DashboardCard } from "@/components/DashboardCard";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// 记录类型定义
interface RecordItem {
  id: string;
  [key: string]: string | number | Date;
}

export default function Home() {
    const [usageRecords, setUsageRecords] = useState<RecordItem[]>([]);
    
    // 设备信息状态管理
    const [deviceInfo, setDeviceInfo] = useState({
      hospital: "中国医大一院",
      deviceName: "心电监护1",
      deviceNumber: "1",
      department: "介入治疗科",
      responsiblePerson: "赵娜"
    });
    const [isEditing, setIsEditing] = useState(false);
    const [tempDeviceInfo, setTempDeviceInfo] = useState(deviceInfo);
    
    // 从localStorage加载使用记录数据以显示计数
    useEffect(() => {
        try {
            const savedRecords = localStorage.getItem('usageRecords');
            if (savedRecords) {
                const parsedRecords = JSON.parse(savedRecords);
                setUsageRecords(parsedRecords);
            }
            
            // 加载设备信息
            const savedDeviceInfo = localStorage.getItem('deviceInfo');
            if (savedDeviceInfo) {
                const parsedDeviceInfo = JSON.parse(savedDeviceInfo);
                setDeviceInfo(parsedDeviceInfo);
                setTempDeviceInfo(parsedDeviceInfo);
            }
        } catch (error) {
            console.error('Failed to load data:', error);
            toast.error('加载数据失败');
        }
    }, []);
    
    // 删除使用记录
    const deleteRecord = (id: string) => {
        const newRecords = usageRecords.filter(record => record.id !== id);
        setUsageRecords(newRecords);
        localStorage.setItem('usageRecords', JSON.stringify(newRecords));
        toast.success("记录已删除");
    };
    
    // 编辑设备信息相关函数
    const handleEdit = () => {
        setIsEditing(true);
        setTempDeviceInfo({...deviceInfo});
    };
    
    const handleSave = () => {
        setDeviceInfo(tempDeviceInfo);
        localStorage.setItem('deviceInfo', JSON.stringify(tempDeviceInfo));
        setIsEditing(false);
        toast.success("设备信息已更新");
    };
    
    const handleCancel = () => {
        setTempDeviceInfo({...deviceInfo});
        setIsEditing(false);
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setTempDeviceInfo(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
            <header className="py-6 px-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">记录管理系统</h1>
            </header>
            
            {/* 设备信息标签框 - 可编辑版本 */}
            <div className="max-w-6xl mx-auto px-4 py-6">
                <div className="bg-blue-600 rounded-t-xl p-4 flex justify-between items-center">
                    {isEditing ? (
                        <input
                            type="text"
                            name="hospital"
                            value={tempDeviceInfo.hospital}
                            onChange={handleInputChange}
                            className="text-white text-xl font-bold bg-transparent border-b border-white w-full focus:outline-none"
                            autoFocus
                        />
                    ) : (
                        <h2 className="text-white text-xl font-bold text-center w-full">
                            {deviceInfo.hospital}
                        </h2>
                    )}
                    {!isEditing && (
                        <button 
                            onClick={handleEdit}
                            className="text-white hover:text-blue-100 transition-colors"
                            aria-label="编辑医院信息"
                        >
                            <i className="fa-solid fa-pencil"></i>
                        </button>
                    )}
                </div>
                
                <div className="bg-white rounded-b-xl shadow-md border border-gray-200 border-t-0 p-6 flex justify-between items-start">
                    <div className="w-full">
                        {isEditing ? (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">医院名称</label>
                                    <input
                                        type="text"
                                        name="hospital"
                                        value={tempDeviceInfo.hospital}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">设备名称</label>
                                    <input
                                        type="text"
                                        name="deviceName"
                                        value={tempDeviceInfo.deviceName}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">设备编号</label>
                                    <input
                                        type="text"
                                        name="deviceNumber"
                                        value={tempDeviceInfo.deviceNumber}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">使用科室</label>
                                    <input
                                        type="text"
                                        name="department"
                                        value={tempDeviceInfo.department}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">责任人</label>
                                    <input
                                        type="text"
                                        name="responsiblePerson"
                                        value={tempDeviceInfo.responsiblePerson}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex justify-end gap-2 mt-4">
                                    <button 
                                        onClick={handleCancel}
                                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                                    >
                                        取消
                                    </button>
                                    <button 
                                        onClick={handleSave}
                                        className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg"
                                    >
                                        保存
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <p className="text-gray-800 mb-2"><span className="font-medium">设备名称：</span>{deviceInfo.deviceName}</p>
                                <p className="text-gray-800 mb-2"><span className="font-medium">设备编号：</span>{deviceInfo.deviceNumber}</p>
                                <p className="text-gray-800 mb-2"><span className="font-medium">使用科室：</span>{deviceInfo.department}</p>
                                <p className="text-gray-800"><span className="font-medium">责任人：</span>{deviceInfo.responsiblePerson}</p>
                                <button 
                                    onClick={handleEdit}
                                    className="mt-4 text-blue-600 hover:text-blue-800 flex items-center text-sm"
                                >
                                    <i className="fa-solid fa-pencil mr-1"></i> 编辑设备信息
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="bg-gray-100 p-3 rounded-lg ml-6">
                        <i className="fa-solid fa-qrcode text-5xl text-gray-600"></i>
                    </div>
                </div>
            </div>
            
            <main className="py-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">记录类型</h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* 使用记录卡片 */}
                            <DashboardCard
                                title="使用记录"
                                description={`记录设备使用情况，共 ${usageRecords.length} 条记录`}
                                icon="fa-solid fa-file-alt"
                                color="blue"
                                path="/usage-records"
                                recordType="usage" />
                            
                            {/* 故障维修记录卡片 */}
                            <DashboardCard
                                title="故障维修记录"
                                description="记录设备故障及维修情况"
                                icon="fa-solid fa-wrench"
                                color="orange"
                                path="/fault-repair-records"
                                recordType="faultRepair" />
                            
                            {/* 校验记录卡片 */}
                            <DashboardCard
                                title="校验记录"
                                description="记录设备校验及维护情况"
                                icon="fa-solid fa-check-circle"
                                color="green"
                                path="/verification-records"
                                recordType="verification" />
                        </div>
                    </div>
                    

                </div>
            </main>
            
            <footer className="mt-auto py-6 px-4 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 dark:text-gray-400 text-sm">
                <p>© 2025 记录管理系统 - 版权所有</p>
            </footer>
        </div>
    );
}