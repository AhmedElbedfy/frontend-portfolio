<h1 align="center">🟢🔴🟡🔵 Simon Game</h1>

<p align="center">
  A browser version of the classic <strong>Simon</strong> memory game: watch the color sequence, repeat it, and see how many levels you can survive.<br><br>
  <a href="https://ahmedelbedfy.github.io/while-learning-projects/casual/simon-game/"><strong>🌐 Play it live →</strong></a>
  <br><sub>(the live copy is hosted in my <a href="https://github.com/AhmedElbedfy/while-learning-projects">Learning Projects</a> site)</sub>
</p>

---

## 🎮 How to play

1. Press **any key** to start.
2. Watch which color flashes, then click the same color.
3. Each level adds one more color to the sequence; repeat the whole sequence from the start.
4. One wrong click ends the game. Press any key to try again.

## ✨ Features

- Sound for every color plus a "wrong" buzzer (`sounds/`)
- Button press animations and a game-over flash
- Level counter in the heading

## 🛠️ Built with

- **HTML5**, **CSS3**
- **JavaScript** with **jQuery**

## 🗂️ Structure

```text
simon-game/
├── index.html
├── styles.css
├── app.js        # Game logic: sequence, user input, levels, game over
└── sounds/       # green, red, yellow, blue, wrong (.mp3)
```

## 💻 Run locally

```bash
git clone https://github.com/AhmedElbedfy/simon-game.git
cd simon-game
python3 -m http.server 8000
# open http://localhost:8000
```
