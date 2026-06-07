import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';

// Cloudinary Configuration
cloudinary.config({
  cloud_name: 'dacilp5ug', // Aapka exact cloud name yahan hardcode kar diya hai
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Cloudinary se aane wale raw data ki type definition
interface CloudinaryResource {
  asset_id: string;
  public_id: string;
  secure_url: string;
  format?: string;
  duration?: number;
}

export async function GET() {
  try {
    // Cloudinary API se audio/video resources fetch karna
    const resources = await cloudinary.api.resources({
      resource_type: 'video', // Audio files 'video' type me hi aati hain
      type: 'upload',
      max_results: 50 // Jitne gane aapko ek baar me chahiye
    });

    // Anymous/unwanted files ko filter karke sirf .mp3 ya audio format nikalna
    const songs = resources.resources
      .filter((file:CloudinaryResource) => file.format === 'mp3' || file.secure_url.endsWith('.mp3'))
      .map((file:CloudinaryResource) => {
        // Clean Title: "Uska_Hi_Banana_..." ko "Uska Hi Banana" me convert karne ke liye
        let cleanTitle = (file.public_id.split('/').pop() || '' )// Filename nikalna
          .replace(/_/g, ' ') // Underscores hatana
          .replace(/-\d+.*|vtp5ho.*/g, '') // Extra string patterns clean karna
          .trim();

        return {
          id: file.asset_id,
          title: cleanTitle || "MelodyStream Track",
          url: file.secure_url,
          duration: file.duration ? `${Math.floor(file.duration / 60)}:${Math.floor(file.duration % 60).toString().padStart(2, '0')}` : "3:30"
        };
      });

    return NextResponse.json(songs);
  } catch (error:any) {
    console.error("Cloudinary Backend Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}