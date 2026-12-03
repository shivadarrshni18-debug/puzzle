import{TILE}from'./constants.js';
// # = wall, . = floor, G = goal, C = energy core, P = player, X = hazard, S = shifting barrier
const raw=[
{id:1,name:'THE FIRST ROOM',kicker:'LEVEL 01 / TRAINING',description:'Push the energy core onto the target. You have three rewinds.',undo:3,time:0,rows:['##########','#........#','#..P.....#','#..C.....#','#.....G..#','#........#','#........#','##########'],shiftEvery:0},
{id:2,name:'SHIFTING REALITY',kicker:'LEVEL 02 / ADVANCED',description:'The gate blocks the core path until it shifts open. Solve the room before time runs out.',undo:2,time:75,rows:['##########','#........#','#..P..S..#','#..##....#','#..C..SG.#','#....X...#','#........#','##########'],shiftEvery:4}
];
export function getLevel(index){const source=raw[index];const grid=source.rows.map(row=>row.split('').map(ch=>ch==='#'?TILE.WALL:ch==='G'?TILE.GOAL:ch==='X'?TILE.HAZARD:ch==='S'?TILE.SHIFT:TILE.FLOOR));let player={x:1,y:1},crate={x:1,y:1},goal={x:1,y:1},hazards=[];source.rows.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='P')player={x,y};if(ch==='C')crate={x,y};if(ch==='G')goal={x,y};if(ch==='X')hazards.push({x,y});}));return{...source,grid,player,crate,goal,hazards};}
export const LEVEL_COUNT=raw.length;