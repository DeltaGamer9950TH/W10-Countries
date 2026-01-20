// src/app/api/countries/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. ไปดึงข้อมูลจาก External API (RestCountries)
    const response = await fetch('https://restcountries.com/v3.1/all');
    const data = await response.json();

    // 2. เลือกเอาเฉพาะข้อมูลที่จำเป็น (เพื่อไม่ให้ข้อมูลเยอะเกินไป)
    const formattedData = data.map((country) => ({
      name: country.name.common,
      capital: country.capital ? country.capital[0] : 'N/A',
      region: country.region,
      population: country.population,
      flag: country.flags.png
    }));

    // 3. ส่งข้อมูลกลับไปให้หน้าเว็บ
    // (ลองเรียงตามชื่อประเทศ A-Z สักหน่อย)
    formattedData.sort((a, b) => a.name.localeCompare(b.name));

    return NextResponse.json(formattedData);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}