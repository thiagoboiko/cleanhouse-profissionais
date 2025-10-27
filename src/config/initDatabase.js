const { getPool, sql, closePool } = require('./database');

const createTables = async () => {
  try {
    const pool = await getPool();
    console.log('🔨 Criando tabelas...');

    // Tabela Profissionais
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Profissionais' AND xtype='U')
      CREATE TABLE Profissionais (
        id INT PRIMARY KEY IDENTITY(1,1),
        nome NVARCHAR(200) NOT NULL,
        email NVARCHAR(200) NOT NULL UNIQUE,
        telefone NVARCHAR(20) NOT NULL,
        cpf NVARCHAR(14) NOT NULL UNIQUE,
        endereco NVARCHAR(300),
        cidade NVARCHAR(100),
        estado NVARCHAR(2),
        cep NVARCHAR(10),
        foto NVARCHAR(500),
        descricao NVARCHAR(MAX),
        valorHora DECIMAL(10,2) DEFAULT 0,
        disponivel BIT DEFAULT 1,
        notaMedia DECIMAL(3,2) DEFAULT 0,
        totalAvaliacoes INT DEFAULT 0,
        dataCadastro DATETIME DEFAULT GETDATE(),
        ativo BIT DEFAULT 1
      )
    `);
    console.log('✅ Tabela Profissionais criada');

    // Tabela Avaliacoes
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Avaliacoes' AND xtype='U')
      CREATE TABLE Avaliacoes (
        id INT PRIMARY KEY IDENTITY(1,1),
        profissionalId INT NOT NULL,
        clienteId INT NOT NULL,
        agendamentoId INT,
        nota INT NOT NULL CHECK (nota >= 1 AND nota <= 5),
        comentario NVARCHAR(MAX),
        dataAvaliacao DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (profissionalId) REFERENCES Profissionais(id)
      )
    `);
    console.log('✅ Tabela Avaliacoes criada');

    // Tabela Disponibilidade
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Disponibilidade' AND xtype='U')
      CREATE TABLE Disponibilidade (
        id INT PRIMARY KEY IDENTITY(1,1),
        profissionalId INT NOT NULL,
        diaSemana INT NOT NULL CHECK (diaSemana >= 0 AND diaSemana <= 6),
        horaInicio TIME NOT NULL,
        horaFim TIME NOT NULL,
        ativo BIT DEFAULT 1,
        FOREIGN KEY (profissionalId) REFERENCES Profissionais(id)
      )
    `);
    console.log('✅ Tabela Disponibilidade criada');

    // Inserir dados de exemplo
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM Profissionais)
      BEGIN
        INSERT INTO Profissionais (nome, email, telefone, cpf, cidade, estado, descricao, valorHora, disponivel, notaMedia, totalAvaliacoes)
        VALUES 
          ('Maria Silva', 'maria.silva@email.com', '(41) 99999-1111', '111.111.111-11', 'Curitiba', 'PR', 'Profissional com 5 anos de experiência', 35.00, 1, 4.8, 23),
          ('João Santos', 'joao.santos@email.com', '(41) 99999-2222', '222.222.222-22', 'Curitiba', 'PR', 'Especialista em limpeza pesada', 40.00, 1, 4.9, 45),
          ('Ana Costa', 'ana.costa@email.com', '(41) 99999-3333', '333.333.333-33', 'São José dos Pinhais', 'PR', 'Atendimento personalizado', 32.00, 1, 4.7, 18)
      END
    `);
    console.log('✅ Dados de exemplo inseridos');
    console.log('🎉 Banco de dados inicializado com sucesso!');
    
  } catch (err) {
    console.error('❌ Erro ao criar tabelas:', err);
  } finally {
    await closePool();
  }
};

if (require.main === module) {
  createTables();
}

module.exports = { createTables };