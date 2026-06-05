module.exports = (req, res, next) => {

    const user = req.headers['user'];

    if (!user) {
        return res.status(401).json({
            error: 'No autorizado. Debes iniciar sesión.'
        });
    }

    try {
        req.user = JSON.parse(user);
        next();
    } catch (error) {
        return res.status(401).json({
            error: 'Token inválido'
        });
    }
};