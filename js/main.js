// ===== ฟอร์มติดต่อ ส่งเข้าอีเมลด้วย Web3Forms =====
// ขอ Access Key ฟรีที่ https://web3forms.com (กรอกอีเมลที่จะรับข้อความ) แล้ววางแทนข้อความด้านล่าง
const ACCESS_KEY = "ใส่_ACCESS_KEY_ตรงนี้";

const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");
const say = (th, en) => (statusText.textContent = document.documentElement.lang === "th" ? th : en);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  // ยังไม่ได้ใส่ key: เปิดแอปอีเมลแทน
  if (ACCESS_KEY.startsWith("ใส่")) {
    const body = encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`);
    location.href = `mailto:natthanicha.hi@mail.wu.ac.th?subject=${encodeURIComponent(data.name)}&body=${body}`;
    return;
  }

  say("กำลังส่ง...", "Sending...");
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: ACCESS_KEY, ...data }),
    });
    const result = await res.json();
    if (!result.success) throw new Error();
    form.reset();
    say("ส่งข้อความสำเร็จแล้ว ขอบคุณค่ะ", "Message sent. Thank you!");
  } catch (e) {
    say("ส่งไม่สำเร็จ กรุณาลองใหม่หรือส่งอีเมลโดยตรง", "Could not send. Please try again or email directly.");
  }
});
