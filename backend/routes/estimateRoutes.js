const router = require("express").Router();
const { estimate } = require("../controllers/estimateController");
router.post("/", estimate);
module.exports = router;
