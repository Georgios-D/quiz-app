# Quiz App

Quiz-app är en enkel quiz app som hämtar frågor beroende på hur många frågor, vilken svårighetsgrad och vilket ämne man väljer. Frågor hämtas från en API från https://opentdb.com/api_config.php och visar slumpmässigt svaren med 4 multiple choice svar som man kan klicka i. Svaren visas på samma sida och berättar för användaren om de valt rätt eller fel. Appen har även en highscore sida som berättar pointstanding för en användare. 

**Live:** https://famous-dieffenbachia-436d46.netlify.app/
**GitHub:** https://github.com/Georgios-D/quiz-app

## Vad appen gör
Appen quizzar dig på dina kunskaper. Från vetenskap till general knowledge. Olika svårighetsgrader och resultat i slutet av quizzen. Du läggs till i leaderboard i slutet där du kan jämföra med dina tidigare sessioner.

## Kom igång
För att komma igång med appen kör man npm i, sedan npm run dev för att starta servern (lokalt). npm test för att se så att allt fungerar och npm run build för att bygga appen. 

## Lärandemål
| Nr | Lärandemål | Var det syns och hur |
|---|---|---|
| 16 | Planera, identifiera och lösa kodproblem med återanvändbarhet, tydlighet och god struktur | utils/, hooks/, services/, types/ – Logiken är uppdelad i mappar, calculateScore är en egen funktion, API anropen ligger utanför komponenterna. |
| 17 | Testa sin React-lösning för att öka kvaliteten | src/tests/ – 3 filer och 7 tester: poängfunktion, formulärvalidering, och klick på svar med en mock-up hook. |
| 18 | Programmera i React med TypeScript | types/Quiz.ts – TriviaQuestion, TriviaResponse, QuizQuestion, QuizSettings, typad state i ResultPage. |
| 19 | Jobba med verktyg som Vite | package.json, vite.config.ts – npm run dev och npm run build, Vitest bygger på Vite. |
| 20 | Publicera React-koden på en webbserver | Netlify + public/_redirects – Live-länken, att alla routes fungerar vid omladdning. |
| 21 | Hantera komponenter, Hooks och rendering | QuizPage, hooks/ – useState för currentIndex och userAnswers, egna hooks (useQuestions, useHighScores), olika rendering vid laddning, fel och data. |
| 22 | Lägga till eller utöka funktionalitet i ett frontend-gränssnitt | pages/ – Leaderboard, resultat, navigering och 404-sida. |
| 23 | Använda externa API:er och tredjepartstjänster | services/TriviaAPI.ts – axios mot Open Trivia DB, React Query sköter hämtning. |
| 24 | Programmera med JavaScript-biblioteken i React | Hela appen – react-bootstrap, React Router, React Query, React Hook Form, react-toastify. |
| 25 | Använda AI som hjälpmedel | Avnsittet AI-användning – AI har använts för att skapa mindre tester, utseende, tips och tricks och rådgivning. AI har också använts vid fall där djupare förklaring behövts för vissa moment och har stegvis visat vad som behöver göras och samtidigt förklat varför stegen tas. |
| 26 | Hantera fel, laddningsstatus och edge cases | QuizPage, ResultPage, Startpage – Laddning och fel, response_code 1, HTML-tecken som avkodas, saknad state i ResultPage, validering 1-50, 404. |
| 27 | Fatta beslut om komponentstruktur, dataflöden och tekniska lösningar | Avsnittet om dataflöde – Inställningar i URL:en, resultat via navigate-state, topplistan i Context eftersom flera sidor behöver den. |
| 28 | Skapa, vidareutveckla och kvalitetssäkra, inkl. begränsningar och förbättringar | Tester, npm run check, avsnittet begränsingar – Kvalitetsäkring med lint, typecheck och tester, plus hänvisning till begränsningar. |

## Komponentstruktur och dataflöde
Komponentstruktur:

pages/ StartPage, QuizPage, ResultPage, HighScoresPage, NotFoundPage. En sida per route.

components/	Navigation Återanvänds på alla sidor

hooks/	useQuestions, useHighScores	Logiken hålls utanför sidorna

services/	TriviaAPI.ts Den enda filen som pratar med API:t

utils/	calculateScore.ts En ren funktion som är lätt att testa

contexts/	HighScoreContext, HighScoreProvider	Delad topplista

types/	Quiz.ts	Alla typer på ett ställe

tests/	3 testfiler + setup.ts

Dataflöde:
Settings formulär -> URL -> useQuestions -> API -> QuizPage -> ResultPage -> Context -> localStorage

## Tester

calculateScore.test.tsx kontrollerar att calculateScore räknar rätt antal korrekta svar.

QuizPage.test.tsx kontrollerar att klick på ett svar ändrar poängen rätt och visar "rätt" knapp

StartPage.test.tsx kontrollerar formulärvalideringen. React Hook Form visar rätt felmeddelanden när användaren fyller i fel svar.

## AI-användning

Använde Claude som mitt hjälpverktyg med appen. Jag använde Claude efter varje steg för att förklara och påminna om vad som har gjorts. Fel som uppstod frågades i Claude om varför felet hade skett och vad man kan göra för att förebygga felet. Har inte använt så mycket utav Test Library tidigare så tog en del hjälp av AI med det och Claude hjälpte mig skapa testerna och förklarade hur de fungerade och vad som testades etc. Claude hjälpte även till att skapa README.md template för hur det ska se ut där jag kan enklast skriva in vad som behövs.

## Begränsningar och förbättringar

Förbättringar hade först och främst varit utseende på appen, den är väldigt bare bones just nu och kan gynnas av en touch-up. Kategorierna är hårdkodade och är inte så många vilket också kan ändras, leaderboard är spara i lokala browsern, finns ingen timer riktigt så man har all tid i världen att svara på frågorna. Skulle kunna skapa en one-time länk som man kan skicka till en vän för att spela mot varandra. En begränsning är att appen hanterar inte många anrop samtidigt så man får response_code 5 alltså max 1 anrop per 5 sekunder.