import swagger from "@elysiajs/swagger";
import Elysia from "elysia";


const app = new Elysia()
  .use(swagger())
  .get('/', () => 'Hello World')
  .post('/', () => {
    return {
      message: 'hello world',
      age: 123,
      date: new Date()
    }
  })

app
  .listen(3000, () => console.log("Server running on http://localhost:3000"));