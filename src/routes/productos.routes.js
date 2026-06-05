const authMiddleware =
require('../middlewares/auth.middleware');

const express = require('express');
const router = express.Router();

const productosController =
require('../controllers/productos.controller');

router.post(
    '/productos',
    authMiddleware,
    productosController.createProducto
);
router.get('/productos', productosController.getProductos);
router.put(
    '/productos/:id',
    authMiddleware,
    productosController.updateProducto
);

router.delete(
    '/productos/:id',
    authMiddleware,
    productosController.deleteProducto
);
module.exports = router;