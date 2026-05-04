import { http, HttpResponse } from "msw";
import { setupServer } from 'msw/node'

const handlers=[
    http.get("https://api.chucknorris.io/jokes/random",()=>{
        return HttpResponse.json({value:"hahahaha"},{status:200})
    }),
    http.get("http://localhost:3000/heroes",()=>{
        return HttpResponse.json([
            {id:1, name:"Super Man", strength:10},
            {id:2, name:"Bat Man", strength:20},
        ],{status:200})
    })
]

export const server=setupServer(...handlers)