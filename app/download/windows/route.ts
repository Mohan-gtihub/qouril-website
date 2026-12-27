import { getWindowsDownload } from "@/lib/windows-download";

export async function GET() {
  const { href } = await getWindowsDownload();
  return new Response(null, { status: 307, headers: { Location: href, "Cache-Control": "no-store" } });
}
