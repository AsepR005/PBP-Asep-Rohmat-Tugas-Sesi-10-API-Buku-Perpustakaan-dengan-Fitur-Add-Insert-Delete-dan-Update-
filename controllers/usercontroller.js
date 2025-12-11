const usermodel = require('../models/usermodel');

const getAllBooks = async (req, res) => {
    try {
        const books = await usermodel.getAllBooks();
        res.json(books);
    } catch (error) {
        res.status(500).json({
            message: error.message,
            status: 500
        })
    }
}

const getBookByCode = async (req, res) => {
    try {
        const book = await usermodel.getBookByCode(req.params.kode_buku);

        if (!book) {
            return res.status(404).json({
                message: "Book not found",
            });
        }

    res.status(200).json(book);
    } 
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const addBook = async (req, res) => {
    const { kode_buku, judul, pengarang, penerbit } = req.body
    let iskode_buku = true
    let isjudul = true
    let ispengarang = true
    let ispenerbit = true
    let msg = ""

    if (!kode_buku){
        msg = msg + "Kode Buku wajib diisi"
        iskode_buku = false
    }
    if (!judul) {
        msg = msg + "Judul Buku wajib diisi"
        isjudul = false
    }
    if (!pengarang) {
        msg = msg + "Pengarang wajib diisi"
        ispengarang = false
    }
    if (!penerbit) {
        msg = msg + "Penerbit wajib diisi"
        ispenerbit = false
    }

    if(iskode_buku && isjudul && ispengarang && ispenerbit){

        try {
            const affected = await usermodel.addBook({kode_buku,judul,pengarang,penerbit});

            if (affected ==1) {
                res.status(201).json({
                    message: "Book added successfully",
                    data: { ...req.body },
                });
            } 
        } 
        catch (error) {
            res.status(400).json({
                message: error
            });
        }
    }
    else{
        res.status(400).json({msg:msg})
    }
}

const delBook = async(req,res)=>{
    try {
        const result = await usermodel.delBook(req.params.code)
        if(result==1){
            res.status(200).json({msg: "Delete success"})
        }
        else{
            res.status(400).json({msg: "Failed"})
        }

    } catch (error) {
        res.status(400).json({msg:error})
    }
}

const updateBook = async(req,res)=>{
    const {kode, judul, pengarang, penerbit} = req.body
    try {
        const affected = await usermodel.updateBook(req.params.code, req.body);
        if (affected == 1){
            res.status(200).json({msg: "Update Success"})
        }
        else{
            res.status(400).json({msg: "Update Failed"})
        }
    } catch (error) {
        res.status(400).json({msg: error})
    }
}


module.exports = { getAllBooks, getBookByCode, addBook , delBook, updateBook };