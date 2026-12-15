# แผนพัฒนา NEXTSELF AI

## MVP (8 สัปดาห์ตามแนวคิดการแข่งขัน)

1. สัปดาห์ 1–2: สัมภาษณ์นิสิต, ตรวจข้อมูลหลักสูตรและเกณฑ์ประเมิน
2. สัปดาห์ 3–5: โปรไฟล์, GPAX/คะแนน, เปรียบเทียบ Data/UX, แผนรายสัปดาห์
3. สัปดาห์ 6: เชื่อม backend และ AI, ตรวจสูตร, ทดสอบคำแนะนำและสิทธิข้อมูล
4. สัปดาห์ 7–8: ทดลองกับนิสิตประมาณ 30 คนและผู้ประเมิน 3 คนตามแผนที่ต้องอนุมัติ

## Backlog

- [x] โครงสร้าง starter, ตัวคำนวณ GPAX และ unit tests
- [ ] โปรไฟล์และข้อมูลหลักสูตรที่มีแหล่งอ้างอิง/วันที่ตรวจสอบ
- [ ] ระบบสมาชิกและการควบคุมสิทธิ์
- [ ] Backend สำหรับ Gemini API และ RAG
- [ ] เปรียบเทียบทักษะจากหลักฐาน
- [ ] แผนรายสัปดาห์ที่บันทึกและปรับได้
- [ ] NEXTSELF LAB ภารกิจสร้างหลักฐานเพิ่มเติม
- [ ] ระบบให้ผู้ใช้ตรวจแก้ข้อมูล/ลบข้อมูล และแผนประเมินคุณภาพ
- [ ] Deploy staging และทดสอบกับผู้ใช้

## Git workflow

เพื่อน clone จาก GitHub:

```bash
git clone https://github.com/manameisfyfah/NEXTSELF-AI.git
cd NEXTSELF-AI
npm install
```

ก่อนเริ่มงานใหม่:

```bash
git switch main
git pull origin main
git switch -c feature/profile
```

เมื่อทำงานเสร็จ:

```bash
npm test
git add .
git commit -m "feat: add profile page"
git push -u origin feature/profile
```

เปิด Pull Request ให้เพื่อน review ก่อน merge เข้า main. ใช้ชื่อ branch เช่น feature/grade-calculator, feature/ai-backend, feature/weekly-plan. ไม่ commit .env, API key หรือข้อมูลส่วนบุคคลจริง เนื่องจาก repository เป็น Public.
