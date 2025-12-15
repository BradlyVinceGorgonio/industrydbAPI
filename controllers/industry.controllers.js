const client = require('../config/db');

const getIndustries = async (req, res) => {
       const industryid = req.query.industryid || "All";
    try {

        const result = await client `SELECT * FROM public.get_industry(${industryid})`;
        
        res.status(200).json(result);

        
    } catch (error) {

        console.error('Error fetching industries:', error);
        res.status(500).json({ error: 'Failed to fetch industries', details: error.message } );
    }
}

const createIndustry = async (req, res) => {
      const { industryname, description } = req.query;
    try {
        
        if (!industryname || !description) {
            return res.status(400).json({ error: 'Industry name and description are required' } );
        }

        const result = await client `SELECT * FROM public.create_industry(${industryname}, ${description})`;
        res.status(201).json(result);
        
    } catch (error) {
        console.error('Error creating industry:', error);
        res.status(500).json({ error: 'Failed to create industry', details: error.message } );
    }
}


const updateIndustry = async (req, res) => {
    try {
        const { industryid, industryname, description, isactive} = req.query;

        if (!industryid || !industryname || !description || isactive === undefined) {
            return res.status(400).json({ error: 'All fields are required' } );
        }

        const result = await client `SELECT * FROM public.update_industry
        (${industryid}, ${industryname}, ${description}, ${isactive})`;
        res.status(200).json(result);
        
    } catch (error) {
        console.error('Error updating industry:', error);
        res.status(500).json({ error: 'Failed to update industry', details: error.message } );
    }
}

module.exports = {
    getIndustries,
    createIndustry,
    updateIndustry
};

