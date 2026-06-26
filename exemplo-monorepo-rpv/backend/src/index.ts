import express, { Response } from 'express'
import cors from 'cors'
import { login } from './controllers/authController'
import { AuthRequest, verifyJWT } from './middleware/authMiddleware'
import { db } from './database/connection'

const app = express()
const PORT = 5000

app.use(express.json())
app.use(cors())

const corsOptions = {
    origin: "*",
}

app.use(cors(corsOptions))

app.get('/', (req, res) => {
    res.status(200).json({ message: "Servidor rodando!" })
})

app.post('/login', login)

app.get('/perfil', verifyJWT, (req: AuthRequest, res: Response) => {
    res.status(200).json({ message: `Seja bem vindo! Seu id é ${req.userId}` })
})

app.get('/users', (req, res) => {
    // return res.status(400).json({ message: "Não habilitado!" })
    res.status(200).json({
        data: {
            infos: {
                users: [
                    { name: "Daniel", age: 35 },
                    { name: "Joel", age: 45 }
                ]
            }
        }
    })
})


app.post("/user/register", async (req, res) => {
    console.log('#'.repeat(50))
    console.log('req.body', req.body)
    console.log('#'.repeat(50))
    
    const { name, email, password } = req.body

    try {
        
        const existingUser = await db('users').where({ email }).first()
        
      
        if (existingUser) {
            return res
                .status(412)
                .json({ message: "Não foi possivel realizar a geração" });
        }

       
        await db.raw(
            `INSERT INTO users (name, email, password_hashed) VALUES (?, ?, ?)`,
            [name, email, password]
        )

        
        const savedUser = await db('users').where({ email }).first("name", "email");

        return res.status(200).json({ data: { user: savedUser } });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Não foi possivel realizar essa operação" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});