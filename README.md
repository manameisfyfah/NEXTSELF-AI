# NEXTSELF AI

**รู้จักตัวเอง วางแผนอนาคต** | Know Yourself. Build Your Future.

โครงการ AI for Future Workforce Competition — Track 1: Education, Campus Life & Productivity

แพลตฟอร์มผู้ช่วยวางแผนการเรียนและพัฒนาทักษะเฉพาะบุคคล โดยเชื่อมเกรด คะแนน ผลงาน ความสนใจ และเป้าหมายเข้าด้วยกัน เพื่อเปรียบเทียบเส้นทางและสร้างแผนพัฒนาที่ลงมือทำได้ เริ่มต้นจากนิสิตมหาวิทยาลัย (Data / UX) และมีวิสัยทัศน์ขยายตั้งแต่การเลือกสายเรียนถึงวัยทำงาน

## สถานะ repository

Starter prototype สำหรับทีม: React + Vite พร้อมตัวคำนวณ GPAX ที่ทดสอบได้, ตัวอย่างหน้าจอเปรียบเทียบเส้นทางและรายการงานรายสัปดาห์ ข้อมูลผู้ใช้และเส้นทางเป็นข้อมูลสมมติ ยังไม่มี API จริง, RAG, ระบบสมาชิก, ฐานข้อมูล, LINE OA หรือระบบประเมินทักษะอัตโนมัติ

## เริ่มใช้งาน

ติดตั้ง Node.js 22.12+ และ Git จากนั้นเปิด Terminal

```bash
git clone https://github.com/manameisfyfah/NEXTSELF-AI.git
cd NEXTSELF-AI
npm install
npm run dev
```

เปิด URL ที่แสดงใน Terminal (ปกติ http://localhost:5173)

```bash
npm test
npm run build
```

## สถาปัตยกรรมที่วางแผนไว้

- Frontend: React + Vite, responsive web app
- Backend: server-side API (วางแผน Node.js)
- AI: Gemini API + RAG จากข้อมูลหลักสูตรที่ตรวจสอบแล้ว
- Calculator: Rule-based, สูตรทดสอบแยกจาก LLM
- Data: วางแผน Firebase Auth / Firestore พร้อมการยินยอมและสิทธิการเข้าถึง
- NEXTSELF LAB: ภารกิจทดลองทักษะ เป็นฟีเจอร์เสริมสร้างหลักฐาน

ห้ามใส่ API key ใน frontend หรือ commit ลง Git. เก็บ secret ฝั่ง server เท่านั้น; ไม่ใช้ข้อมูลนิสิตจริงใน repo.

## การทำงานร่วมกัน

แบ่งงาน UI, backend/data, AI/evaluation และ review ข้ามกันตามความถนัด

อ่าน [แผนพัฒนาและวิธีทำงานร่วมกัน](docs/ROADMAP.md) ก่อนเริ่ม
