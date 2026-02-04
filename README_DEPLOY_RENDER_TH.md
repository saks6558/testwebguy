# Deploy เว็บนี้ขึ้น Render + MongoDB Atlas (แนะนำ)

เอกสารนี้ทำไว้ให้ทำตามได้ทีละขั้น จนเว็บออนไลน์ได้จริง โดยยังไม่ต้องซื้อโดเมนก่อน

## 0) เตรียมความพร้อมในเครื่อง (Local)

```bash
cd C:\Users\User\Desktop\WEB
npm install
npm start
```

เปิดเว็บ: http://localhost:3000

> แอดมิน: http://localhost:3000/admin

## 1) สร้าง MongoDB Atlas (ฐานข้อมูลออนไลน์)

1. สมัคร/ล็อกอิน: https://www.mongodb.com/atlas
2. Create (Free) Cluster
3. สร้าง Database User (username/password)
4. Network Access:
   - เพิ่ม IP ของ Render (ทำทีหลังได้) หรือชั่วคราวใช้ `0.0.0.0/0` เพื่อให้ทดสอบผ่าน (ไม่แนะนำระยะยาว)
5. Get connection string (Driver: Node.js)

จะได้ลิงก์หน้าตาประมาณนี้:

```
MONGO_URI=mongodb+srv://<user>:<pass>@<cluster>/meggerth?retryWrites=true&w=majority
```

## 2) Deploy ขึ้น Render

1. ไปที่ https://render.com
2. New + → **Web Service**
3. Connect repo (หรืออัปโหลด/ผูก GitHub)
4. ตั้งค่า
   - Build Command: `npm ci`
   - Start Command: `npm start`

### ตั้งค่า Environment Variables บน Render (สำคัญ)

เพิ่มค่าเหล่านี้ใน Render Dashboard → Environment:

- `NODE_ENV=production`
- `MONGO_URI=<mongodb atlas uri>`
- `SESSION_SECRET=<สุ่มยาวๆ>`
- `ADMIN_USERNAME=<ตั้งใหม่>`
- `ADMIN_PASSWORD=<ตั้งใหม่>`

> ห้ามเอารหัสจริงไป commit ใน git

## 3) เรื่อง uploads (รูปภาพ/ไฟล์)

โปรเจกต์นี้เสิร์ฟไฟล์จากโฟลเดอร์ `uploads/`.
- บน Render เครื่องจะเป็น ephemeral ถ้าไม่ทำ persistent disk
- ผมใส่ `render.yaml` ให้ mount disk ไว้ที่ `uploads/` แล้ว (ขนาด 1GB)

ถ้าคุณต้องการให้เสถียรกว่านี้ในระยะยาว แนะนำย้ายไปเก็บ S3/R2 แล้วเก็บแค่ URL ใน MongoDB

## 4) เช็คหลัง deploy

- หน้าเว็บหลัก: `https://<your-service>.onrender.com/`
- health check: `https://<your-service>.onrender.com/health`
- แอดมิน: `https://<your-service>.onrender.com/admin`

## 5) ผูกโดเมน (ทำทีหลัง)

เมื่อเว็บนิ่งแล้ว ค่อยซื้อโดเมน แล้วไปที่ Render → Custom Domains
Render จะให้ค่า DNS (CNAME/A) ไปตั้งที่ผู้ให้บริการโดเมน

---

ถ้าคุณบอกผมว่าใช้ GitHub repo ชื่ออะไร (หรือยังไม่ได้ใช้ git) ผมจะจัดไฟล์ให้พร้อมขึ้น repo + ทำขั้นตอน deploy ให้จบเป็น checklist แบบกดตามได้เลย
