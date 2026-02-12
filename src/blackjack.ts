import * as readline from 'readline';

type Suit = 'Hearts' | 'Diamonds' | 'Clubs' | 'Spades';
type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

interface Card {
  readonly suit: Suit;
  readonly rank: Rank;
}

const SUITS: Suit[] = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
const RANKS: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank });
    }
  }
  return deck;
}

function shuffle(deck: Card[]): void {
  for (let i: number = deck.length - 1; i > 0; i--) {
    const j: number = Math.floor(Math.random() * (i + 1));
    const tmp: Card = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
}

function drawCard(deck: Card[]): Card {
  const card: Card | undefined = deck.pop();
  if (!card) {
    throw new Error('The deck is empty.');
  }
  return card;
}

function cardNumericValue(card: Card): number {
  if (card.rank === 'A') return 11;
  if (card.rank === 'J' || card.rank === 'Q' || card.rank === 'K') return 10;
  return parseInt(card.rank, 10);
}

function handValue(hand: Card[]): number {
  let total: number = hand.reduce((acc: number, c: Card) => acc + cardNumericValue(c), 0);
  let aces: number = hand.filter((c: Card) => c.rank === 'A').length;
  while (total > 21 && aces > 0) {
    total -= 10; // count Ace as 1 instead of 11
    aces -= 1;
  }
  return total;
}

function displayHand(hand: Card[]): string {
  return hand.map((c: Card) => `${c.rank} of ${c.suit}`).join(', ');
}

function createReadlineInterface(): readline.Interface {
  return readline.createInterface({ input: process.stdin, output: process.stdout });
}

function question(rl: readline.Interface, promptText: string): Promise<string> {
  return new Promise<string>((resolve: (value: string) => void) => {
    rl.question(promptText, (answer: string) => resolve(answer.trim()));
  });
}

function dealerPlay(hand: Card[], deck: Card[]): void {
  const startValue: number = handValue(hand);
  console.log(`\nDealer hand: ${displayHand(hand)} (Total: ${startValue})`);

  while (handValue(hand) < 17) {
    const drawnCard: Card = drawCard(deck);
    hand.push(drawnCard);
    console.log(`Dealer draws: ${drawnCard.rank} of ${drawnCard.suit} (Total: ${handValue(hand)})`);
  }
}

async function playRound(): Promise<void> {
  const deck: Card[] = createDeck();
  shuffle(deck);

  const playerHand: Card[] = [drawCard(deck), drawCard(deck)];
  const dealerHand: Card[] = [drawCard(deck), drawCard(deck)];

  const rl: readline.Interface = createReadlineInterface();

  try {
    // Player turn
    while (true) {
      const playerTotal: number = handValue(playerHand);
      console.log(`\nYour hand: ${displayHand(playerHand)} (Total: ${playerTotal})`);
      console.log(`Dealer shows: ${dealerHand[0].rank} of ${dealerHand[0].suit}`);

      if (playerTotal > 21) {
        console.log('You busted! Dealer wins.');
        return;
      }

      const ans: string = (await question(rl, 'Hit or Stand? (h/s): ')).toLowerCase();
      if (ans === 'h' || ans === 'hit') {
        playerHand.push(drawCard(deck));
        continue;
      }
      if (ans === 's' || ans === 'stand') {
        break;
      }
      console.log('Please answer with "h" (hit) or "s" (stand).');
    }

    // Dealer turn (using the dedicated dealer function)
    dealerPlay(dealerHand, deck);

    const playerFinal: number = handValue(playerHand);
    const dealerFinal: number = handValue(dealerHand);
    console.log(`\nFinal Hands:`);
    console.log(`You: ${displayHand(playerHand)} (Total: ${playerFinal})`);
    console.log(`Dealer: ${displayHand(dealerHand)} (Total: ${dealerFinal})`);

    if (dealerFinal > 21 || playerFinal > dealerFinal) {
      console.log('You win!');
    } else if (playerFinal < dealerFinal) {
      console.log('Dealer wins.');
    } else {
      console.log('Push (tie).');
    }
  } finally {
    rl.close();
  }
}

(async function main(): Promise<void> {
  console.log('Welcome to Text Blackjack (TypeScript)');
  try {
    await playRound();
  } catch (err) {
    console.error('Error:', err instanceof Error ? err.message : String(err));
  }
})();
