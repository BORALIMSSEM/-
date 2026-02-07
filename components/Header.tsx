
import React from 'react';

export const Header: React.FC = () => {
  return (
    <div className="bg-[#5c4ae3] text-white pt-12 pb-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-xl">
           <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">학교 급식 정보 조회</h1>
          <p className="mt-1 text-white/80">전국의 학교 식단을 날짜별로 간편하게 확인해보세요.</p>
        </div>
      </div>
    </div>
  );
};
