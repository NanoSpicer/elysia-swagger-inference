import swagger from "@elysiajs/swagger";
import Elysia, { t } from "elysia";



const app = new Elysia()
  .use(swagger())
  .post('/', () => {
    return {
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    }
  }, {

    response: {
      200: t.Object({
        id: t.String(),
        createdAt: t.Date(),
        updatedAt: t.Date(),
      }),
      404: t.Object({
        error: t.String(),
      }),
    }
  })

app.listen(3000, () => console.log("Server running on http://localhost:3000"));