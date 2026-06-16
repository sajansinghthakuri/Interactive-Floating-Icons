# 🌸 Interactive Floating Icons with GSAP

<div align="center">

### ✨ Transform Yourself — Interactive Floating Icons Animation

A beautiful and engaging hero section featuring floating emoji stickers that react dynamically to mouse movement using **GSAP**.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

</div>

---

## 🚀 Features

✨ Smooth floating sticker animations

🎯 Mouse interaction with realistic repulsion effect

⚡ Elastic GSAP transitions

🌈 Responsive hero section design

🎨 Modern clean UI

📱 Fully responsive layout

---

## 🎥 Preview

When users move their cursor around the page:

- Stickers gently float up and down.
- Nearby stickers move away from the cursor.
- Elements rotate dynamically.
- Smooth elastic animations create a playful experience.

---

## 🛠️ Built With

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **GSAP 3**

---

## 📂 Project Structure

```bash
📦 Interactive-Floating-Icons
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┗ 📜 script.js
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/interactive-floating-icons.git
```

Navigate to the project:

```bash
cd interactive-floating-icons
```

Open:

```bash
index.html
```

in your browser.

---

## 🧠 How It Works

### Floating Animation

Each sticker receives a random floating motion:

```javascript
gsap.to(sticker, {
  y: gsap.utils.random(-20, 20),
  duration: gsap.utils.random(2, 4),
  repeat: -1,
  yoyo: true,
});
```

### Mouse Repulsion

When the cursor enters the interaction radius:

```javascript
const force = (mouseRadius - distance) / mouseRadius;
```

The sticker moves away from the cursor with a force proportional to its distance.

### Elastic Return

Once the cursor leaves:

```javascript
ease: "elastic.out(1,0.5)";
```

creates a smooth bounce-back effect.

---

## 🎨 Customization

Change sticker emojis:

```html
<div class="sticker">🌸</div>
```

Adjust interaction radius:

```javascript
const mouseRadius = 250;
```

Modify floating intensity:

```javascript
gsap.utils.random(-20, 20);
```

Customize animation speed:

```javascript
duration: gsap.utils.random(2, 4);
```

---

## 🌟 Future Improvements

- Touch support for mobile devices
- Parallax background effects
- Dynamic sticker generation
- Theme switcher (Dark/Light)
- Scroll-triggered animations

---

## 👨‍💻 Author

**Sajan Singh Thakuri**

GitHub: https://github.com/sajansinghthakuri

---

## ⭐ Support

If you enjoyed this project:

🌟 Star the repository

🍴 Fork it

💡 Contribute new ideas

---

<div align="center">

### Made with ❤️ and GSAP

_"Bring static designs to life with animation."_

</div>
