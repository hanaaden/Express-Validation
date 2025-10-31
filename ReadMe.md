# Express Form Validation

let we start Middlewares, middleware in express js is function that works between or sit between yout HTTP requests and your route handler 
it can validate , modify or stop request before your route functions runs 

## why middleware

- seprate concerns like validation authentication logging each is reusable middleware 
- middlewares runs in order means they will run the way you registered in order 
like the process parse the body validate it and then handle the request 

# what is validation 
means check if the user input is correct before we use it or save it
think like this a user enters as email hello@ so this is not real email 
we need to check is the email valid before using it or store it

and middleware helper that runs before your main functions it can check the request and stop if something goes wrong 
in that case validation functions are middlewares 
they check everything only if its correct they let request continue

### install is what we need first 
```bash
npm init -y
npm install express express-validator body-parser
```
let we go step by step our code in index.js 

```js
const {check , validationResults} = require("express-validator")
```
we imported two functions from express-validator package 
check ( ) - is used to set rules for every input field 
for example 
```bash
check("email").isEmail()
```
means check if the email is valid 
and the other function that we called **validationResult ( )** collects the errors
that we found by that rules 

now 
```js
const bodyParse = require("body-parse")
const express = require("express")
const path = require("path")
const app = express()
```
first
```js
const bodyParse = require("body-parse")
```

body parse is middleware that lets express understand data that http requests

### why we need it 
express cant understand the data that inout fields sends from body cuz data comes 
into the server as raw format 
Express cant read req.body so body-parse changes data into JS objects 
like req.body.email
if your input sends data req.body wil be undefined unless body parse makes 
req.body.name

```js
const express = require("express")
```

this imports the express framework  in helps 
- create route like  **app.get**
- handle requests 
- use middlewares 

### why we need it 

node js can create server alone but its low level so express comes here to rescue 
and makes server developement easier and cleaner


```js
const path = require("path")
```
this is path modules helps handle files directory path safely

```js 
const app = express()
```
this calls function express and create instance app this **app** is main application
like **app.get() , app.post() , app.use() and app.listem()**
get and post are routes while use is getting middlewares for use and listen starts the server 

```js
var PORT = process.env.port || 3000;
```
this means if there is a port in the system already use it ot use port 3000

```js 
app.set("views" , path.join(_dirname))
```
tells express where to view templete views files they are html files that express can rendor and sent it into browser
_dirname means this folder absolute path 

```js 
app.use(bodyparser.urlencoded({ extended: false }));
app.use(bodyparser.json());
```

These two lines of code add middleware to your Express app to handle incoming request data. **app.use(bodyparser.urlencoded({ extended: false }))** tells Express to parse URL-encoded form data (the type sent by HTML forms) into a JavaScript object accessible via req.body; the extended: false option means it can only parse simple key-value pairs, which is enough for most forms. For example, if a form sends email=john@example.com&name=John+Doe, this middleware converts it to **req.body = { email: "john@example.com", name: "John Doe" }**. The second line, **app.use(bodyparser.json())**, allows Express to parse JSON data sent in requests, which is common in APIs, and similarly converts it into a JavaScript object in req.body. Together, these middleware functions ensure that any data submitted by the client—whether from a form or a JSON request—can be read and used in your routes, including for validation with express-validator.


This tells Express: “When someone visits the homepage (/) with a GET request, run the following function.”

every route has handlers req for request and res for response
```bash 
Browser → sends a request → Express → req & res → route handles → sends response back
```
and rendor tell express to rendor file 

The POST route **app.post("/saveData", [...], (req, res) => {...})** handles form submissions sent to /saveData. When a user submits the form, the data is sent in the request body, which has already been parsed by the body-parser middleware. Before the main route handler runs, the array of check() middleware validates each field: the email must be a valid email format and 10–30 characters long, the name must be 10–20 characters, the mobile number must be exactly 10 digits and numeric, and the password must be 8–10 characters. Each validation can produce a custom error message using .withMessage(). After the middleware runs, validationResult(req) collects all validation results. If there are any errors, the route responds with a 400 Bad Request and a JSON object containing all errors; if there are no errors, it responds with "Successfully validated". This route ensures that all submitted data meets the rules before being processed further, providing both error handling and success feedback.

