let db = {}; // lưu tạm trong memory

export default function handler(req, res) {
  const { url, l } = req.query;

  if(url){
    const code = Math.random().toString(36).substring(2,8);
    db[code] = url;
    const shortUrl = `${req.headers.origin}/api/shorten?l=${code}`;
    return res.status(200).json({ shortUrl, code, longUrl: url });
  }

  if(l){
    const longUrl = db[l];
    if(longUrl){
      return res.redirect(longUrl);
    } else {
      return res.status(404).send("Link không tồn tại");
    }
  }

  return res.status(400).send("Thiếu URL hoặc code");
}
