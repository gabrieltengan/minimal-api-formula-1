import fastify from "fastify"
import cors from "@fastify/cors"

const server = fastify({ logger: true })

server.register(cors, {
    origin: "*",
})

export const teams = [
  {
    id: 1,
    name: "McLaren",
    base: "Woking, United Kingdom",
    powerUnit: "Mercedes"
  },
  {
    id: 2,
    name: "Ferrari (Scuderia Ferrari)",
    base: "Maranello, Italy",
    powerUnit: "Ferrari"
  },
  {
    id: 3,
    name: "Mercedes-AMG Petronas",
    base: "Brackley, United Kingdom",
    powerUnit: "Mercedes"
  },
  {
    id: 4,
    name: "Red Bull Racing",
    base: "Milton Keynes, United Kingdom",
    powerUnit: "Honda RBPT"
  },
  {
    id: 5,
    name: "Williams (Atlassian Williams Racing)",
    base: "Grove, United Kingdom",
    powerUnit: "Mercedes"
  },
  {
    id: 6,
    name: "Aston Martin Aramco",
    base: "Silverstone, United Kingdom",
    powerUnit: "Mercedes" // Honda a partir de 2026
  },
  {
    id: 7,
    name: "Racing Bulls (RB F1 Team)",
    base: "Faenza, Italy",
    powerUnit: "Honda RBPT"
  },
  {
    id: 8,
    name: "Kick Sauber (Sauber)",
    base: "Hinwil, Switzerland",
    powerUnit: "Ferrari"
  },
  {
    id: 9,
    name: "Haas F1 Team",
    base: "Kannapolis, United States",
    powerUnit: "Ferrari"
  },
  {
    id: 10,
    name: "Alpine (BWT Alpine F1 Team)",
    base: "Enstone, United Kingdom",
    powerUnit: "Alpine (Renault)"
  }
];


const drivers = [
    { id: 1, name: "Max Verstappen", teams: "Red Bull Racing"},
    { id: 2, name: "Lewis Hamilton", teams: "Ferrari"},
    { id: 3, name: "Lando Norris", teams: "McLaren"},
]

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200)
    return { teams }
})

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200)
    return { drivers }
})

interface DriverParams{
    id: string
}

//route params
server.get<{Params: DriverParams}>("/drivers/:id", async (request, response) => {
    const id = parseInt(request.params.id)
    const driver = drivers.find((d) => d.id === id)

    if(!driver){
        response.type("application/json").code(404)
        return { message: "Driver Not Found"}
    } else {
        response.type("application/json").code(200)
        return { driver}
    }
})

server.listen({port: 3333}, () => {
    console.log("Server init");
    
})