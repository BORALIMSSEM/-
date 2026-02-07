// Simple NEIS tester script (CommonJS)
// Usage: node scripts/test-neis.cjs <officeCode> <schoolName> <fromDate> <toDate>
const fs = require('fs');
const path = require('path');

function loadConstants() {
  const file = fs.readFileSync(path.resolve(__dirname, '..', 'constants.ts'), 'utf8');
  const keyMatch = file.match(/NEIS_API_KEY\s*=\s*"([^"]+)"/);
  const urlMatch = file.match(/NEIS_BASE_URL\s*=\s*"([^"]+)"/);
  return {
    key: keyMatch ? keyMatch[1] : null,
    base: urlMatch ? urlMatch[1] : null
  };
}

async function fetchJson(url) {
  const res = await globalThis.fetch(url);
  const txt = await res.text();
  try { return JSON.parse(txt); } catch (e) { return { raw: txt }; }
}

async function main() {
  const [,, officeCode, schoolName, fromDate, toDate] = process.argv;
  if (!officeCode || !schoolName) {
    console.error('Usage: node scripts/test-neis.cjs <officeCode> <schoolName> <fromDate> <toDate>');
    process.exit(1);
  }

  const constants = loadConstants();
  if (!constants.key || !constants.base) {
    console.error('Could not read NEIS_API_KEY or NEIS_BASE_URL from constants.ts');
    process.exit(1);
  }

  // 1. Search school
  const schoolParams = new URLSearchParams({
    KEY: constants.key,
    Type: 'json',
    pIndex: '1',
    pSize: '10',
    ATPT_OFCDC_SC_CODE: officeCode,
    SCHUL_NM: schoolName
  });
  const schoolUrl = `${constants.base}/schoolInfo?${schoolParams.toString()}`;
  console.log('\nFetching schoolInfo ->', schoolUrl);
  const schoolData = await fetchJson(schoolUrl);
  console.log('schoolInfo response keys:', Object.keys(schoolData));
  console.log(JSON.stringify(schoolData, null, 2).slice(0, 2000));

  // Try to locate school code
  let schoolRow = null;
  if (schoolData && schoolData.schoolInfo) {
    for (const entry of schoolData.schoolInfo) {
      if (entry && entry.row) {
        schoolRow = Array.isArray(entry.row) ? entry.row[0] : entry.row;
        break;
      }
    }
  }
  if (!schoolRow) {
    console.error('\nNo school found in response.');
    process.exit(1);
  }
  console.log('\nFound school:', schoolRow.SCHUL_NM, 'code:', schoolRow.SD_SCHUL_CODE);

  // 2. Fetch meals
  const params = new URLSearchParams({
    KEY: constants.key,
    Type: 'json',
    ATPT_OFCDC_SC_CODE: officeCode,
    SD_SCHUL_CODE: schoolRow.SD_SCHUL_CODE,
  });
  if (fromDate) params.set('MLSV_FROM_YMD', fromDate.replace(/-/g, ''));
  if (toDate) params.set('MLSV_TO_YMD', toDate.replace(/-/g, ''));

  const mealUrl = `${constants.base}/mealServiceDietInfo?${params.toString()}`;
  console.log('\nFetching mealServiceDietInfo ->', mealUrl);
  const mealData = await fetchJson(mealUrl);
  console.log('mealServiceDietInfo response keys:', Object.keys(mealData));
  console.log(JSON.stringify(mealData, null, 2).slice(0, 4000));
}

main().catch(err => { console.error(err); process.exit(1); });
