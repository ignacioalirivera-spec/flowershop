const productosService = require('../services/productos.service');

// GET
exports.getProductos = async (req, res) => {
    try {
        const data = await productosService.getAll();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE
exports.createProducto = async (req, res) => {
    try {
        const data = await productosService.create(req.body);
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// UPDATE
exports.updateProducto = async (req, res) => {
    try {
        const data = await productosService.update(req.params.id, req.body);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE
exports.deleteProducto = async (req, res) => {
    try {
        await productosService.remove(req.params.id);
        res.json({ message: "Producto eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};