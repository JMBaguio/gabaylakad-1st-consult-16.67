import { Request, Response } from 'express';

// Dashboard controller
export const dashboard = async (req: Request, res: Response) => {
  // You can customize this with real data later
  res.json({
    message: 'Dashboard data loaded successfully',
    user: req.user || null
  });
};
import { query } from '../utils/db';



export const profile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const result = await query('SELECT id, fullName AS name, email, phone_number AS phone FROM user WHERE id = ?', [userId]);
    const rows = Array.isArray(result.rows) ? result.rows : [];
    const user = rows[0];
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'Profile data', user });
  } catch (error) {
    res.status(500).json({ message: 'Database error', error });
  }
};


export const history = async (req: Request, res: Response) => {
  // Mock history data
  res.json({
    message: 'History data',
    records: [
      { date: '2025-09-25', action: 'Login' },
      { date: '2025-09-26', action: 'Sensor check' }
    ]
  });
};

export const location = async (req: Request, res: Response) => {
  // Mock location data
  res.json({
    message: 'Location data',
    locations: [
      { lat: 14.5995, lng: 120.9842, timestamp: '2025-09-27T10:00:00Z' }
    ]
  });
};

export const sensor = async (req: Request, res: Response) => {
  // Mock sensor data
  res.json({
    message: 'Sensor data',
    sensors: [
      { type: 'Temperature', value: 36.5, unit: 'C', timestamp: '2025-09-27T10:05:00Z' }
    ]
  });
};
