export async function GET() {
  return new Response(JSON.stringify({ jobs: [] }), { status: 200 });
}

export async function POST(req) {
  const data = await req.json();
  return new Response(JSON.stringify({ success: true, job: data }), { status: 201 });
}