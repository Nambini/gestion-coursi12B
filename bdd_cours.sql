CREATE DATABASE gestcours_i12b;
USE gestcours_i12b;

CREATE TABLE etudiants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL,
    prenom VARCHAR(50) NOT NULL,
    email VARCHAR(100)
);

CREATE TABLE matieres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL,
    description VARCHAR(255)
);

CREATE TABLE cours (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(100) NOT NULL,
    matiere_id INT NOT NULL,
    professeur VARCHAR(50),
    date_cours DATE,
    FOREIGN KEY (matiere_id) REFERENCES matieres(id)
);
