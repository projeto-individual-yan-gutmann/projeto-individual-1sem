-- banco de dados do site de volei (MySQL)

DROP DATABASE IF EXISTS volei;
CREATE DATABASE volei;
USE volei;

-- usuarios: login e cadastro
CREATE TABLE usuario (
    idUsuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    posicao VARCHAR(20) NOT NULL,
    dtCadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chkPosicao CHECK (posicao IN ('levantador', 'ponteiro', 'central', 'oposto', 'libero', 'nao-sei'))
);

-- avaliacoes: cada linha e uma avaliacao enviada por um colega (notas de 0 a 10)
CREATE TABLE avaliacao (
    idAvaliacao INT PRIMARY KEY AUTO_INCREMENT,
    fkUsuario INT NOT NULL,
    saque TINYINT NOT NULL,
    recepcao TINYINT NOT NULL,
    levantamento TINYINT NOT NULL,
    ataque TINYINT NOT NULL,
    bloqueio TINYINT NOT NULL,
    defesa TINYINT NOT NULL,
    dtAvaliacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fkAvaliacaoUsuario FOREIGN KEY (fkUsuario) REFERENCES usuario (idUsuario) ON DELETE CASCADE,
    CONSTRAINT chkNotas CHECK (
        saque BETWEEN 0 AND 10 AND recepcao BETWEEN 0 AND 10 AND levantamento BETWEEN 0 AND 10
        AND ataque BETWEEN 0 AND 10 AND bloqueio BETWEEN 0 AND 10 AND defesa BETWEEN 0 AND 10
    )
);

-- link de avaliacao de uso unico: cada clique em copiar link gera um codigo novo
CREATE TABLE IF NOT EXISTS linkAvaliacao (
    idLink INT PRIMARY KEY AUTO_INCREMENT,
    codigo VARCHAR(40) NOT NULL UNIQUE,
    fkUsuario INT NOT NULL,
    usado TINYINT NOT NULL DEFAULT 0,
    dtCriacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fkLinkUsuario FOREIGN KEY (fkUsuario) REFERENCES usuario (idUsuario) ON DELETE CASCADE
);
