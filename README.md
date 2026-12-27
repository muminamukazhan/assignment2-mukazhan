# Assignment 2: Movies API

- Full name: Mumina Mukazhan
- Group: SE-2530
- Last digit of student ID: 2
- Variant: 2 (Movies)

## Run

```
npm install
npm start
npm run dev
```

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | / | API info |
| GET | /api/movies?genre=sci-fi | List, optional filter |
| GET | /api/movies/:id | One movie |
| POST | /api/movies | Create |
| PUT | /api/movies/:id | Replace |
| PATCH | /api/movies/:id | Partial update |
| DELETE | /api/movies/:id | Delete |

## Architecture

A request first gets an ID, is registered by the logger and has its JSON body parsed by express.json(). The router matches the method and path and runs validation for POST, PUT and PATCH. The controller reads the request, calls the model and sends the JSON response. The model reads and writes the data file and holds the validation rules. Unknown paths go to notFound, and errors go to errorHandler.

## What Express replaced

- The routes array and the loop in router.js: express.Router()
- The readBody and parseBody helpers: express.json()
- Matching the id with regular expressions and parsing the URL with new URL(): req.params and req.query
- The sendJson helper with res.writeHead and JSON.stringify: res.status(), res.set(), res.json()
- The try/catch around every request in server.js: Express 5 passes them to the error handler

## AI usage statement

I used ChatGPT to clarify some Express.js and review my implementation.