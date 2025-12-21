// SUCCESS STORIES / PORTFOLIO DATA
// This file acts as a database for the portfolio section.

const staticPortfolioData = [
    {
        id: 1,
        title: "Commissioning 50MW Solar Plant",
        category: "Solar Farm Project",
        statusClass: "status-success",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80",
        description: "การตรวจสอบระบบไฟฟ้าก่อนจ่ายไฟเข้าระบบจริง ด้วยเครื่องมือ Megger ครบวงจร เพื่อความมั่นใจในความปลอดภัยสูงสุด",
        date: "2024-01-15"
    },
    {
        id: 2,
        title: "Substation Preventive Maintenance",
        category: "Maintenance",
        statusClass: "status-warning",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80",
        description: "บริการตรวจสอบหม้อแปลงไฟฟ้าขนาดใหญ่ ให้กับนิคมอุตสาหกรรมระยอง โดยทีมวิศวกรผู้เชี่ยวชาญ",
        date: "2023-11-20"
    },
    {
        id: 3,
        title: "Advanced Cable Fault Location",
        category: "Training",
        statusClass: "status-success",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80",
        description: "อบรมเชิงปฏิบัติการให้กับเจ้าหน้าที่ PEA กว่า 50 ท่าน เพื่อเพิ่มทักษะการค้นหาจุดเสียในสายเคเบิลใต้ดิน",
        date: "2023-10-05"
    },
    {
        id: 4,
        title: "Wind Turbine Insulation Test",
        category: "Renewable Energy",
        statusClass: "status-success",
        image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80",
        description: "การทดสอบค่าความเป็นฉนวนของขดลวด Generator ในกังหันลมผลิตไฟฟ้า จังหวัดนครราชสีมา",
        date: "2023-09-12"
    }
];

// Load additions from LocalStorage
const storedPortfolioData = JSON.parse(localStorage.getItem('meggerPortfolioItems')) || [];

// Combine items (Newest from storage first)
window.PortfolioData = [...storedPortfolioData, ...staticPortfolioData];
