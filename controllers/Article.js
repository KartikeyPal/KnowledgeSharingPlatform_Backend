import pool from "../config/database.js";
import { generateSummary } from "../services/googleAiService.js";

export const createArticle  = async(req,res)=>{
  try {
        const {title, content,  category, tags, } = req.body;
        if(!title || !content){
      return res.status(400).json({
                success:false,
        message: "title and content are required"
      })
    }
    let summary;

    try {
      summary = await generateSummary(content);
    } catch {
      summary = content.substring(0, 150);
    }

    const [result] = await pool.query(
      `insert into articles (title, content, summary, category, tags, author_id) values (?, ?, ?, ?, ?, ?)`,
      [title, content, summary, category, tags, req.user.id]
    );

    return res.status(201).json({
            success:true,
      message: "Article is created",
      articleId: result.insertId,
    });

    }catch (error) {
    return res.status(500).json({
            success:false,
      message: "Error creating the article"
    })
  }
}

export const getAllArticle = async(req,res)=>{
  try {
    const { q, category } = req.query;
    let query = `
          SELECT a.id, a.title, a.summary, a.category, a.created_at, u.username as author_name 
          FROM articles a 
          JOIN users u ON a.author_id = u.id 
          WHERE 1=1`;
    const values = [];

    if (q) {
      query += " and (a.title like ? or a.content like ? or a.tags like ?)";
      values.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }

    if (category) {
      query += " AND a.category = ?";
      values.push(category);
    }

    const [rows] = await pool.query(query, values);

    return res.status(200).json({
      success: true,
      articles: rows
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "someThing went wrong in article controller in getAllArticle",
    })
  }
}

export const getArticleById  = async(req,res)=>{
  try {
    const [rows] = await pool.query(
      `SELECT a.*, u.username as author_name, u.email as author_email 
             FROM articles a 
             JOIN users u ON a.author_id = u.id 
             WHERE a.id = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No article found"
      })
    }

    return res.status(200).json({
            success:true,
      message: "Article fetched successfully",
      article: rows[0]
    })
  } catch (error) {
    return res.status(500).json({
            success:false,
      message: "can not get article , try again later",
      devMessage: "someThing went wrong in article controller in getArticleById"
    })
  }
}

export const updateArticle = async(req,res)=>{
  try {
        const {title, content, category, tags} = req.body;

    const [rows] = await pool.query(
      "select author_id from articles where id = ?",
      [req.params.id]
    );

        if(rows.length===0){
      return res.status(404).json({
        success: false,
        message: "article not found"
      })
    }

        if(rows[0].author_id !== req.user.id){
      return res.status(403).json({
                success:false,
        message: "You are not the owner of this article"
      })
    }

    let summary;
    try {
      summary = await generateSummary(content);
    } catch {
      summary = content.substring(0, 150);
    }

    await pool.query(`update articles set title = ?, content = ?, summary =  ?, category=?, tags=? where id = ?`,
            [title,content,summary,category,tags,req.params.id]
    );

    return res.status(200).json({
            success:true,
      message: "aritcle updated successfully"
    });
  } catch (error) {
    return res.status(500).json({
            success:false,
      message: "can not update article right now , try again later",
      devMessage: "someThing went wrong in article controller in updateArticle"
    })
  }
}

export const deleteArticle = async (req, res) => {
  try {
    const articleId = req.params.id;
    const [rows] = await pool.query(
      "SELECT author_id FROM articles WHERE id = ?",
      [articleId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Article not found",
      });
    }

    if (rows[0].author_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this article",
      });
    }

    await pool.query(
      "DELETE FROM articles WHERE id = ?",
      [articleId]
    );

    return res.status(200).json({
      success: true,
      message: "Article deleted successfully",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error deleting article",
    });
  }
};

export const getMyArticles = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, summary, category, created_at FROM articles WHERE author_id = ? ORDER BY created_at DESC",
      [req.user.id]
    );

    return res.status(200).json({
      success: true,
      message: "User articles fetched successfully",
      articles: rows
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch user articles"
    });
  }
};