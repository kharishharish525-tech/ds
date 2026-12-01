const logger=(req,res,next)=>{
    console.log('URL Method:', req.method);
    console.log('URL:', req.originalUrl);
    next();
}

export default logger;