-- rode so este arquivo se o banco volei ja existe (nao apaga nada)

USE volei;

-- link de avaliacao de uso unico: cada clique em copiar link gera um codigo novo
CREATE TABLE IF NOT EXISTS linkAvaliacao (
    idLink INT PRIMARY KEY AUTO_INCREMENT,
    codigo VARCHAR(40) NOT NULL UNIQUE,
    fkUsuario INT NOT NULL,
    usado TINYINT NOT NULL DEFAULT 0,
    dtCriacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fkLinkUsuario FOREIGN KEY (fkUsuario) REFERENCES usuario (idUsuario) ON DELETE CASCADE
);
