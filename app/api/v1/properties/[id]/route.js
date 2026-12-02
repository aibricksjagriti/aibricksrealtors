import { NextResponse } from 'next/server';
import { revalidateTag, revalidatePath } from 'next/cache';
import propertyModel from '@/lib/models/Property';
import { protect } from '@/lib/middleware/auth';
import { authorizeProperty } from '@/lib/middleware/authorize';
import logger from '@/lib/logger';
import { convertTimestamps } from '@/lib/utils/timestampConverter';
import { normalizeFloorPlansFromBody } from '@/lib/utils/floorPlans';
import { getPropertySlug } from '@/lib/utils/propertySlug';

// Public pages live at /properties/<slug>, not /properties/<doc id>, so purge
// every URL the property can be reached at or an admin edit stays hidden
// behind the page cache.
const revalidatePropertyPaths = (id, property) => {
  const paths = new Set([`/properties/${id}`]);
  if (property) {
    paths.add(`/properties/${getPropertySlug(property)}`);
    (property.previousSlugs || []).forEach((slug) => paths.add(`/properties/${slug}`));
  }
  paths.forEach((path) => revalidatePath(path));
  revalidatePath('/properties');
};

// GET - Get property by ID (public)
export async function GET(req, { params }) {
  try {
    const { id } = await params;
    const property = await propertyModel.getByIdentifier(id);

    if (!property) {
      return NextResponse.json(
        {
          success: false,
          error: 'Property not found'
        },
        { status: 404 }
      );
    }

    // Convert Firestore timestamps to ISO strings for proper JSON serialization
    const propertyWithConvertedDates = convertTimestamps(property);

    return NextResponse.json(
      {
        success: true,
        data: propertyWithConvertedDates
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
        }
      }
    );
  } catch (error) {
    logger.error('Error getting property:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve property. Please try again later.'
      },
      { status: 500 }
    );
  }
}

// PUT - Update property (protected, owner only)
export async function PUT(req, { params }) {
  try {
    const authResult = await protect(req);
    if (authResult.error) {
      return NextResponse.json(
        authResult.error,
        { status: authResult.error.statusCode }
      );
    }

    const { id } = await params;
    
    // Check authorization (admins can edit any property)
    const authzResult = await authorizeProperty(authResult.user, id);
    if (authzResult.error) {
      return NextResponse.json(
        authzResult.error,
        { status: authzResult.error.statusCode }
      );
    }

    const body = await req.json();
    const { floorPlans, floorPlanImages } = normalizeFloorPlansFromBody(body);
    const property = await propertyModel.update(id, {
      ...body,
      floorPlans,
      floorPlanImages,
    });

    if (!property) {
      return NextResponse.json(
        {
          success: false,
          error: 'Property not found'
        },
        { status: 404 }
      );
    }

    revalidateTag('properties');
    // The /properties/[id] page reads Firestore directly, so it isn't covered
    // by the 'properties' tag — purge its route cache too.
    revalidatePropertyPaths(id, property);

    // Convert Firestore timestamps to ISO strings
    const propertyWithConvertedDates = convertTimestamps(property);

    return NextResponse.json({
      success: true,
      message: 'Property updated successfully',
      data: propertyWithConvertedDates
    });
  } catch (error) {
    logger.error('Error updating property:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update property. Please try again later.'
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete property (protected, owner only)
export async function DELETE(req, { params }) {
  try {
    const authResult = await protect(req);
    if (authResult.error) {
      return NextResponse.json(
        authResult.error,
        { status: authResult.error.statusCode }
      );
    }

    const { id } = await params;
    
    // Check authorization (admins can edit any property)
    const authzResult = await authorizeProperty(authResult.user, id);
    if (authzResult.error) {
      return NextResponse.json(
        authzResult.error,
        { status: authzResult.error.statusCode }
      );
    }

    const deleted = await propertyModel.delete(id);

    if (!deleted) {
      return NextResponse.json(
        {
          success: false,
          error: 'Property not found'
        },
        { status: 404 }
      );
    }

    revalidateTag('properties');
    revalidatePath(`/properties/${id}`);

    return NextResponse.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting property:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete property. Please try again later.'
      },
      { status: 500 }
    );
  }
}
