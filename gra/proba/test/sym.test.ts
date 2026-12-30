import test from'node:test';import assert from'node:assert/strict';import{krok,novyi}from'../src/sym.ts';
test('однакове зерно дає однакову гру',()=>{const a=novyi(42,20),b=novyi(42,20);for(let i=0;i<6000;i++){krok(a);krok(b)}assert.deepEqual(a,b)});
test('збереження посеред гри не змінює майбутнього',()=>{const a=novyi(42,20);for(let i=0;i<999;i++)krok(a);const b=JSON.parse(JSON.stringify(a));for(let i=0;i<999;i++){krok(a);krok(b)}assert.deepEqual(a,b)});
test('інше зерно дає іншу гру',()=>{assert.notDeepEqual(novyi(1,5).duhy,novyi(2,5).duhy)});
