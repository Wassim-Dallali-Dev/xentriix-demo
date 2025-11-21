import pool from '../config/db.js';
import { Property } from '../types/index.js';

export const getAllProperties = async (userId: number): Promise<Property[]> => {
  const [properties] = await pool.execute(
    'SELECT * FROM properties WHERE user_id = ? ORDER BY created_at DESC',
    [userId]
  ) as any;

  return properties;
};

export const getPropertyById = async (id: number, userId: number): Promise<Property | null> => {
  const [properties] = await pool.execute(
    'SELECT * FROM properties WHERE id = ? AND user_id = ?',
    [id, userId]
  ) as any;

  return properties[0] || null;
};

export const createProperty = async (property: Omit<Property, 'id' | 'created_at' | 'updated_at'>): Promise<Property> => {
  const {
    user_id,
    property_name,
    address,
    city,
    country,
    post_code,
    property_reference,
    property_value,
    property_type,
    access_property,
    property_status,
    dimension,
    bedrooms,
    bathrooms,
    floors,
    parking,
    garden,
    garage,
    marketing_percentage,
    compliance_percentage,
    image_url,
  } = property;

  const [result] = await pool.execute(
    `INSERT INTO properties (
      user_id, property_name, address, city, country, post_code,
      property_reference, property_value, property_type, access_property,
      property_status, dimension, bedrooms, bathrooms, floors,
      parking, garden, garage, marketing_percentage, compliance_percentage, image_url
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user_id,
      property_name,
      address,
      city,
      country,
      post_code,
      property_reference || null,
      property_value || null,
      property_type || null,
      access_property || null,
      property_status,
      dimension || null,
      bedrooms || null,
      bathrooms || null,
      floors || null,
      parking,
      garden,
      garage,
      marketing_percentage,
      compliance_percentage,
      image_url || null,
    ]
  ) as any;

  const newProperty = await getPropertyById(result.insertId, user_id);
  return newProperty!;
};

