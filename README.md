# cluely shit

extracted + modified cluely desktop app. already built, just install deps and run it.

## Start

From the project root:

```sh
cd src/extracted/app
npm ci
npx electron .
```

thats it. `npm ci` installs the deps, `npx electron .` runs the app.

## notes

- ui bundle is in `src/extracted/app/dist`.
- electron main bundle is in `src/extracted/app/dist-electron`.
- no rebuild script in this extracted copy.
- login/session stuff lives outside this folder on your own machine. anyone else cloning this has to sign in with their own account.
- transcription is set to assemblyai multilingual streaming with language detection, so filipino/tagalog words are not stuck on the english-only model.
