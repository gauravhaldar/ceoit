import axios from 'axios';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function POST(request) {
  try {
    console.log('=== Marketing API Called ===');
    
    const body = await request.json();
    console.log('Request body received:', JSON.stringify(body, null, 2));

    const { companyName, companyDescription, companyUSP, companyGoal, companyPurpose } = body;

    if (!companyName || !companyDescription || !companyUSP || !companyGoal || !companyPurpose) {
      console.log('Missing required fields');
      return Response.json({ message: 'All fields are required' }, { status: 400 });
    }

    console.log('All fields validated successfully');

    if (!GEMINI_API_KEY) {
      return Response.json({ 
        message: 'Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables.' 
      }, { status: 500 });
    }

    console.log('Generating AI-powered marketing strategy with Gemini 2.0 Flash...');
    
    // Use direct REST API call to Gemini 2.0 Flash
    try {
      console.log('Using Gemini 2.0 Flash via REST API...');
      
      const prompt = `Generate a comprehensive marketing strategy for ${companyName}.

Company: ${companyName}
Description: ${companyDescription}
USP: ${companyUSP}
Goals: ${companyGoal}
Purpose: ${companyPurpose}

Create a detailed marketing strategy with these sections:

1. Target Audience Analysis
2. Brand Positioning Strategy  
3. Marketing Channels & Tactics
4. Content Strategy
5. Lead Generation & Conversion
6. Budget Allocation Recommendations
7. Timeline & Milestones
8. Success Metrics & KPIs

Format as a professional marketing strategy document.`;

      const response = await axios.post(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
        {
          contents: [
            {
              parts: [
                {
                  text: prompt
                }
              ]
            }
          ]
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-goog-api-key': GEMINI_API_KEY
          },
          timeout: 30000 // 30 seconds timeout
        }
      );

      if (response.data && response.data.candidates && response.data.candidates[0]) {
        const marketingStrategy = response.data.candidates[0].content.parts[0].text;
        
        console.log('Gemini 2.0 Flash API response received successfully');
        
        return Response.json({
          success: true,
          strategy: marketingStrategy,
          companyName,
          generatedAt: new Date().toISOString(),
          model: 'Gemini 2.0 Flash'
        }, { status: 200 });
      } else {
        throw new Error('Invalid response format from Gemini API');
      }
      
    } catch (geminiError) {
      console.log('Gemini 2.0 Flash API failed:', geminiError.message);
      
      // If Gemini fails due to quota, provide a helpful error message
      if (geminiError.message.includes('quota') || geminiError.message.includes('429')) {
        throw new Error('Gemini API quota exceeded. Please upgrade your Google Cloud plan or wait for quota reset. You can also get a new API key from Google AI Studio.');
      }
      
      throw geminiError;
    }

  } catch (error) {
    console.error('=== Gemini API Error ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    return Response.json({ 
      message: 'Failed to generate marketing strategy using AI. Please check your API key and try again.',
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 });
  }
}