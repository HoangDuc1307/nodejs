
const delay = (req, res, next) => {
    setTimeout(() => {
        if (req.headers.authorization) {
            const token = req.headers.authorization.split(" ")[1];
            console.log("Token:", token);
        }
        next()
    }, 1500)
}

module.exports = delay;