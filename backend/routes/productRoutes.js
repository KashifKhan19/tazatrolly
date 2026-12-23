const express = require("express");
const router = express.Router();
const { 
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    deleteProductImage,
    searchProducts,
    getRelatedProducts
} = require("../controller/productController");
const { adminAuth } = require("../middleware/authMiddleware");
const multer = require('multer'); 
const upload = multer({ dest: 'uploads/'});

router.get("/", getAllProducts);
router.get("/search", searchProducts);
router.get("/:id", getProductById);
router.post("/", adminAuth, upload.array('images'), createProduct); 
router.put("/:id", adminAuth, upload.array('images'), updateProduct);
router.delete("/:id", adminAuth, deleteProduct); 
router.delete("/:id/images", adminAuth, deleteProductImage); 
router.get("/:id/related", getRelatedProducts);


module.exports = router;
