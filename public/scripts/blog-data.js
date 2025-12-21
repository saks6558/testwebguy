// BLOG DATA
// This file acts as a database for the blog section.

window.BlogData = [
    {
        id: 1,
        title: "เทคนิคการเลือกเครื่องทดสอบฉนวน (Insulation Tester)",
        date: "10 Dec 2024",
        author: "Engineering Team",
        image: "https://via.placeholder.com/800x400?text=Insulation+Testing", // Placeholder, ideally use real image
        content: `
            <p>การเลือกเครื่องทดสอบฉนวน (Insulation Tester) หรือที่เรียกติดปากว่า "Megger" ให้เหมาะสมกับงานเป็นสิ่งสำคัญมาก เพื่อความปลอดภัยและความแม่นยำในการวัด</p>
            <h3>1. ระดับแรงดันไฟฟ้า (Test Voltage)</h3>
            <p>ต้องเลือกเครื่องที่สามารถจ่ายแรงดันทดสอบได้สูงกว่าแรงดันใช้งานของอุปกรณ์ เช่น สำหรับระบบ 220V ควรใช้แรงดันทดสอบ 500V หรือสำหรับสายเคเบิล 11kV ควรใช้ 5kV หรือ 10kV tester.</p>
            <h3>2. ย่านการวัดความต้านทาน (Measurement Range)</h3>
            <p>งานบำรุงรักษาทั่วไปอาจต้องการวัดถึงระดับ GΩ (Gigohms) แต่งานวิเคราะห์ขั้นสูงอาจต้องใช้ถึง TΩ (Terohms).</p>
            <h3>3. มาตรฐานความปลอดภัย (Safety Rating)</h3>
            <p>ควรเลือกเครื่องที่มีระดับ CAT rating เหมาะสมกับจุดที่จะวัด เช่น งานวัดที่ตู้ Main Distribution Board ควรใช้ CAT IV 600V เป็นอย่างน้อย</p>
        `
    },
    {
        id: 2,
        title: "สรุปงานสัมมนาออนไลน์: Smart Grid Testing",
        date: "5 Dec 2024",
        author: "Marketing Team",
        image: "https://via.placeholder.com/800x400?text=Smart+Grid",
        content: `
            <p>เมื่อวันที่ 1 ธันวาคม ที่ผ่านมา Megger Thailand ได้จัดงานสัมมนาออนไลน์ในหัวข้อ "Challenges in Smart Grid Testing"</p>
            <p>โดยได้รับเกียรติจากผู้เชี่ยวชาญระดับโลกมาร่วมแชร์ประสบการณ์เกี่ยวกับการทดสอบ Relay Protection, Smart Meters และระบบสื่อสารในโครงข่ายไฟฟ้า</p>
            <blockquote>
                "ความท้าทายของ Smart Grid ไม่ใช่แค่เทคโนโลยี แต่คือการบูรณาการระบบเก่าและใหม่เข้าด้วยกันอย่างราบรื่น"
            </blockquote>
            <p>สามารถรับชมวิดีโอย้อนหลังได้ที่ YouTube Channel ของเราเร็วๆ นี้</p>
        `
    },
    {
        id: 3,
        title: "Megger คว้ารางวัลนวัตกรรมยอดเยี่ยมแห่งปี",
        date: "28 Nov 2024",
        author: "PR Department",
        image: "https://via.placeholder.com/800x400?text=Award+Winner",
        content: `
            <p>Megger มีความภูมิใจที่จะประกาศว่า ผลิตภัณฑ์รุ่นใหม่ SVERKER 900 ได้รับรางวัล "Product of the Year 2024" ในงาน Global Power Awards</p>
            <p>ด้วยฟีเจอร์ที่ปฏิวัติวางการทดสอบ Relay และ Substation Commissioning ที่รวมทุกฟังก์ชันไว้ในกล่องเดียว ทำให้ลดเวลาในการทำงานได้ถึง 50%</p>
            <p>สอบถามข้อมูลเพิ่มเติมเกี่ยวกับ SVERKER 900 ได้ที่ฝ่ายขายของเรา</p>
        `
    }
];
