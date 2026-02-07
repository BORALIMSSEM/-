
import { NEIS_API_KEY, NEIS_BASE_URL } from '../constants';
import { NeisSchoolResponse, NeisMealResponse, School, MealInfo } from '../types';

export class NeisService {
  static async searchSchool(officeCode: string, schoolName: string): Promise<School[]> {
    const params = new URLSearchParams({
      KEY: NEIS_API_KEY,
      Type: 'json',
      pIndex: '1',
      pSize: '10',
      ATPT_OFCDC_SC_CODE: officeCode,
      SCHUL_NM: schoolName
    });

    try {
      const response = await fetch(`${NEIS_BASE_URL}/schoolInfo?${params.toString()}`);
      const data: NeisSchoolResponse = await response.json();
      
      // NEIS responses sometimes vary. Find the first element that contains `row`.
      if (data && (data as any).schoolInfo) {
        const info = (data as any).schoolInfo;
        for (const entry of info) {
          if (entry && entry.row) {
            // Ensure row is an array
            return Array.isArray(entry.row) ? entry.row : [entry.row];
          }
        }
      }
      return [];
    } catch (error) {
      console.error("Failed to search school:", error);
      return [];
    }
  }

  static async getMeals(officeCode: string, schoolCode: string, fromDate: string, toDate: string): Promise<MealInfo[]> {
    const params = new URLSearchParams({
      KEY: NEIS_API_KEY,
      Type: 'json',
      ATPT_OFCDC_SC_CODE: officeCode,
      SD_SCHUL_CODE: schoolCode,
      MLSV_FROM_YMD: fromDate,
      MLSV_TO_YMD: toDate
    });

    try {
      const response = await fetch(`${NEIS_BASE_URL}/mealServiceDietInfo?${params.toString()}`);
      const data: NeisMealResponse = await response.json();
      
      if (data && (data as any).mealServiceDietInfo) {
        const info = (data as any).mealServiceDietInfo;
        for (const entry of info) {
          if (entry && entry.row) {
            return Array.isArray(entry.row) ? entry.row : [entry.row];
          }
        }
      }
      return [];
    } catch (error) {
      console.error("Failed to fetch meals:", error);
      return [];
    }
  }

  static cleanMenuString(menu: string): string[] {
    if (!menu) return [];
    // Normalize various <br> variants and remove other tags
    const normalized = menu.replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\([^)]+\)/g, '') // remove parentheses (allergy numbers)
      .replace(/[0-9]+\./g, '') // remove numeric list markers like 1.
      .trim();

    return normalized
      .split(/\n+/)
      .map(item => item.replace(/&amp;/g, '&').trim())
      .filter(item => item.length > 0);
  }

  static formatDateToYMD(dateString: string): string {
    return dateString.replace(/-/g, '');
  }

  static formatYMDToDisplay(ymd: string): string {
    const year = ymd.substring(0, 4);
    const month = ymd.substring(4, 6);
    const day = ymd.substring(6, 8);
    return `${year}년 ${month}월 ${day}일`;
  }
}
