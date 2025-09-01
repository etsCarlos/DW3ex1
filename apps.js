//@ Importa as bibliotecas e arquivos
const express = require("express");


//@ Configura o servidor
const app = express();
const port = 40000;
app.use(express.json());



//@ Inicia o servidor
app.listen(port, () => {
    console.log("App listening at port ${port}")
});

//@GetAllSalasDeAula

//@ Busca todas as salas de aula ativas
app.get('/api/salasdeaula', async (req, res) => {
    try {
        const query = 'SELECT * FROM salasdeaula WHERE removido = false';
        const result = await pool.query(query);
        res.status(200).json(result.rows);

    } catch (err) {
        console.error(err);
        res.status(500).send('Erro interno do servidor');
    }
});


//@GetSalasDeAulaByID

//@ Busca uma sala de aula por ID
app.get('/api/salasdeaula/:id', async (req, res) => {
    const { id } = req.params;

    try {
         const query = 'SELECT * FROM salasdeaula WHERE salasdeaulaid = $1 AND removido = false';
        const result = await pool.query(query, [id]);

        if (result.rows.length === 0) {
             return res.status(404).send('Sala de aula não encontrada ou já removida');
        }

         res.status(200).json(result.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).send('Erro interno do servidor');
    }
});


//@InsertSalasDeAula


//@ Insere uma nova sala de aula
app.post('/api/salasdeaula', async (req, res) => {
    
    const { descricao, localizacao, capacidade } = req.body;

    try {
         const query = 'INSERT INTO salasdeaula (descricao, localizacao, capacidade, removido) VALUES ($1, $2, $3, false) RETURNING *';
         const result = await pool.query(query, [descricao, localizacao, capacidade]);

         res.status(201).json(result.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).send('Erro interno do servidor');
    }
});
app.put('/api/salasdeaula/:id', async (req, res) => {
    const { id } = req.params;
    const { descricao, localizacao, capacidade } = req.body;

    try {
        const query = 'UPDATE salasdeaula SET descricao = $1, localizacao = $2, capacidade = $3 WHERE salasdeaulaid = $4 RETURNING *';
        const result = await pool.query(query, [descricao, localizacao, capacidade, id]);

        if (result.rows.length === 0) {
            return res.status(404).send('Sala de aula não encontrada');
        }

        res.status(200).json(result.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).send('Erro interno do servidor');
    }
})
app.delete('/api/salasdeaula/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const query = 'UPDATE salasdeaula SET removido = true WHERE salasdeaulaid = $1 RETURNING *';
        const result = await pool.query(query, [id]);

         if (result.rows.length === 0) {
            return res.status(404).send('Sala de aula não encontrada');
        }

        res.status(200).json({ message: 'Sala de aula removida com sucesso' });

    } catch (err) {
        console.error(err);
        res.status(500).send('Erro interno do servidor');
    }
});
