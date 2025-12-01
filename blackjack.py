"""
Blackjack Simulator - Core Game Logic
"""

import random
from enum import Enum
from dataclasses import dataclass
from typing import List, Tuple


class Suit(Enum):
    HEARTS = "♥"
    DIAMONDS = "♦"
    CLUBS = "♣"
    SPADES = "♠"


class Rank(Enum):
    TWO = ("2", 2)
    THREE = ("3", 3)
    FOUR = ("4", 4)
    FIVE = ("5", 5)
    SIX = ("6", 6)
    SEVEN = ("7", 7)
    EIGHT = ("8", 8)
    NINE = ("9", 9)
    TEN = ("10", 10)
    JACK = ("J", 10)
    QUEEN = ("Q", 10)
    KING = ("K", 10)
    ACE = ("A", 11)

    def __init__(self, symbol: str, value: int):
        self.symbol = symbol
        self._value = value

    @property
    def value(self) -> int:
        return self._value


@dataclass
class Card:
    rank: Rank
    suit: Suit

    def __str__(self) -> str:
        return f"{self.rank.symbol}{self.suit.value}"

    @property
    def value(self) -> int:
        return self.rank.value


class Deck:
    def __init__(self, num_decks: int = 1):
        self.num_decks = num_decks
        self.cards: List[Card] = []
        self.reset()

    def reset(self) -> None:
        """Reset and shuffle the deck."""
        self.cards = []
        for _ in range(self.num_decks):
            for suit in Suit:
                for rank in Rank:
                    self.cards.append(Card(rank, suit))
        self.shuffle()

    def shuffle(self) -> None:
        """Shuffle the deck."""
        random.shuffle(self.cards)

    def deal(self) -> Card:
        """Deal a single card from the deck."""
        if len(self.cards) == 0:
            self.reset()
        return self.cards.pop()

    def __len__(self) -> int:
        return len(self.cards)


class Hand:
    def __init__(self):
        self.cards: List[Card] = []

    def add_card(self, card: Card) -> None:
        """Add a card to the hand."""
        self.cards.append(card)

    def clear(self) -> None:
        """Clear all cards from the hand."""
        self.cards = []

    @property
    def value(self) -> int:
        """Calculate the best value of the hand, accounting for Aces."""
        total = sum(card.value for card in self.cards)
        aces = sum(1 for card in self.cards if card.rank == Rank.ACE)

        # Convert Aces from 11 to 1 as needed to avoid busting
        while total > 21 and aces > 0:
            total -= 10
            aces -= 1

        return total

    @property
    def is_blackjack(self) -> bool:
        """Check if hand is a natural blackjack (Ace + 10-value card)."""
        return len(self.cards) == 2 and self.value == 21

    @property
    def is_busted(self) -> bool:
        """Check if hand has busted (over 21)."""
        return self.value > 21

    @property
    def is_soft(self) -> bool:
        """Check if hand has an Ace counted as 11."""
        total = sum(card.value for card in self.cards)
        aces = sum(1 for card in self.cards if card.rank == Rank.ACE)

        while total > 21 and aces > 0:
            total -= 10
            aces -= 1

        return aces > 0

    def __str__(self) -> str:
        return " ".join(str(card) for card in self.cards)

    def __len__(self) -> int:
        return len(self.cards)


class GameResult(Enum):
    PLAYER_WIN = "Player wins!"
    DEALER_WIN = "Dealer wins!"
    PUSH = "Push (tie)!"
    PLAYER_BLACKJACK = "Blackjack! Player wins!"
    PLAYER_BUST = "Player busts! Dealer wins!"
    DEALER_BUST = "Dealer busts! Player wins!"


class BlackjackGame:
    def __init__(self, num_decks: int = 1, starting_chips: int = 1000):
        self.deck = Deck(num_decks)
        self.player_hand = Hand()
        self.dealer_hand = Hand()
        self.chips = starting_chips
        self.current_bet = 0
        self.games_played = 0
        self.games_won = 0

    def place_bet(self, amount: int) -> bool:
        """Place a bet for the current hand."""
        if amount <= 0 or amount > self.chips:
            return False
        self.current_bet = amount
        return True

    def deal_initial_cards(self) -> None:
        """Deal initial two cards to player and dealer."""
        self.player_hand.clear()
        self.dealer_hand.clear()

        # Deal alternating cards (player, dealer, player, dealer)
        self.player_hand.add_card(self.deck.deal())
        self.dealer_hand.add_card(self.deck.deal())
        self.player_hand.add_card(self.deck.deal())
        self.dealer_hand.add_card(self.deck.deal())

    def player_hit(self) -> Card:
        """Player takes another card."""
        card = self.deck.deal()
        self.player_hand.add_card(card)
        return card

    def dealer_play(self) -> None:
        """Dealer plays according to standard rules (hit on 16 or less)."""
        while self.dealer_hand.value < 17:
            self.dealer_hand.add_card(self.deck.deal())

    def double_down(self) -> Tuple[bool, Card]:
        """Double the bet and take exactly one more card."""
        if self.current_bet > self.chips:
            return False, None

        self.chips -= self.current_bet
        self.current_bet *= 2
        card = self.deck.deal()
        self.player_hand.add_card(card)
        return True, card

    def determine_winner(self) -> GameResult:
        """Determine the winner and update chips accordingly."""
        self.games_played += 1
        result = None

        if self.player_hand.is_blackjack and not self.dealer_hand.is_blackjack:
            # Blackjack pays 3:2
            self.chips += int(self.current_bet * 2.5)
            self.games_won += 1
            result = GameResult.PLAYER_BLACKJACK
        elif self.player_hand.is_busted:
            result = GameResult.PLAYER_BUST
        elif self.dealer_hand.is_busted:
            self.chips += self.current_bet * 2
            self.games_won += 1
            result = GameResult.DEALER_BUST
        elif self.player_hand.value > self.dealer_hand.value:
            self.chips += self.current_bet * 2
            self.games_won += 1
            result = GameResult.PLAYER_WIN
        elif self.player_hand.value < self.dealer_hand.value:
            result = GameResult.DEALER_WIN
        else:
            # Push - return bet
            self.chips += self.current_bet
            result = GameResult.PUSH

        self.current_bet = 0
        return result

    def get_dealer_visible_card(self) -> Card:
        """Get the dealer's face-up card."""
        return self.dealer_hand.cards[0] if self.dealer_hand.cards else None

    def check_for_natural_blackjack(self) -> bool:
        """Check if either player has a natural blackjack."""
        return self.player_hand.is_blackjack or self.dealer_hand.is_blackjack

    @property
    def win_rate(self) -> float:
        """Calculate the player's win rate."""
        if self.games_played == 0:
            return 0.0
        return (self.games_won / self.games_played) * 100
