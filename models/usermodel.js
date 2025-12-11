const db = require('../config/db');

const getAllBooks = async () => {
    const [rows] = await db.query('SELECT * FROM buku');
    return rows;
};

const getBookByCode = async (code) => {
    const [rows] = await db.query(
        'SELECT * FROM buku WHERE kode_buku = ?', [code]
    );
    return rows[0];
};

const addBook = async (book) => {
    const { kode_buku , judul, pengarang, penerbit } = book;

    const query = `
        INSERT INTO buku (kode_buku, judul, pengarang, penerbit)
        VALUES (?, ?, ?, ?)
    `;

    const affected = await db.query(query, [kode_buku,judul,pengarang,penerbit]);

    return affected[0].affectedRows;
};

const delBook = async (id) => {
    const [result] = await db.query(
        "DELETE FROM buku WHERE kode_buku = ?",
        [id]
    );
    return result.affectedRows;
};

const updateBook = async (code, book) => {
    const { judul, pengarang, penerbit } = book
    const query = `
        UPDATE buku 
        SET judul = ?, pengarang = ?, penerbit = ?
        WHERE kode_buku = ?`
    const affected = await db.query(query, [judul,pengarang,penerbit,code]);

    return affected[0].affectedRows;
};


module.exports = {getAllBooks,getBookByCode,addBook,delBook,updateBook};

