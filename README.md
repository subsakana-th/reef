# อควาเรียมขนฟู (Fluffy Aquarium / ふわふわ水族館)

ของเล่น 3 มิติในเบราว์เซอร์ของช่อง [ซับซากานะ](https://subsakana.netlify.app) เปิดที่ https://subsakana-th.github.io/reef/

- `index.html` ตัวหลัก `three.module.min.js` คลัง 3 มิติ
- `fish.js` รูปร่างและลายของปลาจากคลิป บรรทัดละชนิด ชื่อ ข้อมูล และลิงก์คลิปดึงจาก `data.js` ใน repo `SuphanutN/subsakana-website`
- `fish.webp` รูปย่อในสมุดปลา เรียงตามลำดับใน `fish.js`
- `lang.js` ข้อความไทย อังกฤษ ญี่ปุ่น
- `vote.json` ตัวเลือกโหวตปลาตอนต่อไป ปุ่มโหวตขึ้นเมื่อช่อง `api` มีที่อยู่
- `stats.js` สถิติ Google Analytics โหลดเฉพาะคนที่กดยินยอม
- `moved.js` รับดาวปลาและเซฟเกมจากที่อยู่เดิม
- `keeper/` เกมผู้พิทักษ์แนวขนฟู กำลังทดลองเล่น ยังไม่มีลิงก์จากหน้าเว็บ
  - `data.js` ปลา ศัตรู บอส ผู้ช่วย ด่าน และข้อความ 3 ภาษา ปรับความยากได้ที่นี่
  - `sim.js` กติกา `main.js` ภาพ ปุ่ม และเซฟ `sound.js` เสียง `art/` ภาพที่ถ่ายจากตัวขนฟู 3 มิติ
  - `cloud.js` ล็อกอินและเซฟบนคลาวด์ ใช้ Firebase เปิดใช้โดยใส่ค่าใน `config.js`
  - เปิดระบบล็อกอิน: สร้างโปรเจกต์ Firebase (แผน Spark ฟรี) > เพิ่มเว็บแอป > Authentication เปิด Email/Password และ Google > Authorized domains เพิ่ม `subsakana-th.github.io` > สร้าง Firestore แล้ววางกฎจาก `firestore.rules` > ใส่ค่าใน `config.js`
- `tools/` สคริปต์ทำรูปย่อปลา (`fish_webp.py`) ตรวจปลาใหม่ (`check_fish.py`) และภาพของเกม (`keeper-art/`)

แก้แล้วขึ้นเว็บเองผ่าน GitHub Pages ภายในราว 10 นาที
