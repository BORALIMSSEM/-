
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Layout } from './components/Layout';
import { MealCard } from './components/MealCard';
import { EDUCATION_OFFICES } from './constants';
import { NeisService } from './services/neisService';
import { School, MealInfo } from './types';

const App: React.FC = () => {
  const [officeCode, setOfficeCode] = useState('');
  const [schoolName, setSchoolName] = useState('');
  
  // Set default dates to today
  const today = new Date().toISOString().split('T')[0];
  const [fromDate, setFromDate] = useState(today);
  const [toDate, setToDate] = useState(today);
  
  const [loading, setLoading] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [meals, setMeals] = useState<MealInfo[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!officeCode) {
      setError('교육청을 선택해주세요.');
      return;
    }
    if (!schoolName.trim()) {
      setError('학교명을 입력해주세요.');
      return;
    }

    setLoading(true);
    setError(null);
    setMeals([]);
    
    try {
      // 1. Search for school code
      const schools = await NeisService.searchSchool(officeCode, schoolName);
      
      if (schools.length === 0) {
        setError('학교를 찾을 수 없습니다. 교육청과 학교명을 확인해주세요.');
        setSelectedSchool(null);
        setLoading(false);
        return;
      }
      
      const school = schools[0];
      setSelectedSchool(school);

      // 2. Fetch meals
      const formattedFrom = NeisService.formatDateToYMD(fromDate);
      const formattedTo = NeisService.formatDateToYMD(toDate);
      
      const mealData = await NeisService.getMeals(
        school.ATPTN_LCDC_CODE,
        school.SD_SCHUL_CODE,
        formattedFrom,
        formattedTo
      );
      
      if (mealData.length === 0) {
        setError('해당 기간에 조회된 급식 정보가 없습니다.');
      } else {
        setMeals(mealData);
      }
    } catch (err) {
      setError('정보를 가져오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // Only run initial search if values exist (they are empty by default now)
  useEffect(() => {
    if (officeCode && schoolName) {
      handleSearch();
    }
  }, []);

  return (
    <Layout>
      <Header />
      
      {/* Search Section */}
      <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-10">
        <form 
          onSubmit={handleSearch}
          className="bg-white rounded-[2rem] shadow-xl p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-3 space-y-2">
            <label className="block text-sm font-bold text-slate-700 ml-1">교육청 선택</label>
            <div className="relative">
              <select 
                value={officeCode}
                onChange={(e) => setOfficeCode(e.target.value)}
                className={`w-full h-14 px-4 bg-slate-50 border ${!officeCode ? 'border-indigo-200' : 'border-slate-200'} rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none text-slate-700`}
              >
                <option value="" disabled>교육청을 선택하세요</option>
                {EDUCATION_OFFICES.map(office => (
                  <option key={office.code} value={office.code}>{office.name}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <label className="block text-sm font-bold text-slate-700 ml-1">학교명 입력</label>
            <input 
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="예: 한국고등학교"
              className="w-full h-14 px-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
            />
          </div>

          <div className="md:col-span-4 space-y-2">
            <label className="block text-sm font-bold text-slate-700 ml-1">조회 기간</label>
            <div className="flex items-center gap-2">
              <input 
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="flex-1 h-14 px-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
              />
              <span className="text-slate-400">~</span>
              <input 
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="flex-1 h-14 px-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <button 
              type="submit"
              disabled={loading}
              className="w-full h-14 bg-[#5c4ae3] hover:bg-[#4a39c9] active:bg-[#3e2ea5] text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <span>급식 조회하기</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Selected School Banner */}
        {selectedSchool && (
          <div className="mt-8 bg-indigo-50/50 border border-indigo-100 rounded-2xl px-6 py-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
             <div className="text-indigo-600">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
             </div>
             <p className="text-indigo-900 font-semibold">
               현재 선택된 학교: <span className="underline decoration-indigo-300 underline-offset-4">{selectedSchool.SCHUL_NM}</span>
             </p>
             <span className="ml-auto text-xs text-indigo-400 font-medium hidden md:block">{selectedSchool.ORG_RDNMA}</span>
          </div>
        )}

        {/* Results Section */}
        <div className="mt-12">
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 px-6 py-8 rounded-3xl text-center animate-in zoom-in-95 duration-200">
              <p className="font-bold text-lg mb-1">앗! 문제가 발생했어요</p>
              <p className="opacity-80">{error}</p>
            </div>
          )}

          {!error && meals.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {meals.map((meal, idx) => (
                <MealCard key={`${meal.MLSV_YMD}-${idx}`} meal={meal} />
              ))}
            </div>
          )}

          {!loading && !error && meals.length === 0 && !selectedSchool && (
            <div className="py-24 text-center text-slate-400 flex flex-col items-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </div>
              <p className="text-xl font-bold text-slate-500">검색 결과가 여기에 표시됩니다.</p>
              <p className="mt-2 text-slate-400">교육청을 선택하고 학교명을 입력하여 급식을 확인해보세요.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;
