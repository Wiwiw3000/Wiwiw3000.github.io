# Туманний ліс: перша гра

Перші ~20–25 хвилин: шахта, кристал, культисти, Домовик, Лісовик, люди з факелами.

```bash
npm install
```

```bash
npm start
```

- `src/sym.ts`: правила гри, 10 кроків за секунду
- `src/malyunok.ts`, `src/gl.ts`: малювання
- `src/interfeis.ts`, `src/teksty.ts`: кнопки й тексти
- `src/ekonomika.json`: усі ціни й швидкості
- `test/sym.test.ts`: бот проходить гру до кінця (`npm test`)
- `pech/`: готує картинки з `gra/szkice/v2`
