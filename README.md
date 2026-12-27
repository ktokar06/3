# Appium: кроссплатформенная автоматизация

Проект содержит автоматизированные проверки Android-приложения из домашнего задания по UI Automator:

- пустое значение не заменяет ранее отображаемый текст;
- введённый текст открывается в новой Activity.

## Требования

- Node.js и npm;
- Android SDK и настроенный `ANDROID_HOME`/`ANDROID_SDK_ROOT`;
- Java JDK и настроенный `JAVA_HOME`;
- Android-эмулятор или подключённое устройство с включённой USB-отладкой;
- Appium 3 с драйвером UiAutomator2.

## Подготовка

```bash
npm install
npx appium driver install uiautomator2
```

По умолчанию тесты ищут APK по пути `../../09_UIAutomator/app/build/outputs/apk/debug/app-debug.apk` относительно папки проекта. Для другого расположения укажите путь через переменную `APP_APK`.

Если устройство не имеет serial `emulator-5554`, задайте его через `ANDROID_SERIAL`.

## Запуск

В отдельном терминале запустите сервер:

```bash
npm run server
```

Затем запустите тесты:

```bash
npm test
```

Пример с явным путём к APK и serial устройства:

```bash
APP_APK=/path/to/app-debug.apk ANDROID_SERIAL=emulator-5554 npm test
```

Для проверки окружения Appium используйте:

```bash
npm run doctor
```
