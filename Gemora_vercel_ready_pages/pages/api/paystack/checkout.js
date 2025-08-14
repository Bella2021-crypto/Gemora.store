export default async function handler(req, res){
  // Placeholder: call Paystack initialize transaction with your secret key
  // This mock returns a fake authorization URL for demo.
  return res.status(200).json({ authorization_url: '/?demo=paystack' });
}
