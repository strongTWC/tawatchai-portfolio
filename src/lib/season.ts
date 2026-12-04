"use client";

import { useEffect, useState } from "react";

/** ธีมคริสต์มาสแสดงอัตโนมัติ 1 ธ.ค. – 6 ม.ค. (เวลาเครื่องผู้ชม) แล้วหายเอง ไม่ต้องแก้โค้ดย้อนกลับ */
export function isHolidaySeason(d = new Date()) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return m === 12 || (m === 1 && day <= 6);
}

/** false ตอน SSR แล้วค่อยเช็กหลัง mount เพื่อไม่ให้ hydration ไม่ตรงกัน */
export function useHolidaySeason() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isHolidaySeason()), []);
  return on;
}
