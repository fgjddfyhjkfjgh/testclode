# Blackjack Simulator

A simple command-line blackjack (21) simulator game written in Python.

## Features

- Classic blackjack gameplay against a dealer
- Proper card deck simulation with shuffling
- Ace handling (counts as 1 or 11)
- Hit, Stand, and Double Down options
- Dealer follows standard casino rules (hits on 16 or less, stands on 17+)
- Running score tracking across multiple hands

## How to Play

```bash
python main.py
```

## Game Rules

1. Both player and dealer are dealt two cards
2. Player can see both their cards and one of the dealer's cards
3. Player chooses to Hit (take another card), Stand (keep current hand), or Double Down (double bet, take one card)
4. Goal is to get as close to 21 as possible without going over (busting)
5. Face cards (J, Q, K) are worth 10, Aces are worth 1 or 11
6. Dealer must hit on 16 or less and stand on 17 or more
7. Blackjack (Ace + 10-value card) pays 3:2

## Project Structure

```
├── README.md
├── blackjack.py    # Core game logic (Card, Deck, Hand, Game classes)
└── main.py         # CLI interface
```

## Requirements

- Python 3.6+
- No external dependencies

## License

MIT License
