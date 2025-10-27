import { Router } from 'express';
import { EntryController } from '../controllers/entry.controller';

const router = Router();
const controller = new EntryController();

/**
 * @swagger
 * tags:
 *   name: Entries
 *   description: Movie and TV Show management
 */

/**
 * @swagger
 * /entries/stats:
 *   get:
 *     summary: Get statistics about the collection
 *     tags: [Entries]
 *     responses:
 *       200:
 *         description: Successfully retrieved statistics.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/StatsResponse'
 *       500:
 *         description: Internal Server Error
 */
router.get('/stats', controller.getStats);

/**
 * @swagger
 * /entries/search:
 *   get:
 *     summary: Universal search for entries across all text fields and year
 *     tags: [Entries]
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema: { type: string }
 *         description: The search term to look for in title, director, genre, location, description, and year.
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *         description: Page number for pagination.
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *         description: Number of items per page.
 *     responses:
 *       200:
 *         description: A paginated list of matching entries.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     entries:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Entry'
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         current_page: { type: integer, example: 1 }
 *                         per_page: { type: integer, example: 10 }
 *                         total_entries: { type: integer, example: 1 }
 *                         total_pages: { type: integer, example: 1 }
 *       400:
 *         description: Missing or invalid search query parameter.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /entries:
 *   post:
 *     summary: Create a new movie or TV show entry
 *     tags: [Entries]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateEntry'
 *     responses:
 *       201:
 *         description: Entry created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                  success: 
 *                    type: boolean
 *                  data:
 *                    $ref: '#/components/schemas/Entry'
 *       400:
 *         description: Validation error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/', controller.create);

/**
 * @swagger
 * /entries:
 *   get:
 *     summary: List all entries with filtering, sorting, and pagination
 *     tags: [Entries]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *         description: Page number for pagination.
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *         description: Number of items per page.
 *       - in: query
 *         name: sort_by
 *         schema: { type: string, enum: [title, year, rating, duration, created_at], default: created_at }
 *         description: Field to sort by.
 *       - in: query
 *         name: order
 *         schema: { type: string, enum: [asc, desc], default: desc }
 *         description: Sort order.
 *       - in: query
 *         name: type
 *         schema: { type: string, enum: [Movie, 'TV Show'] }
 *         description: Filter by entry type.
 *       - in: query
 *         name: year
 *         schema: { type: integer }
 *         description: Filter by release year.
 *       - in: query
 *         name: genre
 *         schema: { type: string }
 *         description: Filter by genre (case-insensitive, partial match).
 *       - in: query
 *         name: q
 *         schema: { type: string }
 *         description: Search query for title, director, and description.
 *     responses:
 *       200:
 *         description: A paginated list of entries.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     entries:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Entry'
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         current_page: { type: integer, example: 1 }
 *                         per_page: { type: integer, example: 10 }
 *                         total_entries: { type: integer, example: 50 }
 *                         total_pages: { type: integer, example: 5 }
 *       400:
 *         description: Invalid query parameters.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /entries/{id}:
 *   get:
 *     summary: Get a single entry by its ID
 *     tags: [Entries]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: The entry ID.
 *     responses:
 *       200:
 *         description: Entry details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   $ref: '#/components/schemas/Entry'
 *       404:
 *         description: Entry not found.
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /entries/{id}:
 *   put:
 *     summary: Update an existing entry (full update)
 *     tags: [Entries]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: The entry ID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateEntry'
 *     responses:
 *       200:
 *         description: Entry updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   $ref: '#/components/schemas/Entry'
 *       400:
 *         description: Validation error.
 *       404:
 *         description: Entry not found.
 */
router.put('/:id', controller.update);

/**
 * @swagger
 * /entries/{id}:
 *   patch:
 *     summary: Partially update an existing entry
 *     tags: [Entries]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: The entry ID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateEntry'
 *     responses:
 *       200:
 *         description: Entry updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   $ref: '#/components/schemas/Entry'
 *       400:
 *         description: Validation error or no fields provided.
 *       404:
 *         description: Entry not found.
 */
router.patch('/:id', controller.update);

/**
 * @swagger
 * /entries/{id}:
 *   delete:
 *     summary: Delete an entry by its ID
 *     tags: [Entries]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *         description: The entry ID.
 *     responses:
 *       204:
 *         description: Entry deleted successfully (No Content).
 *       404:
 *         description: Entry not found.
 */
router.delete('/:id', controller.delete);

export default router;