
export interface EducationOffice {
  code: string;
  name: string;
}

export interface School {
  ATPTN_LCDC_CODE: string;
  SD_SCHUL_CODE: string;
  SCHUL_NM: string;
  ORG_RDNMA: string;
}

export interface MealInfo {
  MLSV_YMD: string;
  MLSV_FME_NM: string; // 중식, 석식 등
  DDISH_NM: string;    // 메뉴 (HTML 포함)
  NTR_INFO: string;    // 영양정보
  CAL_INFO: string;    // 칼로리
}

export interface NeisSchoolResponse {
  schoolInfo?: [
    { head: any[] },
    { row: School[] }
  ];
}

export interface NeisMealResponse {
  mealServiceDietInfo?: [
    { head: any[] },
    { row: MealInfo[] }
  ];
}
