const router = require("express").Router();
const c = require("../controllers/authController");

router.post("/register", c.register);
router.post("/verify", c.verify);
router.post("/login", c.login);
router.post("/forgot", c.forgot);
router.post("/reset", c.reset);

module.exports = router;
