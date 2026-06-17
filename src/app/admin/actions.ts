"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Client (Service Role for admin operations)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

async function saveFile(file: File | null): Promise<string | null> {
  if (!file || file.size === 0) return null;
  
  const buffer = await file.arrayBuffer();
  // Generate a clean filename
  const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
  
  // Upload to Supabase Storage 'portfolio' bucket
  const { data, error } = await supabase.storage
    .from('portfolio')
    .upload(filename, buffer, {
      contentType: file.type,
      upsert: false
    });

  if (error) {
    console.error("Supabase Storage Error:", error);
    return null;
  }

  // Get the public URL for the newly uploaded file
  const { data: { publicUrl } } = supabase.storage
    .from('portfolio')
    .getPublicUrl(filename);
    
  return publicUrl;
}

export async function saveApp(formData: FormData) {
  const originalId = formData.get("originalId") as string;
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const shortDescription = formData.get("shortDescription") as string;
  const description = formData.get("description") as string;
  const tag = formData.get("tag") as string;
  let icon = formData.get("icon") as string;
  const playStore = formData.get("playStore") as string;
  const appStore = formData.get("appStore") as string;
  const screenshotsRaw = formData.get("screenshots") as string;
  const featuresRaw = formData.get("features") as string;
  const pinned = formData.get("pinned") === "on";

  // Process file uploads
  const iconFile = formData.get("iconFile") as File | null;
  const uploadedIconPath = await saveFile(iconFile);
  if (uploadedIconPath) {
    icon = uploadedIconPath;
  }

  const screenshots = screenshotsRaw.split('\n').map(s => s.trim()).filter(s => s);
  const screenshotFiles = formData.getAll("screenshotFiles") as File[];
  
  for (const file of screenshotFiles) {
    const uploadedPath = await saveFile(file);
    if (uploadedPath) {
      screenshots.push(uploadedPath);
    }
  }

  const features = featuresRaw.split('\n').map(s => s.trim()).filter(s => s);

  if (originalId && originalId !== 'new' && originalId !== id) {
    // If ID changed, delete old one
    await prisma.app.delete({ where: { id: originalId } });
  }

  await prisma.app.upsert({
    where: { id },
    update: {
      title,
      shortDescription,
      description,
      tag,
      icon,
      playStore: playStore || null,
      appStore: appStore || null,
      screenshots: JSON.stringify(screenshots),
      features: JSON.stringify(features),
      pinned,
    },
    create: {
      id,
      title,
      shortDescription,
      description,
      tag,
      icon,
      playStore: playStore || null,
      appStore: appStore || null,
      screenshots: JSON.stringify(screenshots),
      features: JSON.stringify(features),
      pinned,
    }
  });

  revalidatePath("/");
  revalidatePath("/apps");
  revalidatePath("/admin");
  revalidatePath(`/apps/${id}`);
  
  redirect("/admin");
}

export async function deleteApp(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.app.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/apps");
  revalidatePath("/admin");
}
