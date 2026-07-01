
const elements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.2
});

elements.forEach(el => observer.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

window.addEventListener("scroll", function() {
    const hero = document.querySelector(".hero");
    let scroll = window.scrollY;
    hero.style.backgroundPositionY = scroll * 0.5 + "px";
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', function() {
        // تأثير بصري بسيط قبل الإرسال
        this.innerText = "جاري المعالجة...";
        this.style.opacity = "0.7";
    });
});

function sendWhatsApp(serviceName) {
    // 1. ضع رقم جوالك هنا بالصيغة الدولية (بدون صفرين وبدون علامة +)
    // مثال للسعودية: 9665xxxxxxxx
    const phoneNumber = "966500707667"; 

    // 2. تجهيز نص الرسالة التي ستصلك من العميل
    const message = `مرحباً Oxia Studio، لقد تصفحت موقعكم وأرغب في طلب خدمة: (${serviceName}). يرجى تزويدي بالتفاصيل.`;

    // 3. تحويل النص لصيغة يفهمها الرابط (URL Encoding)
    const encodedMessage = encodeURIComponent(message);

    // 4. إنشاء رابط الواتساب النهائي
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // 5. فتح الرابط في نافذة جديدة
    window.open(whatsappUrl, '_blank');
}
