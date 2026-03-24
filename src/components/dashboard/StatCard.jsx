import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';

const StatCard = ({ title, value, icon, trend, trendValue, color = "blue" }) => {
    const colorMap = {
        blue: "bg-blue-500/10 text-blue-500",
        green: "bg-emerald-500/10 text-emerald-500",
        purple: "bg-purple-500/10 text-purple-500",
        orange: "bg-orange-500/10 text-orange-500",
    };

    return (
        <div className="card flex items-center justify-between">
            <div className="space-y-2">
                <p className="text-sm font-medium text-text-secondary">{title}</p>
                <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-bold text-text-main">{value}</h3>
                    {trend && (
                        <span className={clsx(
                            "text-xs font-semibold flex items-center",
                            trend === 'up' ? "text-emerald-500" : "text-red-500"
                        )}>
                            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            {trendValue}%
                        </span>
                    )}
                </div>
            </div>
            <div className={clsx("p-3 rounded-lg", colorMap[color])}>
                {icon}
            </div>
        </div>
    );
};

export default StatCard;
