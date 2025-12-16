const execTime = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`[EXEC TIME] ${req.method} ${req.originalUrl} - ${duration} ms`);
    });

    next();
};

module.exports = execTime;
