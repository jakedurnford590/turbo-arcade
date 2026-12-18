import {chooseColumn} from './four-rules.js';
self.onmessage=({data})=>self.postMessage(chooseColumn(data.board,data.turn,data.level));
