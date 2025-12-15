/**
 * @swagger
 * tags:
 *   name: Industry
 *   description: API endpoints for managing industries
 */

/**
 * @swagger
 * /industry:
 *   get:
 *     summary: Retrieve a list of industries
 *     tags: [Industry]
 *     parameters:
 *       - in: query
 *         name: industryid
 *         schema:
 *           type: string
 *         description: Industry ID to filter by (optional)
 *     responses:
 *       200:
 *         description: A list of industries
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     description: The industry ID
 *                   name:
 *                     type: string
 *                     description: The name of the industry
 *             example:
 *               - id: 1
 *                 name: "Manufacturing"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                 details:
 *                   type: string
 *             example:
 *               error: "Failed to fetch industries"
 *               details: "Database connection error"
 *
 *   post:
 *     summary: Create a new industry
 *     tags: [Industry]
 *     parameters:
 *       - in: query
 *         name: industryname
 *         schema:
 *           type: string
 *         required: true
 *         description: Name of the industry
 *       - in: query
 *         name: description
 *         schema:
 *           type: string
 *         required: true
 *         description: Description of the industry
 *     responses:
 *       201:
 *         description: Industry created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: string
 *             example:
 *               id: 1
 *               name: "Manufacturing"
 *       400:
 *         description: Missing industryname or description
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             example:
 *               error: "Industry name and description are required"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                 details:
 *                   type: string
 *             example:
 *               error: "Failed to create industry"
 *               details: "Database connection error"
 *
 *   put:
 *     summary: Update an existing industry
 *     tags: [Industry]
 *     parameters:
 *       - in: query
 *         name: industryid
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID of the industry to update
 *       - in: query
 *         name: industryname
 *         schema:
 *           type: string
 *         required: true
 *         description: New name of the industry
 *       - in: query
 *         name: description
 *         schema:
 *           type: string
 *         required: true
 *         description: New description of the industry
 *       - in: query
 *         name: isactive
 *         schema:
 *           type: boolean
 *         required: true
 *         description: Active status of the industry
 *     responses:
 *       200:
 *         description: Industry updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: string
 *             example:
 *               id: 1
 *               name: "TechUpdated"
 *       400:
 *         description: All fields are required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             example:
 *               error: "All fields are required"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                 details:
 *                   type: string
 *             example:
 *               error: "Failed to update industry"
 *               details: "Database connection error"
 */
