import { Request, Response, NextFunction } from 'express';
import { EntryService } from '../services/entry.service';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../middlewares/error-handler.middleware';
import { CreateEntrySchema, EntryQuerySchema, UpdateEntrySchema, SearchQuerySchema } from '../validators/entry.validator';
import { EntryType } from '@prisma/client'; // Import EntryType for casting

const entryService = new EntryService();

// Helper to transform API input to Prisma enum format
const toPrismaEntryType = (type: "Movie" | "TV Show"): EntryType => {
  return type.replace(' ', '_') as EntryType;
};


export class EntryController {

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = CreateEntrySchema.parse(req.body);

      // Transform the type before sending to the service
      const prismaData = {
        ...validatedData,
        type: toPrismaEntryType(validatedData.type),
      };

      const newEntry = await entryService.create(prismaData);
      res.status(StatusCodes.CREATED).json({
        success: true,
        data: newEntry,
        message: 'Entry created successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const queryParams = EntryQuerySchema.parse(req.query);
      const result = await entryService.findAll(queryParams);
      res.status(StatusCodes.OK).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id) {
        throw new AppError(StatusCodes.BAD_REQUEST, 'Entry ID is required', 'VALIDATION_ERROR');
      }
      const entry = await entryService.findById(id);
      res.status(StatusCodes.OK).json({
        success: true,
        data: entry
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id) {
        throw new AppError(StatusCodes.BAD_REQUEST, 'Entry ID is required', 'VALIDATION_ERROR');
      }
      const validatedData = UpdateEntrySchema.parse(req.body);
      if (Object.keys(validatedData).length === 0) {
        throw new AppError(StatusCodes.BAD_REQUEST, 'At least one field must be provided to update.', 'VALIDATION_ERROR');
      }

      // Transform the type if it exists in the update payload
      const prismaData = {
        ...validatedData,
        type: validatedData.type ? toPrismaEntryType(validatedData.type) : undefined,
      };

      const updatedEntry = await entryService.update(id, prismaData);
      res.status(StatusCodes.OK).json({
        success: true,
        data: updatedEntry,
        message: 'Entry updated successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id) {
        throw new AppError(StatusCodes.BAD_REQUEST, 'Entry ID is required', 'VALIDATION_ERROR');
      }
      await entryService.delete(id);
      res.status(StatusCodes.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  }

  async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await entryService.getStats();
      res.status(StatusCodes.OK).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }


  async search(req: Request, res: Response, next: NextFunction) {
    try {
      const queryParams = SearchQuerySchema.parse(req.query);
      const result = await entryService.search(queryParams);
      res.status(StatusCodes.OK).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}