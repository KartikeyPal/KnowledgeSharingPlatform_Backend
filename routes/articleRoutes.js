import express from 'express';
const router = express.Router();
import {
    createArticle,
    getAllArticle,
    getArticleById,
    updateArticle,
    deleteArticle,
    getMyArticles
} from '../controllers/Article.js';

import {verifyToken} from '../middleware/AuthMiddleware.js';
import { improveArticle,generateTagsController } from '../controllers/GeminiAi.js';

router.post('/articles',verifyToken,createArticle);
router.post('/ai/improve',verifyToken,improveArticle)
router.post("/ai/suggest-tags", verifyToken, generateTagsController);
router.get('/articles',getAllArticle);
router.get("/articles/my", verifyToken, getMyArticles);
router.get('/articles/:id',getArticleById);
router.put('/articles/:id', verifyToken,updateArticle);
router.delete('/articles/:id',verifyToken,deleteArticle);

export default router;