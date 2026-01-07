// utils/gameLogic.js
export function createGame(players, category, words, names) {
  const impostorIndex = Math.floor(Math.random() * players);
  const categoryWords = words[category];
  const word = categoryWords[Math.floor(Math.random() * categoryWords.length)];

  return Array.from({ length: players }, (_, index) => ({
    id: index,
    name: names[index],
    isImpostor: index === impostorIndex,
    word: index === impostorIndex ? null : word,
  }));
}
