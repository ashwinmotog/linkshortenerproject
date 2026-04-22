import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { getLinkByShortCode } from '@/data/links';

interface RouteParams {
  shortcode: string;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<RouteParams> }
) {
  try {
    const { shortcode } = await params;

    if (!shortcode) {
      return NextResponse.json(
        { error: 'Short code is required' },
        { status: 400 }
      );
    }

    const link = await getLinkByShortCode(shortcode);

    if (!link) {
      return NextResponse.json(
        { error: 'Link not found' },
        { status: 404 }
      );
    }

    // Redirect to the full URL
    return NextResponse.redirect(link.url, { status: 307 });
  } catch (error) {
    console.error('Failed to redirect:', error);
    return NextResponse.json(
      { error: 'Failed to process redirect' },
      { status: 500 }
    );
  }
}
