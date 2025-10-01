const jwt = require ("jsonwebtoken");
function autenticarToken(req, res, next) {
    const authHeader = req.headers["authoization"];
    const token = authHeader && authHeader.split(" ")[1];

    if(!token) {
        //status code 401 = Não autênticado
        return res.status(401).json({erro: "Usuário não autênticado"})
    }
    
    jwt.verify(token, "meu-segredo", (erro, usuario) => {
        if (erro) {
            res.json({ erro: "Seu token não é válido"});

        }

        req.usuario = usuario;
        next();
    })
};