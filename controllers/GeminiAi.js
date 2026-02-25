import {improveContent,suggestTags} from '../services/googleAiService.js';

export const improveArticle = async (req, res) => {
    try{
    	const { content,title } = req.body;
  
    if(!content){
        return res.status(400).json({
            success: false,
            message: "Content required"
        });
    }
    const improved = await improveContent(content,title);
    return res.status(200).json({
        success: true,
        improvedContent: improved
    });
    }catch(error){
      return res.status(500).json({
        success: false,
        message: "something went wrong in GeminiAi.js in improveArticle"
      });
    }
  };


export const generateTagsController = async (req, res) => {
    try {
      const { content } = req.body;
      if(!content){
        return res.status(400).json({
          success: false,
          message: "Content is required"
        });
      }
      const tags = await suggestTags(content);
      return res.status(200).json({
        success: true,
        tags
      });
    }catch(error){
      return res.status(500).json({
        success: false,
        message: "something went wrong in GeminiAi.js in generateTagsController"
      });
    }
  };