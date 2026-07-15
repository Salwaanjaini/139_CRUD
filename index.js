import express from 'express'
import pg from 'pg'

const app = express()
const port = 3000

const { Pool } = pg

app.use(express.json())
app.use(
    express.urlencoded({
        extended: true,
    })
)

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'mahasiswa',
    password: 'Yogyakarta27',
    port: 5432,
})



app.get('/biodata', (req, res) => {

    pool.query('SELECT * FROM biodata ORDER BY id')
        .then(result => {
            res.json(result.rows)
        })
        .catch(err => {
            console.error(err)
            res.status(500).json({
                message: "Gagal mengambil data"
            })
        })

})

