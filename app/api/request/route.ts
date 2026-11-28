import { randomUUID } from 'node:crypto';
export const runtime = 'nodejs';
const fields = ['category','outfitStyle','fabricType','vision','silhouette','occasion','fabric','name','contact','method','date','budget','notes'];
export async function POST(request: Request) {
  const fail = (error:string,status:number) => Response.json({error},{status});
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin && new URL(origin).host !== request.headers.get('host')) return fail('Invalid origin',403);
  if (Number(request.headers.get('content-length')) > 4_000_000) return fail('Images must total less than 3 MB.',413);
  if (!process.env.RESEND_API_KEY || !process.env.BOOKING_FROM_EMAIL) return fail('Email delivery is not configured yet. Please contact us on WhatsApp.',503);
  try {
    const form = await request.formData();
    const values = Object.fromEntries(fields.map(key=>[key,String(form.get(key)||'').trim()]));
    if (!values.name || !values.contact || !values.category || values.vision.length<10 || Object.values(values).some(v=>v.length>3000)) return fail('Please check your request details.',400);
    const files = form.getAll('references');
    if (files.length>4 || files.some(f=>typeof f==='string'||!['image/jpeg','image/png','image/webp'].includes(f.type)) || files.reduce((n,f)=>n+(typeof f==='string'?0:f.size),0)>3_000_000) return fail('Choose up to four supported images totaling less than 3 MB.',400);
    const attachments = await Promise.all(files.map(async(f,i)=>{
      if(typeof f==='string') throw new Error('Invalid attachment');
      const ext = f.type==='image/png'?'png':f.type==='image/webp'?'webp':'jpg';
      return {filename:'reference-'+(i+1)+'.'+ext,content:Buffer.from(await f.arrayBuffer()).toString('base64')};
    }));
    const reference = 'JW-'+randomUUID().slice(0,8).toUpperCase();
    const response = await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.BOOKING_FROM_EMAIL,to:[process.env.BOOKING_TO_EMAIL||'Janetibukuk@gmail.com'],subject:'New tailoring request '+reference,text:'Booking reference: '+reference+'\n\n'+fields.map(k=>k+': '+(values[k]||'Not specified')).join('\n'),attachments})});
    if(!response.ok) return fail('Unable to send your request. Please try again or contact us on WhatsApp.',502);
    return Response.json({reference});
  } catch { return fail('Unable to process your request.',400); }
}
