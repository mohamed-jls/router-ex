export function logger(req, res, next){
    console.log(req.method, req.path);
    next()
}

export function lastHandler(req, res){
    res.status(404).send('invalid path or methode')
}