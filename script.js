const questions = [
  {text:"Dear customer, your account will be blocked in 2 hours. Verify now at secure-bank-verify.example and enter OTP.", answer:"Fraud", why:"Urgent threat, fake domain, asks OTP."},
  {text:"Your OTP is 482913. Do not share it with anyone. Bank will never ask for OTP.", answer:"Safe", why:"Warning message, no link, no money ask."},
  {text:"Hi Rahul, this is Priya from HR. You are shortlisted for a remote internship (Rs 25,000/month). Pay a refundable laptop security deposit of Rs 1,999 today to confirm your seat.", answer:"Fraud", why:"Fake job/internship, asks deposit money."},
  {text:"Your parcel is out for delivery today. Track in the official shopping app under Your Orders.", answer:"Safe", why:"No link, no money/OTP ask, use official app."},
  {text:"Congratulations! You won Rs 50,000 cashback. Scan this QR code and enter UPI PIN to receive money.", answer:"Fraud", why:"UPI PIN is only to send money, never to receive."},
  {text:"Dear Student, exam timetable is uploaded on the student portal. Login through the official university website to view it.", answer:"Safe", why:"Official website, no credential ask in message."},
  {text:"Hello, electricity department. Your power will be cut tonight. Download this app and share screen to pay immediately.", answer:"Fraud", why:"Threat, app download, screen sharing."},
  {text:"Hi, this is Sneha, your classmate. I lost my phone, this is my new number. Urgently send Rs 5,000 UPI for hospital, do not call me.", answer:"Fraud", why:"Impersonation, urgent money, do not verify."}
];

const quiz = document.getElementById("quiz");
questions.forEach((q, i) => {
  const div = document.createElement("div");
  div.className = "q";
  div.id = "q" + i;
  div.innerHTML = `<p><strong>Message ${i+1}:</strong> ${q.text}</p>
    <label><input type="radio" name="q${i}" value="Safe"> Safe</label>
    <label><input type="radio" name="q${i}" value="Fraud"> Fraud</label>
    <div class="feedback" id="f${i}"></div>`;
  quiz.appendChild(div);
});

document.getElementById("submitBtn").addEventListener("click", () => {
  let score = 0;
  questions.forEach((q, i) => {
    const chosen = document.querySelector(`input[name="q${i}"]:checked`);
    const box = document.getElementById("q" + i);
    const fb = document.getElementById("f" + i);
    box.classList.remove("correct", "wrong");
    if (chosen && chosen.value === q.answer) {
      score++;
      box.classList.add("correct");
      fb.textContent = "✅ Correct. " + q.why;
    } else {
      box.classList.add("wrong");
      fb.textContent = "❌ Correct answer: " + q.answer + ". " + q.why;
    }
  });
  const msg = score >= 7 ? "Excellent! You are fraud-aware." :
              score >= 5 ? "Good, but learn the red flags above." :
                           "Risky. Please read the 5 safety rules below.";
  document.getElementById("result").textContent = `Your score: ${score}/8 — ${msg}`;
  window.scrollTo({top: document.getElementById("result").offsetTop - 20, behavior: "smooth"});
});
