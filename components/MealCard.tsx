
import React from 'react';
import { MealInfo } from '../types';
import { NeisService } from '../services/neisService';

interface MealCardProps {
  meal: MealInfo;
}

export const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  const menuItems = NeisService.cleanMenuString(meal.DDISH_NM);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex flex-col h-full transition-transform hover:scale-[1.01]">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            {NeisService.formatYMDToDisplay(meal.MLSV_YMD)}
          </h3>
          <span className="inline-block mt-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold">
            {meal.MLSV_FME_NM}
          </span>
        </div>
        <div className="bg-[#ecfdf5] text-[#10b981] px-4 py-1.5 rounded-xl font-bold text-sm">
          {meal.CAL_INFO}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-slate-400 font-semibold text-sm mb-3">오늘의 메뉴</p>
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index} className="text-slate-700 font-medium leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
