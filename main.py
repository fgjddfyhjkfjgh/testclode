#!/usr/bin/env python3
"""
Blackjack Simulator - Command Line Interface
"""

from blackjack import BlackjackGame, GameResult


def clear_screen():
    """Print newlines to simulate clearing the screen."""
    print("\n" * 2)


def print_banner():
    """Print the game banner."""
    print("=" * 50)
    print("        ♠ ♥ BLACKJACK SIMULATOR ♦ ♣")
    print("=" * 50)


def print_hand(name: str, hand, hide_second: bool = False):
    """Print a hand with its value."""
    if hide_second and len(hand.cards) >= 2:
        print(f"{name}: {hand.cards[0]} [??] (showing: {hand.cards[0].value})")
    else:
        print(f"{name}: {hand} (value: {hand.value})")


def print_game_state(game: BlackjackGame, hide_dealer: bool = True):
    """Print the current game state."""
    print("-" * 40)
    print_hand("Dealer", game.dealer_hand, hide_second=hide_dealer)
    print_hand("Player", game.player_hand)
    print("-" * 40)


def get_bet(game: BlackjackGame) -> int:
    """Get the player's bet amount."""
    while True:
        print(f"\nYour chips: ${game.chips}")
        try:
            bet = input("Enter your bet (or 'q' to quit): ").strip()
            if bet.lower() == 'q':
                return -1
            bet = int(bet)
            if bet <= 0:
                print("Bet must be positive!")
            elif bet > game.chips:
                print(f"You don't have enough chips! Max bet: ${game.chips}")
            else:
                return bet
        except ValueError:
            print("Please enter a valid number!")


def get_player_action(game: BlackjackGame) -> str:
    """Get the player's action (hit, stand, or double)."""
    can_double = len(game.player_hand) == 2 and game.current_bet <= game.chips

    while True:
        options = "[H]it, [S]tand"
        if can_double:
            options += ", [D]ouble"

        action = input(f"\n{options}: ").strip().lower()

        if action in ('h', 'hit'):
            return 'hit'
        elif action in ('s', 'stand'):
            return 'stand'
        elif action in ('d', 'double') and can_double:
            return 'double'
        else:
            print("Invalid action! Please try again.")


def play_hand(game: BlackjackGame) -> GameResult:
    """Play a single hand of blackjack."""
    game.deal_initial_cards()

    print_game_state(game, hide_dealer=True)

    # Check for natural blackjack
    if game.check_for_natural_blackjack():
        print_game_state(game, hide_dealer=False)
        return game.determine_winner()

    # Player's turn
    while not game.player_hand.is_busted:
        action = get_player_action(game)

        if action == 'hit':
            card = game.player_hit()
            print(f"\nYou drew: {card}")
            print_game_state(game, hide_dealer=True)

            if game.player_hand.is_busted:
                print("\n💥 BUST!")
                break

        elif action == 'double':
            success, card = game.double_down()
            if success:
                print(f"\nDoubled down! You drew: {card}")
                print_game_state(game, hide_dealer=True)
                if game.player_hand.is_busted:
                    print("\n💥 BUST!")
                break
            else:
                print("Cannot double - not enough chips!")

        elif action == 'stand':
            break

    # Dealer's turn (only if player hasn't busted)
    if not game.player_hand.is_busted:
        print("\n--- Dealer's turn ---")
        print_game_state(game, hide_dealer=False)

        game.dealer_play()

        if game.dealer_hand.value > game.dealer_hand.cards[0].value:
            print("\nDealer draws...")
            print_game_state(game, hide_dealer=False)

        if game.dealer_hand.is_busted:
            print("\n💥 Dealer BUSTS!")

    return game.determine_winner()


def play_game():
    """Main game loop."""
    clear_screen()
    print_banner()

    # Get starting chips
    while True:
        try:
            chips_input = input("\nEnter starting chips (default 1000): ").strip()
            if chips_input == "":
                starting_chips = 1000
            else:
                starting_chips = int(chips_input)
                if starting_chips <= 0:
                    print("Starting chips must be positive!")
                    continue
            break
        except ValueError:
            print("Please enter a valid number!")

    game = BlackjackGame(num_decks=6, starting_chips=starting_chips)

    print(f"\nStarting with ${game.chips} chips. Good luck!\n")

    # Main game loop
    while game.chips > 0:
        bet = get_bet(game)
        if bet == -1:
            break

        game.chips -= bet
        game.place_bet(bet)

        clear_screen()
        print(f"Bet: ${bet}")

        result = play_hand(game)

        print(f"\n>>> {result.value} <<<")
        print(f"\nChips: ${game.chips}")
        print(f"Win rate: {game.win_rate:.1f}% ({game.games_won}/{game.games_played})")

        if game.chips <= 0:
            print("\n💔 You're out of chips! Game over.")
            break

        play_again = input("\nPress Enter to continue (or 'q' to quit): ").strip()
        if play_again.lower() == 'q':
            break

    # Final stats
    print("\n" + "=" * 50)
    print("           FINAL STATISTICS")
    print("=" * 50)
    print(f"Games played: {game.games_played}")
    print(f"Games won: {game.games_won}")
    print(f"Win rate: {game.win_rate:.1f}%")
    print(f"Final chips: ${game.chips}")
    print(f"Net profit/loss: ${game.chips - starting_chips:+d}")
    print("=" * 50)
    print("\nThanks for playing! 🃏\n")


if __name__ == "__main__":
    try:
        play_game()
    except KeyboardInterrupt:
        print("\n\nGame interrupted. Thanks for playing!")
