# Команды для загрузки на GitHub

## После создания репозитория на GitHub выполните:

### 1. Добавьте remote (замените URL на ваш):
```bash
git remote add origin https://github.com/ВАШ-USERNAME/НАЗВАНИЕ-РЕПОЗИТОРИЯ.git
```

### 2. Переименуйте ветку в main (если нужно):
```bash
git branch -M main
```

### 3. Загрузите код на GitHub:
```bash
git push -u origin main
```

## Альтернативный вариант (если используете SSH):
```bash
git remote add origin git@github.com:ВАШ-USERNAME/НАЗВАНИЕ-РЕПОЗИТОРИЯ.git
git branch -M main
git push -u origin main
```

## Если нужно обновить код позже:
```bash
git add .
git commit -m "Описание изменений"
git push
```
