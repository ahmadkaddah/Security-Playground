<div align="center">

# 🛡️ Security Playground

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![OWASP](https://img.shields.io/badge/OWASP_Top_10-13_Labs-00ff88?style=flat)

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Open-2ea44f?style=for-the-badge)](https://ahmadkaddah.github.io/Security-Playground/)

<img src="assets/banner.svg" alt="Security Playground banner" width="800">

</div>

---

An interactive, local **OWASP Top 10 & Web Security CTF Playground** with 13 hands-on vulnerability labs, **Vulnerable vs Patched** comparisons in key labs, live attack visualizers, progressive hints, and a built-in CTF score/rank tracker.

منصة تعليمية تفاعلية تضم 13 مختبراً عملياً لأشهر ثغرات أمن الويب وفق OWASP Top 10 مع مقارنة مباشرة بين الكود المصاب والكود الآمن ونظام تقدم ورتب CTF.

## ✨ Labs Included (13 Interactive Challenges)

| # | Lab | Category | OWASP Mapping |
|---|---|---|---|
| 1 | **Cross-Site Scripting (XSS)** | Client-Side | A03:2021 Injection |
| 2 | **SQL Injection (SQLi)** + Live Query Visualizer | Injection | A03:2021 Injection |
| 3 | **Clickjacking** + X-Ray Opacity Slider | Client-Side | A04:2021 Insecure Design |
| 4 | **CSRF Simulation** + Anti-CSRF Token Mode | Client-Side | A01:2021 Broken Access |
| 5 | **Hardcoded Credentials** | Auth | A07:2021 Auth Failures |
| 6 | **IDOR** + Simulated URL Bar & ACL Mode | Auth | A01:2021 Broken Access |
| 7 | **Security Misconfiguration** + Exposed Admin Panel | Recon | A05:2021 Misconfiguration |
| 8 | **Directory Listing** + Interactive File Viewer | Recon | A05:2021 Misconfiguration |
| 9 | **Weak Password Policy** | Auth | A07:2021 Auth Failures |
| 10 | **Base64 Is Not Encryption** + Built-in Decoder | Recon | A02:2021 Crypto Failures |
| 11 | **Client-Side CAPTCHA Bypass** | Client-Side | A04:2021 Insecure Design |
| 12 | **JWT Token Tampering (`alg: none`)** *(NEW)* | Auth | A07:2021 Auth Failures |
| 13 | **Path Traversal (`../../../etc/passwd`)** *(NEW)* | Injection | A01:2021 Broken Access |

> ⚠️ **Educational Use Only**: Never test security exploits on systems you do not own or lack explicit written authorization for.

## ✨ Features | المميزات

- **13 hands-on labs** with flags, XP, difficulty and OWASP mapping, plus search and category/difficulty filters.
- **CTF progress & rank tracker**: solved count, score and rank saved locally, with reset.
- **Progressive hints** in the labs, and **Vulnerable vs Patched** comparisons in key labs (XSS, SQLi, Clickjacking, CSRF, IDOR, JWT, Path Traversal).
- **Live visualizers** such as the SQL query visualizer and the Clickjacking X-Ray opacity slider.

### المميزات بالعربي

- **13 مختبراً عملياً** مع أعلام ونقاط XP ومستوى صعوبة وربط OWASP، إضافة إلى بحث وفلاتر حسب الفئة والصعوبة.
- **متتبع تقدم ورتب CTF**: عدد المختبرات المحلولة والنقاط والرتبة تُحفظ محلياً، مع إمكانية إعادة التعيين.
- **تلميحات متدرجة** في المختبرات، ومقارنات **الكود المصاب مقابل الكود الآمن** في مختبرات أساسية (XSS وSQLi وClickjacking وCSRF وIDOR وJWT وPath Traversal).
- **أدوات عرض حية** مثل عارض استعلام SQL المنفذ ومنزلق شفافية X-Ray في مختبر Clickjacking.

> ⚠️ للاستخدام التعليمي فقط. لا تختبر أي تقنية أمنية إلا على أنظمة بتملكها أو عندك إذن صريح لاختبارها.

## 📄 License | الترخيص

MIT — see [LICENSE](LICENSE).

رخصة MIT — شوف ملف [LICENSE](LICENSE).

---

<div align="center">

Made by [Ahmad Kaddah](https://github.com/ahmadkaddah) ✨

</div>
