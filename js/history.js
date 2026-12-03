export function snapshot(state){return{player:{...state.player},crate:{...state.crate},moves:state.moves,shiftPhase:state.shiftPhase};}
export function saveHistory(state){state.history.push(snapshot(state));}
export function undoMove(state){if(state.undoLeft<=0||state.history.length===0)return false;const previous=state.history.pop();state.player=previous.player;state.crate=previous.crate;state.moves=previous.moves;state.shiftPhase=previous.shiftPhase;state.undoLeft-=1;state.status='playing';return true;}
export function resetHistory(state){state.history=[];state.undoLeft=state.level.undo;}