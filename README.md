# 🎓 Tic Tac Toe Pro Edition — AI Powered

## 📌 Project Overview

This is an advanced **AI-powered Tic Tac Toe game** that implements **Minimax with Alpha–Beta Pruning**, featuring **AI Assist**, responsive UI, and a Python Flask backend. 

The project demonstrates strong fundamentals in **Artificial Intelligence, algorithms, and full-stack development**, making it suitable for **placements and internships**.

---

## 🚀 Features

* Play **Player vs AI** or **Player vs Player**
* **AI Assist Mode** – highlights the best move for the player
* Unbeatable AI using **Minimax + Alpha–Beta Pruning**
* Modern, interactive UI with **themes** (Dark, Glass, Neon)
* Scoreboard tracking wins, losses, and draws
* Animations and visual feedback for moves
* Full-stack implementation with **Flask backend** and frontend JS/HTML/CSS

---

## 🧠 Algorithms Used

### 1️⃣ Minimax Algorithm

* Explores all possible board states
* Maximizes AI outcome while minimizing the player’s score
* Guarantees optimal AI gameplay

### 2️⃣ Alpha–Beta Pruning

* Optimizes Minimax by eliminating unnecessary branches
* Improves computation speed significantly

### 3️⃣ Depth-Based Evaluation

* Faster wins are rewarded
* Slower losses are penalized

AI Win → 10 - depth
Human Win → depth - 10
Draw → 0

### screenshots

![alt text](image.png)
![alt text](image-1.png)


## 🛠 Tech Stack

* Frontend: HTML, CSS, JavaScript  
* Backend: Python, Flask  
* AI Logic: Minimax + Alpha–Beta Pruning  
* API: REST (JSON)

## ▶ How It Works

1. Player makes a move on the frontend
2. Current board state is sent to the **Flask backend**
3. AI evaluates the **best possible move** using Minimax + Alpha–Beta
4. Backend returns the optimal move via API
5. Frontend updates the board in real time

**AI Assist Mode:** highlights the suggested optimal move to help the player learn strategy

## ▶ Future Improvements

Difficulty levels (Easy / Medium / Hard)
Online multiplayer
Move history and replay

👩‍💻 Author

Manushri Deshpande
TY B.Tech Info-Tech Student