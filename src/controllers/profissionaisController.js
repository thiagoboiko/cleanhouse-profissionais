const { getPool, sql } = require('../config/database');

const getAllProfissionais = async (req, res) => {
  try {
    const pool = await getPool();
    const { disponivel, cidade } = req.query;

    let query = 'SELECT * FROM Profissionais WHERE ativo = 1';
    const request = pool.request();

    if (disponivel !== undefined) {
      query += ' AND disponivel = @disponivel';
      request.input('disponivel', sql.Bit, disponivel === 'true');
    }

    if (cidade) {
      query += ' AND cidade = @cidade';
      request.input('cidade', sql.NVarChar, cidade);
    }

    query += ' ORDER BY notaMedia DESC';
    const result = await request.query(query);
    res.json(result.recordset);
  } catch (err) {
    console.error('Erro ao buscar profissionais:', err);
    res.status(500).json({ error: 'Erro ao buscar profissionais', details: err.message });
  }
};

const getProfissionalById = async (req, res) => {
  try {
    const pool = await getPool();
    const { id } = req.params;

    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM Profissionais WHERE id = @id AND ativo = 1');

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Profissional não encontrado' });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    console.error('Erro ao buscar profissional:', err);
    res.status(500).json({ error: 'Erro ao buscar profissional', details: err.message });
  }
};

const createProfissional = async (req, res) => {
  try {
    const pool = await getPool();
    const { nome, email, telefone, cpf, endereco, cidade, estado, cep, foto, descricao, valorHora, disponivel } = req.body;

    const result = await pool.request()
      .input('nome', sql.NVarChar, nome)
      .input('email', sql.NVarChar, email)
      .input('telefone', sql.NVarChar, telefone)
      .input('cpf', sql.NVarChar, cpf)
      .input('endereco', sql.NVarChar, endereco || null)
      .input('cidade', sql.NVarChar, cidade || null)
      .input('estado', sql.NVarChar, estado || null)
      .input('cep', sql.NVarChar, cep || null)
      .input('foto', sql.NVarChar, foto || null)
      .input('descricao', sql.NVarChar, descricao || null)
      .input('valorHora', sql.Decimal(10, 2), valorHora || 0)
      .input('disponivel', sql.Bit, disponivel !== undefined ? disponivel : true)
      .query(`
        INSERT INTO Profissionais (nome, email, telefone, cpf, endereco, cidade, estado, cep, foto, descricao, valorHora, disponivel)
        OUTPUT INSERTED.*
        VALUES (@nome, @email, @telefone, @cpf, @endereco, @cidade, @estado, @cep, @foto, @descricao, @valorHora, @disponivel)
      `);

    res.status(201).json(result.recordset[0]);
  } catch (err) {
    console.error('Erro ao criar profissional:', err);
    if (err.number === 2627) {
      return res.status(400).json({ error: 'Email ou CPF já cadastrado' });
    }
    res.status(500).json({ error: 'Erro ao criar profissional', details: err.message });
  }
};

const updateProfissional = async (req, res) => {
  try {
    const pool = await getPool();
    const { id } = req.params;
    const { nome, email, telefone, cpf, endereco, cidade, estado, cep, foto, descricao, valorHora, disponivel } = req.body;

    const result = await pool.request()
      .input('id', sql.Int, id)
      .input('nome', sql.NVarChar, nome)
      .input('email', sql.NVarChar, email)
      .input('telefone', sql.NVarChar, telefone)
      .input('cpf', sql.NVarChar, cpf)
      .input('endereco', sql.NVarChar, endereco || null)
      .input('cidade', sql.NVarChar, cidade || null)
      .input('estado', sql.NVarChar, estado || null)
      .input('cep', sql.NVarChar, cep || null)
      .input('foto', sql.NVarChar, foto || null)
      .input('descricao', sql.NVarChar, descricao || null)
      .input('valorHora', sql.Decimal(10, 2), valorHora || 0)
      .input('disponivel', sql.Bit, disponivel !== undefined ? disponivel : true)
      .query(`
        UPDATE Profissionais
        SET nome = @nome, email = @email, telefone = @telefone, cpf = @cpf,
            endereco = @endereco, cidade = @cidade, estado = @estado, cep = @cep,
            foto = @foto, descricao = @descricao, valorHora = @valorHora, disponivel = @disponivel
        OUTPUT INSERTED.*
        WHERE id = @id AND ativo = 1
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Profissional não encontrado' });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    console.error('Erro ao atualizar profissional:', err);
    res.status(500).json({ error: 'Erro ao atualizar profissional', details: err.message });
  }
};

const deleteProfissional = async (req, res) => {
  try {
    const pool = await getPool();
    const { id } = req.params;

    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('UPDATE Profissionais SET ativo = 0 WHERE id = @id AND ativo = 1');

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Profissional não encontrado' });
    }

    res.status(204).send();
  } catch (err) {
    console.error('Erro ao remover profissional:', err);
    res.status(500).json({ error: 'Erro ao remover profissional', details: err.message });
  }
};

module.exports = {
  getAllProfissionais,
  getProfissionalById,
  createProfissional,
  updateProfissional,
  deleteProfissional
};