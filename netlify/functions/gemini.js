exports.handler = async function(event, context) {
  // อนุญาตให้หน้าเว็บเรียกใช้งานได้เฉพาะแบบ POST
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    // รับข้อความ (Prompt) ที่ส่งมาจากหน้าเว็บของคุณนุ๊ก
    const { prompt } = JSON.parse(event.body);
    
    // ดึง API Key ที่เราจะไปแอบตั้งค่าไว้ในระบบของ Netlify
    const API_KEY = process.env.GEMINI_API_KEY; 
    
    // URL สำหรับเรียกใช้งาน Gemini 1.5 Flash (โมเดลล่าสุดและเร็ว)
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

    // ส่งคำขอไปหา Google Gemini
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();

    // ส่งคำตอบกลับไปที่หน้าเว็บ
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "ไม่สามารถเชื่อมต่อกับ AI ได้ในขณะนี้" })
    };
  }
};