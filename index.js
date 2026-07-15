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

/* ==========================
   GET - Menampilkan Semua Data
========================== */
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

/* ==========================
   GET - Berdasarkan ID
========================== */
app.get('/biodata/:id', (req, res) => {

    const id = req.params.id

    pool.query(
        'SELECT * FROM biodata WHERE id = $1',
        [id]
    )
    .then(result => {

        if(result.rows.length == 0){
            return res.status(404).json({
                message: "Data tidak ditemukan"
            })
        }

        res.json(result.rows[0])

    })
    .catch(err => {
        console.error(err)
        res.status(500).json({
            message: "Terjadi kesalahan"
        })
    })

})

/* ==========================
   POST - Menambah Data
========================== */
app.post('/biodata', (req, res) => {

    const { nama, nim, kelas } = req.body

    pool.query(
        'INSERT INTO biodata (nama, nim, kelas) VALUES ($1, $2, $3) RETURNING *',
        [nama, nim, kelas]
    )
    .then(result => {
        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: result.rows[0]
        })
    })
    .catch(err => {
        console.error(err)
        res.status(500).json({
            message: "Gagal menambahkan data"
        })
    })

})

/* ==========================
   PUT - Mengubah Data
========================== */
app.put('/biodata/:id', (req, res) => {

    const id = req.params.id
    const { nama, nim, kelas } = req.body

    pool.query(
        'UPDATE biodata SET nama = $1, nim = $2, kelas = $3 WHERE id = $4 RETURNING *',
        [nama, nim, kelas, id]
    )
    .then(result => {

        if(result.rows.length == 0){
            return res.status(404).json({
                message: "Data tidak ditemukan"
            })
        }

        res.json({
            message: "Data berhasil diupdate",
            data: result.rows[0]
        })

    })
    .catch(err => {
        console.error(err)
        res.status(500).json({
            message: "Gagal mengupdate data"
        })
    })

})


app.delete('/biodata/:id', (req, res) => {

    const id = req.params.id

    pool.query(
        'DELETE FROM biodata WHERE id = $1 RETURNING *',
        [id]
    )
    .then(result => {

        if(result.rows.length == 0){
            return res.status(404).json({
                message: "Data tidak ditemukan"
            })
        }

        res.json({
            message: "Data berhasil dihapus",
            data: result.rows[0]
        })

    })
    .catch(err => {
        console.error(err)
        res.status(500).json({
            message: "Gagal menghapus data"
        })
    })

})

app.listen(port, () => {
    console.log(`App running on port ${port}.`)
})