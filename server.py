from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import math, os

app = Flask(__name__, static_folder=".", static_url_path="")
CORS(app)

# ---------- Game Logic ----------

def check_winner(board):
    wins = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]
    for a,b,c in wins:
        if board[a] == board[b] == board[c] and board[a] != "":
            return board[a]
    return None

def is_full(board):
    return "" not in board

def minimax(board, depth, is_max, alpha, beta, ai, human):
    winner = check_winner(board)
    if winner == ai:
        return 10 - depth
    elif winner == human:
        return depth - 10
    elif is_full(board):
        return 0

    if is_max:
        best = -math.inf
        for i in range(9):
            if board[i] == "":
                board[i] = ai
                val = minimax(board, depth + 1, False, alpha, beta, ai, human)
                board[i] = ""
                best = max(best, val)
                alpha = max(alpha, best)
                if beta <= alpha:
                    break
        return best
    else:
        best = math.inf
        for i in range(9):
            if board[i] == "":
                board[i] = human
                val = minimax(board, depth + 1, True, alpha, beta, ai, human)
                board[i] = ""
                best = min(best, val)
                beta = min(beta, best)
                if beta <= alpha:
                    break
        return best

# ---------- Routes ----------

@app.route("/")
def serve_index():
    # Serve the index.html file as homepage
    return send_from_directory(".", "index.html")

@app.route("/<path:path>")
def serve_static_files(path):
    # Serve other files (JS, CSS, etc.)
    if os.path.exists(path):
        return send_from_directory(".", path)
    return "File not found", 404

@app.route("/ai-move", methods=["POST"])
def ai_move():
    data = request.get_json()
    board = data["board"]
    ai = data["ai"]
    human = data["human"]

    best_score = -math.inf
    move = None
    for i in range(9):
        if board[i] == "":
            board[i] = ai
            score = minimax(board, 0, False, -math.inf, math.inf, ai, human)
            board[i] = ""
            if score > best_score:
                best_score = score
                move = i
    return jsonify({"best_move": move})

# ---------- Run Server ----------

if __name__ == "__main__":
    print("🎮 Tic Tac Toe AI Server running at: http://127.0.0.1:5000")
    app.run(debug=True)
