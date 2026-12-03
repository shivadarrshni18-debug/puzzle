import{createEngine}from'./game.js';import{createUI,showScreen}from'./ui.js';import{bindInput}from'./input.js';
const ui=createUI(),engine=createEngine(ui);bindInput({move:engine.move,undo:engine.undo,canvas:ui.canvas});
ui.start.addEventListener('click',()=>{showScreen(ui,'game');engine.begin(0);});
ui.how.addEventListener('click',()=>showScreen(ui,'help));ui.helpBack.addEventListener('click',()=>showScreen(ui,'home'));
ui.exit.addEventListener('click',()=>{showScreen(ui,'home');});ui.undoButton.addEventListener('click',engine.undo);ui.restart.addEventListener('click',engine.restart);
document.addEventListener('visibilitychange',()=>{if(document.hidden){const s=engine.getState();if(s.status==='playing'&&s.level.time)s.status='paused';}});