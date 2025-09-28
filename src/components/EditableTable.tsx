import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// 定义表格列的类型
interface Column {
  key: string;
  title: string;
  type?: 'text' | 'date' | 'select';
  options?: { value: string; label: string }[];
}

// 定义表格数据项的类型
interface TableData {
  id: string;
  [key: string]: string | number | Date;
}

interface EditableTableProps {
  columns: Column[];
  dataKey: string;
  initialData: TableData[];
}

export function EditableTable({ columns, dataKey, initialData }: EditableTableProps) {
  // 状态管理
  const [data, setData] = useState<TableData[]>([]);
  const [editingKey, setEditingKey] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // 从localStorage加载数据或使用初始数据
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(dataKey);
      if (savedData) {
        setData(JSON.parse(savedData));
      } else {
        setData(initialData);
        // 将初始数据保存到localStorage
        localStorage.setItem(dataKey, JSON.stringify(initialData));
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      toast.error('加载数据失败');
      setData(initialData);
    }
  }, [dataKey, initialData]);

  // 保存数据到localStorage
  const saveDataToLocalStorage = (dataToSave: TableData[]) => {
    try {
      localStorage.setItem(dataKey, JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Failed to save data:', error);
      toast.error('保存数据失败');
    }
  };

  // 判断是否正在编辑某一行
  const isEditing = (record: TableData) => record.id === editingKey;

  // 编辑行
  const edit = (record: TableData) => {
    setEditingKey(record.id);
  };

  // 取消编辑
  const cancel = () => {
    setEditingKey('');
  };

  // 保存编辑
  const save = (record: TableData) => {
    const newData = [...data];
    const index = newData.findIndex(item => editingKey === item.id);
    
    if (index > -1) {
      const item = newData[index];
      newData.splice(index, 1, { ...item, ...record });
      setData(newData);
      saveDataToLocalStorage(newData);
      setEditingKey('');
      toast.success('数据已保存');
    } else {
      newData.push(record);
      setData(newData);
      saveDataToLocalStorage(newData);
      setEditingKey('');
      toast.success('新增记录成功');
    }
  };

  // 添加新行
  const addRow = () => {
    const newRow: TableData = {
      id: Date.now().toString(),
      // 添加各列的默认值
      ...columns.reduce((acc, column) => {
        acc[column.key] = '';
        return acc;
      }, {} as Record<string, string>)
    };
    
    setData([...data, newRow]);
    edit(newRow);
  };

  // 删除行
  const deleteRow = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    setData(newData);
    saveDataToLocalStorage(newData);
    
    if (editingKey === id) {
      setEditingKey('');
    }
    
    toast.success('记录已删除');
  };

  // 处理单元格值变化
  const handleChange = (record: TableData, key: string, value: string) => {
    const newData = [...data];
    const index = newData.findIndex(item => item.id === record.id);
    
    if (index > -1) {
      const item = { ...newData[index] };
      item[key] = value;
      newData[index] = item;
      setData(newData);
    }
  };

  // 批量保存数据
  const handleSaveAll = () => {
    setIsSaving(true);
    saveDataToLocalStorage(data);
    
    setTimeout(() => {
      setIsSaving(false);
      toast.success('所有数据已保存');
    }, 800);
  };

  // 获取列的编辑器组件
  const getEditComponent = (record: TableData, column: Column) => {
    const editable = isEditing(record);
    const value = record[column.key] as string;
    
    if (column.type === 'select' && column.options) {
      return editable ? (
        <select
          value={value}
          onChange={(e) => handleChange(record, column.key, e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {column.options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <span>{column.options.find(opt => opt.value === value)?.label || value}</span>
      );
    } else if (column.type === 'date') {
      return editable ? (
        <input
          type="date"
          value={value}
          onChange={(e) => handleChange(record, column.key, e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ) : (
        <span>{value ? new Date(value).toLocaleDateString() : ''}</span>
      );
    }
    
    // 默认文本输入
    return editable ? (
      <input
        type="text"
        value={value}
        onChange={(e) => handleChange(record, column.key, e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        autoFocus
      />
    ) : (
      <span>{value}</span>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h3 className="font-medium text-gray-900 dark:text-white">数据表格</h3>
        <div className="flex space-x-3">
          <button
            onClick={addRow}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center"
          >
            <i className="fa-solid fa-plus mr-2"></i>
            添加记录
          </button>
          <button
            onClick={handleSaveAll}
            disabled={isSaving}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center disabled:opacity-70"
          >
            {isSaving ? (
              <>
                <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                保存中...
              </>
            ) : (
              <>
                <i className="fa-solid fa-save mr-2"></i>
                保存数据
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  {column.title}
                </th>
              ))}
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                colSpan={2}
              >
                操作
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {data.length > 0 ? (
              data.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-750/50 transition-colors">
                  {columns.map((column) => (
                    <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {getEditComponent(record, column)}
                    </td>
                  ))}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {isEditing(record) ? (
                      <button
                        onClick={() => save(record)}
                        className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 mr-4"
                      >
                        <i className="fa-solid fa-check mr-1"></i>保存
                      </button>
                    ) : (
                      <button
                        disabled={editingKey !== ''}
                        onClick={() => edit(record)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-4 disabled:opacity-50"
                      >
                        <i className="fa-solid fa-pencil mr-1"></i>编辑
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {isEditing(record) ? (
                      <button
                        onClick={cancel}
                        className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
                      >
                        <i className="fa-solid fa-times mr-1"></i>取消
                      </button>
                    ) : (
                      <button
                        disabled={editingKey !== ''}
                        onClick={() => deleteRow(record.id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 disabled:opacity-50"
                      >
                        <i className="fa-solid fa-trash mr-1"></i>删除
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 2} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700/50 text-gray-400 mb-4">
                      <i className="fa-solid fa-file-search fa-2x"></i>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">暂无记录</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-4">
                      当前没有任何记录数据，点击"添加记录"按钮创建新记录
                    </p>
                    <button
                      onClick={addRow}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                    >
                      <i className="fa-solid fa-plus mr-2"></i>添加记录
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            共 {data.length} 条记录
          </div>
          <div>
            <button
              onClick={addRow}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center"
            >
              <i className="fa-solid fa-plus mr-2"></i>添加记录
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}