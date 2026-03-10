import express from "express"

const app = express()
const port = 3000

app.use(express.json())

app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome</h1>
        <p>This is my NodeJS Express Project</p>
    `)
})

app.get("/aboutme", (req, res) => {
    res.send(`
        <h1>About Me</h1>
        <p>Nama: Aa Setya</p>
        <p>Mahasiswa IT</p>
    `)
})

const username = "Aa" 

app.get(`/user/${username}`, (req, res) => {
    res.status(200).json({message: "GET user success"})
})

app.post(`/user/${username}`, (req, res) => {
    res.status(200).json({message: "POST user success"})
})

app.put(`/user/${username}`, (req, res) => {
    res.status(200).json({message: "PUT user success"})
})

app.patch(`/user/${username}`, (req, res) => {
    res.status(200).json({message: "PATCH user success"})
})

app.delete(`/user/${username}`, (req, res) => {
    res.status(200).json({message: "DELETE user success"})
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})