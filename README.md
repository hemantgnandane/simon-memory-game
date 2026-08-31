# 🎮 Simon Game Pro — Interactive Memory Challenge

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![jQuery](https://img.shields.io/badge/jQuery-3.7.1-0769AD?style=for-the-badge&logo=jquery&logoColor=white)](https://jquery.com/)
[![HTML5 / CSS3](https://img.shields.io/badge/HTML5%20%2F%20CSS3-Glassmorphism-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

A modern, responsive, cyber-themed implementation of the classic **Simon Memory Game** built with **HTML5**, **CSS3**, **JavaScript**, and **jQuery**. Test and enhance your cognitive memory with progressive color patterns, audio synthesis, and interactive game modes!

---

## ✨ Features

- 🧠 **Dynamic Pattern Generation**: Progressively generates random light and sound sequences that increase in length with each round.
- 🔊 **Dual Audio Engine**: Real-time sound effect playback with fallback to the browser's native **Web Audio API Oscillator Synthesizer**.
- 🎚️ **Multiple Game Modes**:
  - **Classic Mode**: Standard progression with speed scaling.
  - **Strict Mode ⚠️**: Instant reset on mistakes with zero second chances.
  - **Hyper Speed ⚡**: 2x faster sequence flashing for expert players.
- 💾 **Persistent High Score**: Stores highest cleared levels in `localStorage`.
- ⌨️ **Full Keyboard & Touch Support**: Play on mobile or desktop using keys `[Q, W, A, S]` or `[1, 2, 3, 4]`.
- 🎊 **Celebration Confetti**: Visual particles triggered upon breaking your personal record.
- 🎨 **Futuristic Neon Aesthetics**: Circular console with glowing LED indicators and tactile button feedback.

---

## 🕹️ Gameplay & Controls

| Action | Control (Mouse / Touch) | Keyboard Shortcut |
|---|---|---|
| **Start / Restart** | Click Center Button | `Space` / `Enter` |
| **Green Pad** | Click Top-Left Pad | `Q` or `1` |
| **Red Pad** | Click Top-Right Pad | `W` or `2` |
| **Yellow Pad** | Click Bottom-Left Pad | `A` or `3` |
| **Blue Pad** | Click Bottom-Right Pad | `S` or `4` |

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/hemantgnandane/simon-memory-game.git
cd simon-memory-game
```

### 2. Run Locally
Simply open `index.html` in any modern web browser or run using a local live server:
```bash
# Using Python
python -m http.server 8000

# Using Node / npx
npx serve
```
Open [http://localhost:8000](http://localhost:8000) in your browser.

---

## 📂 Project Structure

```
simon-memory-game/
├── index.html         # Semantic structure & board layout
├── styles.css         # Glassmorphism & neon glow styling
├── game.js            # Game loop, audio synthesizer & state
├── sounds/            # Audio sound effects (blue, green, red, yellow, wrong)
├── .gitignore         # Ignored files
└── README.md          # Documentation
```

---

## 🛠️ Built With

- **HTML5 & CSS3** (Flexbox, Grid, Glassmorphism, CSS Keyframe Animations)
- **Vanilla JavaScript (ES6+) & jQuery 3.7**
- **Web Audio API**
- **Canvas Confetti API**

---

## 👤 Author

**Hemant Nandane**
- GitHub: [@hemantgnandane](https://github.com/hemantgnandane)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
