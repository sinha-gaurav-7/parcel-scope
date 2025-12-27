import { Request, Response } from 'express';
import { getAllParcels, getParcelById as getParcelByIdService } from '../services/parcelService';
import { ParcelFilters } from '../types/parcel';

export const getParcels = async (req: Request, res: Response) => {
  try {
    const filters: ParcelFilters = {
      min_price: req.query.min_price ? Number(req.query.min_price) : undefined,
      max_price: req.query.max_price ? Number(req.query.max_price) : undefined,
      min_size: req.query.min_size ? Number(req.query.min_size) : undefined,
      max_size: req.query.max_size ? Number(req.query.max_size) : undefined,
      zoning_types: req.query.zoning_types as string,
      page: req.query.page ? Number(req.query.page) : 1,
      limit: req.query.limit ? Number(req.query.limit) : 50
    };

    console.log(' GET /v1/parcels - Filters:', filters);

    const result = await getAllParcels(filters);

    res.json(result);

  } catch (error) {
    console.error(' Error in getParcels:', error);
    res.status(500).json({
      error: 'Failed to fetch parcels',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

export const getParcelById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    
    console.log(`📥 GET /v1/parcels/${id}`);

    if (isNaN(id)) {
      return res.status(400).json({
        error: 'Invalid ID',
        message: 'Parcel ID must be a number'
      });
    }

    const parcel = await getParcelByIdService(id);

    if (!parcel) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Parcel with ID ${id} not found`
      });
    }

    res.json(parcel);

  } catch (error) {
    console.error(`❌ Error in getParcelById:`, error);
    res.status(500).json({
      error: 'Failed to fetch parcel',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};