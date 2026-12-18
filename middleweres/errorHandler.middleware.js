//Koi bi URL match na ho toh
const notFound = (req, res, next) => {
    res.status(404).json({ message: `Route not found : ${ req.method} ${req.originalUrl}` });
};

//Sare errors  idhar ayenge
const errorHandler = (err, req, res, next) => {
    console.log('Error : ', err.message);

    let status = err.status || 500;
    let message = err.message || 'Server error';

    if(err.name ===  'SequelizeUniqueConstraintError'){
        status = 409;
        message = 'This email already exist';
    }else if(err.type === 'entity.parse.failed'){
        status = 400;
        message = 'JSON format wrong';
    }

    if(status === 500) message = 'Internal server error';

    res.status(status).json({ message });
};

module.exports = { notFound, errorHandler };