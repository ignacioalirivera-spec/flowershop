const prisma = require('../prisma');


// 🔵 OBTENER TODOS LOS PRODUCTOS
exports.getAll = async () => {
    return await prisma.productos.findMany();
};


// 🟢 CREAR PRODUCTO
exports.create = async (data) => {
    return await prisma.productos.create({
        data: {
            nombre: data.nombre,
            descripcion: data.descripcion,
            precio: parseFloat(data.precio),
            stock: parseInt(data.stock),
            id_categoria: parseInt(data.id_categoria)
        }
    });
};


// 🟡 ACTUALIZAR PRODUCTO
exports.update = async (id, data) => {
    return await prisma.productos.update({
        where: { id_producto: parseInt(id) },
        data: {
            nombre: data.nombre,
            descripcion: data.descripcion,
            precio: parseFloat(data.precio),
            stock: parseInt(data.stock)
        }
    });
};


// 🔴 ELIMINAR PRODUCTO
exports.remove = async (id) => {
    return await prisma.productos.delete({
        where: { id_producto: parseInt(id) }
    });
};