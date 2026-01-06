// utils/gameLogic.js
export function createGame(players, words) {
  const impostorIndex = Math.floor(Math.random() * players);
  const word = words[Math.floor(Math.random() * words.length)];

  return Array.from({ length: players }, (_, index) => ({
    id: index,
    isImpostor: index === impostorIndex,
    word: index === impostorIndex ? null : word,
  }));
}
