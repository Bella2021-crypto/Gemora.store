export default function handler(req, res){
  // Placeholder: In a real app you'd compute a signature with CLOUDINARY_API_SECRET
  return res.status(200).json({ ok: true, message: 'Cloudinary signature placeholder' });
}
