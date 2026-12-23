const express = require("express");
const router = express.Router();
const { adminAuth } = require("../middleware/authMiddleware");
const multer = require('multer'); 
const upload = multer({ dest: 'uploads/'});
const { getCategoryList, createCategory, getCategoryById, deleteCategory, updateCategory, getCategoryProducts } = require("../controller/categoryController");

router.get("/", getCategoryList);
router.post("/create", adminAuth, upload.array('images'), createCategory);
router.get("/:id", getCategoryById);
router.delete("/:id", adminAuth, deleteCategory);
router.put("/:id", adminAuth, upload.array('images'), updateCategory);
router.get("/:id/products", getCategoryProducts);

module.exports = router;