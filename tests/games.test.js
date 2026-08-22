const assert = require('assert');
const test = require('node:test');

test('Arcade Game Engines Logic', async (t) => {
  await t.test('Tic-Tac-Toe Win Checker', () => {
    const checkWin = (board) => {
      const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
      ];
      for (const [a, b, c] of wins) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          return board[a];
        }
      }
      return null;
    };

    assert.strictEqual(checkWin(['X','X','X', '', '', '', '', '', '']), 'X');
    assert.strictEqual(checkWin(['O','','', 'O','','', 'O','','']), 'O');
    assert.strictEqual(checkWin(['X','O','X', 'O','X','O', 'O','X','O']), null);
  });

  await t.test('15-Puzzle Solvability Parity Algorithm', () => {
    const isSolvable = (tiles) => {
      let inversions = 0;
      const flat = tiles.filter(x => x !== 0);
      for (let i = 0; i < flat.length; i++) {
        for (let j = i + 1; j < flat.length; j++) {
          if (flat[i] > flat[j]) inversions++;
        }
      }
      return inversions % 2 === 0;
    };

    assert.strictEqual(isSolvable([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0]), true);
  });
});
