import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface DashboardCardProps {
    title: string;
    description: string;
    icon: string;
    color: string;
    path: string;
    recordType: string;
}

export function DashboardCard(
    {
        title,
        description,
        icon,
        color,
        path,
        recordType
    }: DashboardCardProps
) {
    const [isEditing, setIsEditing] = useState(false);
    const [cardTitle, setCardTitle] = useState(title);
    const [tempTitle, setTempTitle] = useState(title);

    const iconClass = cn(
        "fa-2x mb-3",
        color === "blue" ? "text-blue-500" : color === "green" ? "text-green-500" : color === "purple" ? "text-purple-500" : color === "orange" ? "text-orange-500" : "text-gray-500"
    );

    const cardBgClass = cn(
        "p-6 rounded-xl shadow-sm border transition-all duration-300 hover:shadow-md",
        color === "blue" ? "bg-blue-50 border-blue-100 hover:border-blue-200" : color === "green" ? "bg-green-50 border-green-100 hover:border-green-200" : color === "purple" ? "bg-purple-50 border-purple-100 hover:border-purple-200" : color === "orange" ? "bg-orange-50 border-orange-100 hover:border-orange-200" : "bg-gray-50 border-gray-100 hover:border-gray-200"
    );

    // Load saved title from localStorage
    useEffect(() => {
        const savedTitle = localStorage.getItem(`cardTitle_${recordType}`);
        if (savedTitle) {
            setCardTitle(savedTitle);
            setTempTitle(savedTitle);
        }
    }, [recordType]);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = () => {
        if (tempTitle.trim()) {
            setCardTitle(tempTitle);
            localStorage.setItem(`cardTitle_${recordType}`, tempTitle);
            toast.success("标题已更新");
            setIsEditing(false);
        } else {
            toast.error("标题不能为空");
        }
    };

    const handleCancel = () => {
        setTempTitle(cardTitle);
        setIsEditing(false);
    };

    return (
        <motion.div
            whileHover={{
                scale: 1.02
            }}
            whileTap={{
                scale: 0.98
            }}
            transition={{
                type: "spring",
                stiffness: 300
            }}>
            <Link to={path} className="block h-full">
                <div className={cardBgClass} style={{ minHeight: "150px" }}>
                    <div className="flex justify-between items-start mb-2">
                        <i className={iconClass}></i>
                        <button 
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsEditing(true);
                            }}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                            aria-label="编辑标题"
                        >
                            <i className="fa-solid fa-pencil"></i>
                        </button>
                    </div>
                    
                    {isEditing ? (
                        <div className="mb-2">
                            <input
                                type="text"
                                value={tempTitle}
                                onChange={(e) => setTempTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                autoFocus
                                onKeyPress={(e) => e.key === 'Enter' && handleSave()}
                            />
                            <div className="flex justify-end gap-2 mt-2">
                                <button 
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleCancel();
                                    }}
                                    className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded"
                                >
                                    取消
                                </button>
                                <button 
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleSave();
                                    }}
                                    className="px-2 py-1 text-xs bg-blue-500 text-white hover:bg-blue-600 rounded"
                                >
                                    保存
                                </button>
                            </div>
                        </div>
                    ) : (
                        <h3 className="text-lg font-semibold mb-2 text-gray-900 flex items-center">
                            {cardTitle}
                            <button 
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleEdit();
                                }}
                                className="ml-2 text-gray-400 hover:text-gray-600 transition-colors"
                                aria-label="编辑"
                            >
                                <i className="fa-solid fa-pencil text-sm"></i>
                            </button>
                        </h3>
                    )}
                    <p className="text-gray-600 text-sm">{description}</p>
                </div>
            </Link>
        </motion.div>
    );
}