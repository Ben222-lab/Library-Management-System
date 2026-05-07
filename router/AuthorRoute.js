const express = require("express");
const router = express.Router();

router.post("/Authors", () => {});
router.get("/Authors", () => {});
router.get("/Authors/:id", () => {});
router.put("/Authors/:id", () => {});
router.delete("/Authors/:id", () => {});

module.exports = router;